function profileValue(value) {
  const text = (value || '').trim();
  return /\{\{|\}\}|%7b%7b|^(?:n\s*\/?\s*a|none|null|undefined|not (?:provided|available|specified|supplied|listed|enabled)|(?:clinic address )?to be configured|clinic address available on registration|0+|[-–—.,\s]+)$/i.test(text) ? '' : text;
}

// Mustache escapes for HTML, but JSON-LD is raw text. Serialize the decoded
// bindings so URL queries, quoted names and multiline addresses survive intact.
(function renderPhysicianMetadata() {
  const schema = document.querySelector('script[data-physician-email]');
  if (!schema) return;
  const header = document.querySelector('.site-header');
  const clinic = document.getElementById('bookingForm')?.dataset || {};
  const call = header?.querySelector('[data-profile-call]')?.dataset || {};
  const name = header?.querySelector('.brand-name');
  const specialty = header?.querySelector('.brand-role');
  const portrait = header?.querySelector('.avatar img');
  if (!name || !specialty || !portrait) return;
  const code = profileValue(call.callCode);
  const phone = profileValue(call.callPhone);
  const doctor = {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name: name.textContent.trim(),
    medicalSpecialty: specialty.textContent.trim(),
    image: portrait.getAttribute('src'),
    url: 'https://digidr.app/' + document.body.dataset.slug + '/',
    telephone: code && phone ? '+' + code + '-' + phone : undefined,
    email: profileValue(schema.dataset.physicianEmail) || undefined,
    address: {
      '@type': 'PostalAddress',
      streetAddress: profileValue(clinic.address) || undefined,
      addressLocality: profileValue(clinic.city) || profileValue(clinic.district) || undefined,
      addressRegion: profileValue(clinic.state) || undefined,
      postalCode: profileValue(clinic.pincode) || undefined,
      addressCountry: 'IN'
    }
  };
  schema.textContent = JSON.stringify(doctor, null, 2).replace(/</g, '\\u003c');
})();

(function renderProfileFields() {
  const qualification = document.querySelector('[data-profile-awards]');
  if (qualification) {
    qualification.textContent = [qualification.dataset.profileAwards, qualification.dataset.profileEducation]
      .map(profileValue).filter(Boolean).join(', ') || 'NA';
  }
  const registration = document.querySelector('[data-profile-mci]');
  if (registration) registration.textContent = profileValue(registration.textContent) || 'NA';
  const address = document.querySelector('[data-profile-clinic]');
  if (address) {
    const {profileClinic, street, district, city, state, pincode} = address.dataset;
    const locality = [profileValue(district) || profileValue(city), profileValue(state)].filter(Boolean).join(', ');
    const region = [locality, profileValue(pincode)].filter(Boolean).join(' – ');
    for (const [selector, value] of [['strong', profileValue(profileClinic)], ['[data-address-street]', profileValue(street)], ['[data-address-locality]', region]]) {
      const part = address.querySelector(selector);
      if (value) part.textContent = value;
      else {
        if (part.nextElementSibling?.matches('br')) part.nextElementSibling.remove();
        part.remove();
      }
    }
    if (address.lastElementChild?.matches('br')) address.lastElementChild.remove();
    if (!address.textContent.trim()) address.textContent = 'NA';
  }
  const phone = document.querySelector('#contact-us [data-local-phone]');
  if (phone) {
    const code = profileValue(phone.dataset.contactCode);
    const local = profileValue(phone.dataset.localPhone);
    const full = code + local;
    if (/^[1-9]\d{0,2}$/.test(code) && /^\d+$/.test(local) && /[1-9]/.test(local) && /^[1-9]\d{5,14}$/.test(full)) {
      phone.href = 'tel:+' + full;
      document.querySelectorAll('[data-contact-phone-cta]').forEach(link => {link.href = phone.href;});
    } else {
      phone.replaceWith('Phone number: NA');
      document.querySelectorAll('[data-contact-phone-cta]').forEach(link => link.remove());
    }
  }
  const email = document.querySelector('#contact-us [data-contact-email]');
  if (email && !/^[^\s@{}]+@[^\s@{}]+\.[^\s@{}]+$/.test(profileValue(email.textContent))) email.replaceWith('Email: NA');
})();

(function filterProfileSections() {
  const faqTemplate = document.getElementById('doctor-faq-section');
  const faq = faqTemplate?.content.querySelector('#faq') || document.getElementById('faq');
  if (faq) {
    for (const row of faq.querySelectorAll('.faq-item')) {
      if (![row.querySelector('.faq-question span'), row.querySelector('.faq-answer p')].every(el => profileValue(el?.textContent))) row.remove();
    }
    if (!faq.querySelector('.faq-item')) {
      (faqTemplate || faq).remove();
      document.querySelectorAll('a[href$="#faq"]').forEach(link => link.remove());
    }
  }
  const gallery = document.getElementById('gallery');
  if (gallery) {
    for (const item of gallery.querySelectorAll('.gallery-item')) {
      const img = item.querySelector('img');
      const src = profileValue(img?.getAttribute('data-gallery-src') || img?.getAttribute('src'));
      if (!src) item.remove();
      else if (img.hasAttribute('data-gallery-src')) {
        img.src = src;
        img.removeAttribute('data-gallery-src');
      }
    }
    if (!gallery.querySelector('.gallery-item img')) {
      gallery.remove();
      document.getElementById('galleryLightbox')?.remove();
      document.querySelectorAll('a[href$="#gallery"]').forEach(link => link.remove());
    } else gallery.hidden = false;
  }
  const shortcutRecords = document.getElementById('profile-shortcut-records')?.content;
  const onProfile = Boolean(document.getElementById('contact-us'));
  const faqAvailable = onProfile ? Boolean(faq?.querySelector('.faq-item')) :
    Array.from(shortcutRecords?.querySelectorAll('[data-question]') || []).some(row =>
      profileValue(row.dataset.question) && profileValue(row.dataset.answer));
  const galleryAvailable = onProfile ? Boolean(gallery?.querySelector('.gallery-item img')) :
    Array.from(shortcutRecords?.querySelectorAll('[data-image]') || []).some(row => profileValue(row.dataset.image));
  document.querySelectorAll('[data-profile-faqs], [data-profile-images]').forEach(link => {
    const available = link.hasAttribute('data-profile-faqs') ? faqAvailable : galleryAvailable;
    if (available) link.hidden = false;
    else link.remove();
  });
  document.getElementById('profile-shortcut-records')?.remove();
})();

// GA4 tracking lives in script/analytics.js (window.trackEvent + the
// data-ga-event click delegation). Loaded before this file on every page.

const entryFragment = window.location.hash;
// Always start fresh on load/refresh: reset scroll position and strip any
// URL hash left over from in-page nav so a reload never resumes mid-page.
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

if (window.location.hash) {
  history.replaceState(null, "", window.location.pathname + window.location.search);
}

if (entryFragment && performance.getEntriesByType('navigation')[0]?.type !== 'reload') {
  window.addEventListener('load', () => document.getElementById(entryFragment.slice(1))?.scrollIntoView());
} else { window.scrollTo(0, 0); }

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Node)) return;

    const clickedInsideNav = mainNav.contains(target);
    const clickedToggle = menuToggle.contains(target);

    if (!clickedInsideNav && !clickedToggle && mainNav.classList.contains("open")) {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// In-page anchor links: smooth-scroll without writing #section to the address bar,
// and close the mobile menu once a nav link is chosen.
document.addEventListener("click", (event) => {
    const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!link) return;
    const url = new URL(link.href, document.baseURI);
    if (url.origin !== location.origin || url.pathname.replace(/(?:index\.html|\/)$/, '') !== location.pathname.replace(/(?:index\.html|\/)$/, '')) return;
    const hash = url.hash;
    if (!hash || hash.length < 2) return;
    let section = null;
    try { section = document.querySelector(hash); } catch (e) { return; }
    if (!section) return;

    event.preventDefault();
    if (menuToggle && mainNav && mainNav.classList.contains("open")) {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    }
    section.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
});


document.addEventListener("keydown", event => {
  if (event.key === "Escape" && mainNav?.classList.contains("open")) {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.focus();
  }
});

// Gallery Lightbox
(function () {
  const lightbox = document.getElementById("galleryLightbox");
  const lightboxImage = document.getElementById("galleryLightboxImage");
  const closeBtn = document.getElementById("galleryLightboxClose");
  const backdrop = document.getElementById("galleryLightboxBackdrop");
  const galleryImages = document.querySelectorAll(".gallery-item img");

  if (!lightbox || !lightboxImage || galleryImages.length === 0) return;

  // Create prev and next buttons dynamically if not present
  let prevBtn = document.getElementById("galleryLightboxPrev");
  let nextBtn = document.getElementById("galleryLightboxNext");
  if (!prevBtn) {
    prevBtn = document.createElement("button");
    prevBtn.id = "galleryLightboxPrev";
    prevBtn.className = "gallery-lightbox-nav gallery-lightbox-prev";
    prevBtn.setAttribute("aria-label", "Previous image");
    prevBtn.innerHTML = "&lsaquo;";
    lightbox.appendChild(prevBtn);
  }
  if (!nextBtn) {
    nextBtn = document.createElement("button");
    nextBtn.id = "galleryLightboxNext";
    nextBtn.className = "gallery-lightbox-nav gallery-lightbox-next";
    nextBtn.setAttribute("aria-label", "Next image");
    nextBtn.innerHTML = "&rsaquo;";
    lightbox.appendChild(nextBtn);
  }

  let currentIdx = 0;
  let openingButton;
  let previousOverflow;

  function showImage(index) {
    currentIdx = (index + galleryImages.length) % galleryImages.length;
    const img = galleryImages[currentIdx];
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt;
  }

  function openLightbox(index, trigger) {
    openingButton = trigger;
    previousOverflow = document.body.style.overflow;
    showImage(index);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    document.body.style.overflow = previousOverflow;
    openingButton.focus({preventScroll: true});
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.removeAttribute("src");
  }

  function showPrev() { showImage(currentIdx - 1); }
  function showNext() { showImage(currentIdx + 1); }

  galleryImages.forEach((img, index) => {
    const trigger = img.closest(".gallery-item") || img;
    const position = (index + 1) + " of " + galleryImages.length;
    const subject = img.alt && img.alt !== "Gallery image" ? img.alt : "";
    const label = "Enlarge practice photograph " + position;
    trigger.setAttribute("aria-label", subject ? label + " — " + subject : label);
    if (!img.alt || img.alt === "Gallery image") img.alt = "Practice photograph " + position;
    trigger.addEventListener("click", () => openLightbox(index, trigger));
  });

  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  if (backdrop) backdrop.addEventListener("click", closeLightbox);
  if (prevBtn) prevBtn.addEventListener("click", (e) => { e.stopPropagation(); showPrev(); });
  if (nextBtn) nextBtn.addEventListener("click", (e) => { e.stopPropagation(); showNext(); });

  document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (event.key === "Escape") {
      closeLightbox();
    } else if (event.key === "ArrowLeft") {
      showPrev();
    } else if (event.key === "ArrowRight") {
      showNext();
    }
  });
})();

const API_BASE = "https://digidrapi.digidr.app";
//const API_BASE = "https://localhost:7088";
async function compressImage(file) {

    console.log("compressImage started");

    const bitmap = await createImageBitmap(file);

    console.log("bitmap created");

    let width = bitmap.width;
    let height = bitmap.height;

    const maxWidth = 800;
    const maxHeight = 800;

    if (width > maxWidth || height > maxHeight) {
        const ratio = Math.min(maxWidth / width, maxHeight / height);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
    }

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(bitmap, 0, 0, width, height);

    const blob = await new Promise(resolve =>
        canvas.toBlob(resolve, "image/jpeg", 0.5)
    );

    return new File(
        [blob],
        file.name.replace(/\.[^/.]+$/, "") + ".jpg",
        { type: "image/jpeg" }
    );
}

function blobToFile(blob, fileName) {
    return new File([blob], fileName, { type: "image/jpeg" });
}

// Booking date picker (moved out of the testimonials carousel IIFE — it has
// nothing to do with testimonials, and previously crashed on load because it
// referenced a `form` variable that didn't exist in that scope)

function safeText(value) {
    const node = document.createElement("span");
    node.textContent = String(value);
    return node.innerHTML;
}
// Keep the shared booking implementation intact. The integration below is scoped
// to this form. It never replaces window.fetch or changes another form's requests.
(function configureAppointments(prepareImage) {
    const form = document.getElementById("bookingForm");
    if (!form) return;
    const doctorId = profileValue(form.dataset.userid);
    const modal = document.getElementById("bookingModal");
    const online = document.getElementById("onlineConsultTab");
    const tip = document.getElementById("onlineConsultTip");
    const time = form.preferredTime;
    const report = form.report;
    const preview = document.getElementById("filePreview");
    const calendar = document.getElementById("preferredDateCalendar");
    const grid = calendar.querySelector("[data-cal-grid]");
    const month = calendar.querySelector("[data-cal-title]");
    const maxDate = new Date();
    maxDate.setHours(0,0,0,0);
    maxDate.setDate(maxDate.getDate()+30);
    let lastTrigger, slotRequest, daysRequest, uploadProblem = "";

    if (!doctorId) {
        document.querySelectorAll(".cta-btn").forEach(button => { button.hidden = true; });
        return;
    }

    let currentImage;
    async function compressImage(file) {
        const image = await prepareImage(file);
        if (report.files[0] === file) currentImage = image;
        return image;
    }

    // Scope the request lifecycle to the current date and consultation mode.
    function resetSlots() {
        slotRequest?.abort();
        time.replaceChildren(new Option("Select Time Slot", ""));
    }
    form.preferredDate.addEventListener("change", resetSlots);
    form.addEventListener("slotreset", resetSlots);
    form.addEventListener("reset", () => {
        resetSlots();
        uploadProblem = "";
        preview.replaceChildren();
        report.value = "";
        report.dispatchEvent(new Event("change"));
    });
    async function bookingRequest(url, options) {
        if (!doctorId) {
            if (url.endsWith("/patient_appointment")) return Response.json({message:"Booking is unavailable in this preview."}, {status:503});
            return Response.json([]);
        }
        if (url.includes("/getavailabledays?")) {
            daysRequest?.abort();
            daysRequest = new AbortController();
            const reply = await window.fetch(url, {signal:daysRequest.signal});
            if (!reply.ok) throw new Error("Weekday availability unavailable");
            return reply;
        }
        if (url.endsWith("/getslots")) {
            slotRequest = new AbortController();
            const reply = await window.fetch(url, {...options, signal:slotRequest.signal});
            if (!reply.ok) throw new Error("Unable to load slots");
            const slots = await reply.json();
            const escape = value => safeText(value).replaceAll('"', "&quot;");
            return Response.json((slots || []).map(slot => ({id:escape(slot.id),label:escape(slot.label)})));
        }
        if (url.endsWith("/patient_appointment")) {
            const selected = report.files[0];
            const upload = selected?.type === "application/pdf" ? selected : currentImage;
            options.body.delete("Upload");
            if (selected && upload) options.body.append("Upload",upload);
            if (selected && !upload) return Response.json({message:"Please reselect the report."},{status:422});
        }
        const response = await window.fetch(url, options);
        if (!url.endsWith("/patient_appointment")) return response;
        const result = await response.json().catch(() => null);
        const type = result?.data?.type ?? result?.type;
        if (!response.ok || result?.success === false || !["offline","online"].includes(type)) {
            return Response.json({message:safeText(result?.message || "The appointment could not be confirmed. Please try again.")}, {status:422});
        }
        return Response.json(result);
    }

    // A partially available final month must not allow dates outside the booking window.
    new MutationObserver(() => {
        const first = new Date(month.textContent.replace(/(\d{4})$/, "1, $1"));
        for (const day of grid.querySelectorAll("button")) {
            const date = new Date(first.getFullYear(),first.getMonth(),Number(day.textContent));
            if (date > maxDate) {
                day.disabled = true;
                day.classList.add("is-disabled");
            }
        }
    }).observe(grid,{childList:true});

    for (const control of document.querySelectorAll(".cta-btn")) {
        control.addEventListener("click", () => {lastTrigger = control;});
    }
    new MutationObserver(() => {
        if (modal.classList.contains("is-open")) document.getElementById("bookingModalClose")?.focus();
        else if (!document.getElementById("customPopup")) lastTrigger?.focus();
    }).observe(modal,{attributes:true,attributeFilter:["aria-hidden"]});
    if (tip && online) {
        online.addEventListener("focus", () => {tip.hidden = false;});
        online.addEventListener("blur", () => {tip.hidden = true;});
    }

    // Apply the practice's existing accessible result dialog theme before paint.
    new MutationObserver(records => {
        for (const record of records) for (const node of record.addedNodes) {
            if (node.id !== "customPopup") continue;
            const overlay = node.firstElementChild;
            const panel = overlay.firstElementChild;
            const heading = panel.querySelector("h2");
            const icon = panel.querySelector("i");
            node.className = "result-overlay";
            node.setAttribute("role","alertdialog");
            node.setAttribute("aria-modal","true");
            node.setAttribute("aria-labelledby","resultTitle");
            panel.className = "result-dialog";
            heading.id = "resultTitle";
            if (icon.classList.contains("fa-circle-xmark")) heading.textContent = "Booking update";
            icon.setAttribute("aria-hidden","true");
            icon.parentElement.replaceWith(icon);
            panel.removeAttribute("style");
            panel.querySelectorAll("[style]").forEach(el=>el.removeAttribute("style"));
            node.replaceChildren(panel);
            const ok = document.getElementById("popupOkBtn");
            ok.addEventListener("click",()=>lastTrigger?.focus());
            ok.focus();
        }
    }).observe(document.body,{childList:true});

    const errorFor = name => form.querySelector('.booking-error[data-error-for="'+name+'"]');
    for (const error of form.querySelectorAll(".booking-error")) {
        const key = error.dataset.errorFor;
        const field = key === "preferredDate" ? document.getElementById("preferredDateText") : form.elements.namedItem(key);
        if (!field) continue;
        error.id = error.id || "booking-error-"+key;
        field.setAttribute("aria-describedby",error.id);
        new MutationObserver(() => {
            const invalid = !!error.textContent;
            field.classList.toggle("is-invalid",invalid);
            field.setAttribute("aria-invalid",String(invalid));
        }).observe(error,{childList:true});
    }
    form.fullName.addEventListener("input", () => {
        form.fullName.value = form.fullName.value.replace(/[^\p{L}\p{M} '’\-]/gu,"");
    });
    function checkCorrection(event) {
        const field = event.target;
        if (!field.name || field === report) return;
        const message = errorFor(field.name);
        if (!message?.textContent) return;
        const value = field.value.trim();
        if (!value || !field.validity.valid || (field === form.reason && value.length < 10)) return;
        if (field === form.phone && iti && phoneUtilsReady && !iti.isValidNumber()) return;
        message.textContent = "";
    }
    form.addEventListener("input",checkCorrection);
    form.addEventListener("change",checkCorrection);

    // Validate before handing the file to the shared preview, which uses HTML.
    report.addEventListener("change", () => {
        let file = report.files[0];
        currentImage = undefined;
        uploadProblem = "";
        if (file && (!["application/pdf","image/png","image/jpeg"].includes(file.type) || file.size > 5*1024*1024)) {
            uploadProblem = "Choose a JPEG, PNG or PDF of 5 MB or less.";
            report.value = "";
            file = null;
        }
        if (file && /[<>&]/.test(file.name)) {
            const files = new DataTransfer();
            files.items.add(new File([file],file.name.replace(/[<>&]/g,"_"),{type:file.type}));
            report.files = files.files;
        }
        preview.style.display = file ? "block" : "none";
        errorFor("report").textContent = uploadProblem;
    },true);
    new MutationObserver(() => {
        const badge = preview.querySelector(".preview-pdf i");
        if (badge) badge.replaceWith("PDF");
        if (!report.files.length && preview.childElementCount) preview.replaceChildren();
    }).observe(preview,{childList:true});
    form.addEventListener("submit",event=>{
        const name = form.fullName.value.trim();
        let field;
        if (name && (!/\p{L}/u.test(name) || /[<>]/.test(name))) {
            errorFor("fullName").textContent = "Please enter your full name.";
            field = form.fullName;
        }
        if (uploadProblem || (report.files.length && (!preview.querySelector(".preview-name") || (report.files[0].type !== "application/pdf" && !currentImage)))) {
            errorFor("report").textContent = uploadProblem || "Please wait for the report preview to finish.";
            field ||= report;
        }
        if (field) {
            event.preventDefault();
            event.stopImmediatePropagation();
            field.focus();
            return;
        }
        requestAnimationFrame(()=>form.querySelector('[aria-invalid="true"]:not([type="hidden"])')?.focus());
    },true);

    // The reference confirmation interpolates clinic strings as HTML. Encode
    // them only during initialization, leaving the original attributes intact.
    const original = {...form.dataset};
    form.dataset.userid = doctorId;
    form.dataset.district = profileValue(original.district) || profileValue(original.city);
    for (const key of ["clinicname","address","district","state","pincode"]) {
        form.dataset[key] = safeText(form.dataset[key] || "");
    }
    const fetch = bookingRequest;
    // Shared booking blocks from parameterization.md §4c.
// Booking date picker (moved out of the testimonials carousel IIFE — it has
// nothing to do with testimonials, and previously crashed on load because it
// referenced a `form` variable that didn't exist in that scope)

let iti = null;
let phoneUtilsReady = false;

function initPhonePlugin() {
    const form = document.getElementById("bookingForm");
    const phoneInputEl = form?.phone;
    if (!phoneInputEl || !window.intlTelInput) return;

    iti = window.intlTelInput(phoneInputEl, {
        initialCountry: "in",
        countryOrder: ["in"],
        separateDialCode: true,
        loadUtils: () => import("https://cdn.jsdelivr.net/npm/intl-tel-input@29.2.2/dist/js/utils.js"),
    });

    iti.promise.then(() => { phoneUtilsReady = true; }).catch(() => { });

    form.addEventListener("reset", () => {
        iti?.setNumber("");
        iti?.setSelectedCountry("in");
    });
}

initPhonePlugin();

(function initDatePicker() {
    const form = document.getElementById("bookingForm");
    const trigger = document.getElementById("preferredDateText");
    const hiddenInput = document.getElementById("preferredDate");
    const field = document.getElementById("preferredDateField");
    const calendar = document.getElementById("preferredDateCalendar");
    if (!form || !trigger || !hiddenInput || !field || !calendar) return;

    const titleEl = calendar.querySelector("[data-cal-title]");
    const gridEl = calendar.querySelector("[data-cal-grid]");
    const prevBtn = calendar.querySelector("[data-cal-prev]");
    const nextBtn = calendar.querySelector("[data-cal-next]");
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const BOOKING_WINDOW_DAYS = 30;
    const maxBookableDate = new Date(today);
    maxBookableDate.setDate(maxBookableDate.getDate() + BOOKING_WINDOW_DAYS);

    let viewDate = new Date(today.getFullYear(), today.getMonth(), 1);
    let selectedDate = null;

    const doctorId = form.dataset.userid;
    let availableDays = null;

    async function loadAvailableDays(type) {
        try {
            const res = await fetch(`${API_BASE}/api/Patient_Appointment/getavailabledays?userid=${doctorId}&type=${type}`);
            const days = await res.json();
            availableDays = new Set((days || []).map(d => d.toLowerCase()));
        } catch (err) {
            console.warn("Failed to load available days:", err.message);
            availableDays = null;
        }
        render();
    }

    // booking-modal IIFE calls this whenever the clinic/online tab changes
    window.__onAppointmentTypeChange = loadAvailableDays;
    loadAvailableDays("offline");

    function pad(n) { return String(n).padStart(2, "0"); }
    function formatISO(d) { return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }
    function formatDisplay(d) { return `${pad(d.getDate())} ${monthNames[d.getMonth()].slice(0, 3)} ${d.getFullYear()}`; }
    function isSameDay(a, b) {
        return a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
    }

    function render() {
        if (!titleEl || !gridEl) return;
        titleEl.textContent = `${monthNames[viewDate.getMonth()]} ${viewDate.getFullYear()}`;
        gridEl.innerHTML = "";

        const firstDay = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1);
        const startOffset = firstDay.getDay();
        const daysInMonth = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 0).getDate();

        for (let i = 0; i < startOffset; i++) {
            const spacer = document.createElement("span");
            spacer.className = "booking-calendar-day booking-calendar-day--empty";
            gridEl.appendChild(spacer);
        }

        for (let day = 1; day <= daysInMonth; day++) {
            const cellDate = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "booking-calendar-day";
            btn.textContent = String(day);

            const dayName = cellDate.toLocaleDateString("en-US", { weekday: "long" }).toLowerCase();
            const isUnconfiguredDay = availableDays && availableDays.size > 0 && !availableDays.has(dayName);

            const isOutsideWindow = cellDate > maxBookableDate;

            if (cellDate < today || isUnconfiguredDay) {
                btn.disabled = true;
                btn.classList.add("is-disabled");
            }
            if (isSameDay(cellDate, today)) btn.classList.add("is-today");
            if (isSameDay(cellDate, selectedDate)) btn.classList.add("is-selected");

            btn.addEventListener("click", () => {
                selectedDate = cellDate;
                hiddenInput.value = formatISO(cellDate);
                trigger.value = formatDisplay(cellDate);
                hiddenInput.dispatchEvent(new Event("change", { bubbles: true }));
                close();
            });

            gridEl.appendChild(btn);
        }
        if (nextBtn) {
            const firstOfNextMonth = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1);
            nextBtn.disabled = firstOfNextMonth > maxBookableDate;
            nextBtn.classList.toggle("is-disabled", nextBtn.disabled);
        }
        // Also stop navigating before the current month
        if (prevBtn) {
            const lastOfPrevMonth = new Date(viewDate.getFullYear(), viewDate.getMonth(), 0);
            prevBtn.disabled = lastOfPrevMonth < new Date(today.getFullYear(), today.getMonth(), 1);
            prevBtn.classList.toggle("is-disabled", prevBtn.disabled);
        }
    }

    prevBtn?.addEventListener("click", (event) => {
        event.stopPropagation();
        if (prevBtn.disabled) return; // NEW guard
        viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1);
        render();
    });

    nextBtn?.addEventListener("click", (event) => {
        event.stopPropagation();
        if (nextBtn.disabled) return; // NEW guard
        viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1);
        render();
    });

    function open() {
        calendar.hidden = false;
        field.classList.add("is-open");
        render();
        document.addEventListener("click", onOutsideClick);
    }

    function close() {
        calendar.hidden = true;
        field.classList.remove("is-open");
        document.removeEventListener("click", onOutsideClick);
    }

    function onOutsideClick(event) {
        if (!field.contains(event.target)) close();
    }

    trigger.addEventListener("click", () => {
        calendar.hidden ? open() : close();
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !calendar.hidden) close();
    });

    //document.addEventListener("keydown", (event) => {
    //    if (event.key === "Escape" && !calendar.hidden) close();
    //});

    // Full form reset, or just the date/time pair when the appointment type is switched.
    function clearSelectedDate() {
        selectedDate = null;
        trigger.value = "";
        hiddenInput.value = "";
        viewDate = new Date(today.getFullYear(), today.getMonth(), 1);
        close();
    }
    form.addEventListener("reset", clearSelectedDate);
    form.addEventListener("slotreset", clearSelectedDate);
})();

// Booking Modal & Form Validation
(function () {
    const modal = document.getElementById("bookingModal");
    const dialog = modal?.querySelector(".booking-modal-dialog");
    const backdrop = document.getElementById("bookingModalBackdrop");
    const closeBtn = document.getElementById("bookingModalClose");
    const form = document.getElementById("bookingForm");

    // Guard BEFORE touching form.dataset — previously this bailout ran too
    // late (after several form.dataset.* reads), so a page missing the
    // booking modal/form would throw instead of quietly skipping this IIFE.
    if (!modal || !dialog || !form) return;

    const consentCheckbox = document.getElementById("consentCheckbox");
    const submitBtnEl = document.getElementById("submitBtn") || form.querySelector(".booking-submit-btn");

    if (consentCheckbox && submitBtnEl) {
        submitBtnEl.disabled = !consentCheckbox.checked;

        consentCheckbox.addEventListener("change", (event) => {
            submitBtnEl.disabled = !consentCheckbox.checked;
            // Programmatic syncs from the consent modal are reported by that
            // flow's own events — don't log them as user checkbox clicks.
            if (!event.isTrusted) return;
            window.trackEvent?.("consent_checkbox_click", { checked: consentCheckbox.checked });
        });

        // Intercept disabled property sets to respect consent checkbox state
        const descriptor = Object.getOwnPropertyDescriptor(HTMLButtonElement.prototype, 'disabled');
        if (descriptor) {
            Object.defineProperty(submitBtnEl, 'disabled', {
                get() {
                    return descriptor.get.call(this);
                },
                set(val) {
                    if (!val && !consentCheckbox.checked) {
                        descriptor.set.call(this, true);
                    } else {
                        descriptor.set.call(this, val);
                    }
                },
                configurable: true
            });
        }
    }

    const doctorId = form.dataset.userid;
    const clinicName = form.dataset.clinicname;
    const clinicAddress = form.dataset.address;
    // Bug fix: the HTML only sets data-district (there is no data-city
    // attribute), so this used to always read as `undefined` and rendered
    // literally as "undefined" in the offline booking confirmation message.
    const clinicDistrict = form.dataset.district;
    const clinicState = form.dataset.state;
    const clinicPincode = form.dataset.pincode;
    const clinicTab = document.getElementById("clinicVisitTab");
    const onlineTab = document.getElementById("onlineConsultTab");
    const openTriggers = document.querySelectorAll(".cta-btn");

    let isOnlineAvailable = true;
    let isOfflineAvailable = true;
    let compressedFile = null;

    (async () => {
        try {

            if (!doctorId) return;
            const response = await fetch(`${API_BASE}/api/Patient_Appointment/getappointment?userid=${doctorId}`);

            if (!response.ok) {
                console.warn(`Appointment API returned ${response.status}, using defaults`);
                return;
            }

            const data = await response.json();

            isOnlineAvailable = data.online ?? true;
            isOfflineAvailable = data.offline ?? true;

            // The hero uses confirmed settings; the initial availability display stays visible until then.
            const card = document.querySelector(".consultation-stat");
            if (card && typeof data.online === "boolean" && typeof data.offline === "boolean") {
                const modes = card.querySelector("[data-consultation-modes]");
                modes.querySelector('[data-consultation-mode="online"]').hidden = !data.online;
                modes.querySelector('[data-consultation-mode="offline"]').hidden = !data.offline;
                modes.hidden = !data.online && !data.offline;
                card.querySelector("[data-consultation-empty]").hidden = data.online || data.offline;
                const count = card.querySelector("[data-consultation-count]");
                if (count) count.hidden = true;
            }

            // hide online tab
            if (!isOnlineAvailable && onlineTab) {
                onlineTab.style.display = "none";
            }

            // hide offline tab
            if (!isOfflineAvailable && clinicTab) {
                clinicTab.style.display = "none";
            }

            // auto select available tab
            if (isOnlineAvailable && !isOfflineAvailable) {
                appointmentType = "online";
                setActiveTab("online");
                window.__onAppointmentTypeChange?.(appointmentType);
            }

            if (isOfflineAvailable && !isOnlineAvailable) {
                appointmentType = "offline";
                setActiveTab("clinic");
                window.__onAppointmentTypeChange?.(appointmentType);
            }

            // Hide all book appointment buttons if both are unavailable
            if (!isOnlineAvailable && !isOfflineAvailable) {
                document.querySelectorAll(".cta-btn").forEach(btn => {
                    btn.style.display = "none";
                });
            }

        } catch (err) {
            console.warn("Failed to fetch appointment availability:", err.message);
            // Keep defaults if API fails - don't break the page
        }
    })();

    function setBodyScroll(disable) {
        document.body.style.overflow = disable ? "hidden" : "";
    }

    function openModal() {
        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");
        setBodyScroll(true);
    }

    function closeModal() {
        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");
        setBodyScroll(false);
    }

    openTriggers.forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            openModal();
        });
    });

    closeBtn?.addEventListener("click", closeModal);
    backdrop?.addEventListener("click", closeModal);

    /* ---- Patient Consent modal --------------------------------------------
       Swaps places with the booking modal: opening it hides the booking form
       (entered data is preserved, the form is never reset) and closing it or
       clicking "I Agree" brings the booking form straight back. */
    const consentModal = document.getElementById("consentModal");
    const consentClose = document.getElementById("consentModalClose");
    const consentBackdrop = document.getElementById("consentModalBackdrop");
    const consentAgree = document.getElementById("consentAgreeBtn");
    const consentFooter = document.getElementById("consentModalFooter");
    const consentDialog = consentModal?.querySelector(".consent-modal-dialog");

    // GA4 + Clarity helper for the consent flow. Mirrors the shape used by the
    // delegated data-ga-event tracker, which can't cover these (the Agree button
    // starts disabled, and open/scroll/close aren't clicks on a tagged element).
    function trackConsentEvent(eventName, params) {
      if (typeof gtag === "function") {
        gtag("event", eventName, {
          page_path: window.location.pathname,
          ...params,
        });
      }
      if (typeof trackClarityEvent === "function") {
        trackClarityEvent(eventName);
      } else if (typeof clarity === "function") {
        clarity("event", eventName);
      }
    }

    // Button label always reads "I Agree" — only its disabled state changes.
    // The "Please read the full notice to continue" hint carries the instruction.
    // The dialog itself is the scroller (overflow-y: auto); the body is static.
    function markAsRead() {
      if (!consentAgree) return;
      consentAgree.disabled = false;
      consentFooter?.classList.add("is-read");
      trackConsentEvent("consent_scrolled_to_bottom");
    }

    function checkScrolledToBottom() {
      if (!consentDialog || !consentAgree || !consentAgree.disabled) return;
      const remaining =
        consentDialog.scrollHeight - consentDialog.scrollTop - consentDialog.clientHeight;
      // 8px slack absorbs sub-pixel rounding and zoom levels.
      if (remaining <= 8) markAsRead();
    }

    function resetConsentGate() {
      if (!consentAgree) return;
      consentAgree.disabled = true;
      consentFooter?.classList.remove("is-read");
    }

    function openConsentModal() {
      if (!consentModal) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      consentModal.classList.add("is-open");
      consentModal.setAttribute("aria-hidden", "false");
      setBodyScroll(true);
      resetConsentGate();
      if (consentDialog) consentDialog.scrollTop = 0;
      // If the notice is short enough to need no scrolling, unlock immediately.
      requestAnimationFrame(checkScrolledToBottom);
      consentClose?.focus();
      trackConsentEvent("consent_modal_open");
    }

    function closeConsentModal(agreed, method) {
      if (!consentModal) return;
      // Captured before the gate resets, so we can see whether people who
      // dismissed the notice had actually read to the end.
      const hadRead = consentAgree ? !consentAgree.disabled : false;
      consentModal.classList.remove("is-open");
      consentModal.setAttribute("aria-hidden", "true");
      trackConsentEvent(agreed ? "consent_agreed" : "consent_dismissed", {
        method: method || "unknown",
        scrolled_to_bottom: hadRead,
      });
      if (consentCheckbox) {
        // Consent is granted only via "I Agree" — any other exit leaves it unticked.
        consentCheckbox.checked = !!agreed;
        consentCheckbox.dispatchEvent(new Event("change", { bubbles: true }));
      }
      // Return to the appointment form with all entered data intact.
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      setBodyScroll(true);
      consentCheckbox?.focus();
    }

    // Ticking the checkbox opens the notice; it only stays ticked after "I Agree".
    consentCheckbox?.addEventListener("click", (event) => {
      if (!consentModal) return;
      if (consentCheckbox.checked) {
        event.preventDefault();
        consentCheckbox.checked = false;
        openConsentModal();
      }
    });

    consentDialog?.addEventListener("scroll", checkScrolledToBottom, { passive: true });
    window.addEventListener("resize", checkScrolledToBottom);
    consentClose?.addEventListener("click", () => closeConsentModal(false, "close_button"));
    consentBackdrop?.addEventListener("click", () => closeConsentModal(false, "backdrop"));
    consentAgree?.addEventListener("click", () => closeConsentModal(true, "agree_button"));


    document.addEventListener("keydown", (event) => {
        if (event.key !== "Escape") return;
        // Consent modal sits on top of the booking form — it closes first.
        if (consentModal?.classList.contains("is-open")) {
            closeConsentModal(false, "escape_key");
        } else if (modal.classList.contains("is-open")) {
            closeModal();
        }
    });

    // Slide the tab highlight under the active tab (measured, so it follows any tab width).
    const tabsBar = clinicTab?.parentElement;
    function moveTabIndicator() {
        const current = [clinicTab, onlineTab].find((t) => t?.classList.contains("is-active"));
        if (!tabsBar || !current || !current.offsetWidth) return;
        tabsBar.style.setProperty("--tab-left", current.offsetLeft + "px");
        tabsBar.style.setProperty("--tab-top", current.offsetTop + "px");
        tabsBar.style.setProperty("--tab-width", current.offsetWidth + "px");
        tabsBar.style.setProperty("--tab-height", current.offsetHeight + "px");
        tabsBar.classList.add("is-positioned");
    }
    if (tabsBar && "ResizeObserver" in window) new ResizeObserver(moveTabIndicator).observe(tabsBar);
    window.addEventListener("resize", moveTabIndicator);

    function setActiveTab(active) {
        if (!clinicTab || !onlineTab) return;
        const alreadyActive = (active === "clinic" ? clinicTab : onlineTab).classList.contains("is-active");
        if (active === "clinic") {
            clinicTab.classList.add("is-active");
            onlineTab.classList.remove("is-active");
            clinicTab.setAttribute("aria-selected", "true");
            onlineTab.setAttribute("aria-selected", "false");
        } else {
            clinicTab.classList.remove("is-active");
            onlineTab.classList.add("is-active");
            clinicTab.setAttribute("aria-selected", "false");
            onlineTab.setAttribute("aria-selected", "true");
        }
        moveTabIndicator();
        if (!alreadyActive) {
            // Available days/slots depend on the appointment type, so a date or slot chosen
            // under the other type must not carry over. Name, phone, email etc. are kept.
            form.dispatchEvent(new CustomEvent("slotreset"));
            const timeSelect = document.getElementById("preferredTime");
            if (timeSelect) timeSelect.innerHTML = '<option value="">Select Time Slot</option>';
            showError("preferredDate", "");
            showError("preferredTime", "");
            form.classList.remove("is-switching");
            void form.offsetWidth; // restart the animation
            form.classList.add("is-switching");
        }
    }

    // Fix: previously these two tabs each had TWO click listeners attached
    // (one set here, an identical second set further down) which both called
    // setActiveTab redundantly. Consolidated into a single listener per tab
    // that both switches the UI and updates appointmentType.
    let appointmentType = "offline";

    clinicTab?.addEventListener("click", () => {
        setActiveTab("clinic");
        appointmentType = "offline";
        window.__onAppointmentTypeChange?.(appointmentType);
    });
    // Telemedicine note: hover (mouse) or tap (touch) the info icon; Esc / outside tap closes.
    const infoIcon = document.getElementById("onlineConsultInfo");
    const infoTip = document.getElementById("onlineConsultTip");
    function toggleInfoTip(show) {
      if (!infoIcon || !infoTip) return;
      infoTip.hidden = !show;
      infoIcon.classList.toggle("is-open", show);
    }
    infoIcon?.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") toggleInfoTip(true); });
    infoIcon?.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") toggleInfoTip(false); });
    infoIcon?.addEventListener("click", () => toggleInfoTip(infoTip.hidden));
    document.addEventListener("click", (e) => { if (!infoIcon?.contains(e.target)) toggleInfoTip(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") toggleInfoTip(false); });

    onlineTab?.addEventListener("click", () => {
        setActiveTab("online");
        appointmentType = "online";
        window.__onAppointmentTypeChange?.(appointmentType);
    });

    function markFieldState(name, hasError) {
        const field = form[name];
        const fieldElement = Array.isArray(field) ? field[0] : field;
        if (!fieldElement) return;
        fieldElement.classList.toggle("is-invalid", hasError);
        fieldElement.setAttribute("aria-invalid", hasError ? "true" : "false");
        if (name === "preferredDate") {
            const displayField = document.getElementById("preferredDateText");
            if (displayField) {
                displayField.classList.toggle("is-invalid", hasError);
                displayField.setAttribute("aria-invalid", hasError ? "true" : "false");
            }
        }
    }

    function showError(name, message) {
        const errorEl = form.querySelector(`.booking-error[data-error-for="${name}"]`);
        if (errorEl) {
            errorEl.textContent = message || "";
        }
    }

    function clearErrors() {
        form.querySelectorAll(".booking-error").forEach((el) => {
            el.textContent = "";
        });
    }

    function validateEmail(value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(value);
    }

    function validatePhone(value) {
        const phoneRegex = /^\+?[0-9\s-]{7,10}$/;
        return phoneRegex.test(value);
    }

    function validateDateNotPast(value) {
        if (!value) return false;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const chosen = new Date(value);
        return chosen >= today;
    }

    const preferredDateInput = document.getElementById("preferredDate");
    const preferredTimeSelect = document.getElementById("preferredTime");
    const reportInput = document.getElementById("report");
    const filePreviewDiv = document.getElementById("filePreview");
    const bookingLoader = document.getElementById("bookingLoader");
    const submitBtn = document.getElementById("submitBtn");

    if (preferredDateInput) {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, "0");
        const dd = String(today.getDate()).padStart(2, "0");
        preferredDateInput.setAttribute("min", `${yyyy}-${mm}-${dd}`);
    }

    // FILE PREVIEW
    reportInput?.addEventListener("change", (e) => {
        const file = e.target.files[0];
        filePreviewDiv.innerHTML = "";
        compressedFile = null;

        if (!file) return;

        const isImage = file.type.startsWith("image/");
        const isPdf = file.type === "application/pdf";

        window.trackEvent?.("report_uploaded", {
            file_type: isPdf ? "pdf" : isImage ? "image" : "other"
        });

        if (isImage) {
            // Show compression status
            filePreviewDiv.innerHTML = `
                <div class="preview-container">
                    <div style="text-align: center; padding: 20px;">
                        <p style="margin: 0; color: #666;">Compressing image...</p>
                    </div>
                </div>
            `;

            (async function () {
                try {
                    // Compress the image
                    console.time("compression");

                    compressedFile = await compressImage(file);

                    console.timeEnd("compression");

                    if (!compressedFile) {
                        throw new Error("Compression failed");
                    }

                    const fileName = file.name;
                    const originalSizeKB = (file.size / 1024).toFixed(2);
                    const compressedSizeKB = (compressedFile.size / 1024).toFixed(2);
                    const compressionPercent = Math.round(
                        ((file.size - compressedFile.size) / file.size) * 100
                    );

                    // Create preview from compressed blob
                    const previewReader = new FileReader();
                    previewReader.onload = (event) => {
                        filePreviewDiv.innerHTML = `
                        <div class="preview-container">
                            <img src="${event.target.result}" alt="Preview" class="preview-image" />
                            <div class="preview-info">
                                <p class="preview-name">${fileName}</p>
                                <p class="preview-size">${compressedSizeKB} KB</p>
                            </div>
                        </div>
                    `;
                    };
                    previewReader.readAsDataURL(compressedFile);

                } catch (err) {
                    console.error("Compression error:", err);
                    filePreviewDiv.innerHTML = `
                    <div class="preview-container">
                        <div style="text-align: center; padding: 20px; color: #f44336;">
                            <p>Error compressing image. Please try another file.</p>
                        </div>
                    </div>
                `;
                }
            })();

        } else if (isPdf) {
            // PDFs are not compressed, just show preview
            const fileSize = (file.size / 1024).toFixed(2);
            compressedFile = file; // Use original PDF

            filePreviewDiv.innerHTML = `
                <div class="preview-container">
                    <div class="preview-pdf">
                        <i class="fa-solid fa-file-pdf"></i>
                    </div>
                    <div class="preview-info">
                        <p class="preview-name">${file.name}</p>
                        <p class="preview-size">${fileSize} KB</p>
                    </div>
                </div>
            `;
        }
    });

    // LOAD SLOTS API
    preferredDateInput?.addEventListener("change", async () => {

        const selectedDate = preferredDateInput.value;

        if (!selectedDate) return;

        try {

            const formData = new FormData();

            formData.append("UserId", doctorId);
            formData.append("Date", selectedDate);
            formData.append("Type", appointmentType);

            const response = await fetch(`${API_BASE}/api/Patient_Appointment/getslots`, {
                method: "POST",
                body: formData
            });
            console.log(response);

            const slots = await response.json();

            preferredTimeSelect.innerHTML =
                `<option value="">Select Time Slot</option>`;

            if (!slots || slots.length === 0) {

                preferredTimeSelect.innerHTML =
                    `<option value="">No Slots Available</option>`;

                return;
            }

            slots.forEach(slot => {
                preferredTimeSelect.innerHTML +=
                    `<option value="${slot.id}" data-label="${slot.label}">${slot.label}</option>`;
            });

        } catch (err) {

            console.error(err);

        }
    });

    let isSubmitting = false;

    form.addEventListener("submit", async (event) => {

        event.preventDefault();

        if (isSubmitting) {
            return;
        }

        clearErrors();

        const fullName = form.fullName.value.trim();
        const email = form.email.value.trim();
        const phone = form.phone.value.trim();
        const preferredDate = form.preferredDate.value;
        const preferredTime = form.preferredTime.value;
        const selectedTimeOption = preferredTimeSelect.selectedOptions[0];
        const preferredTimeLabel = selectedTimeOption ? selectedTimeOption.dataset.label : "";
        const reason = form.reason.value.trim();
        //const report = form.report.value.trim();
        const consentGiven = form.consentCheckbox.checked;

        let isValid = true;

        if (!fullName) {
            showError("fullName", "Please enter your full name.");
            isValid = false;
        }

        if (!email) {
            showError("email", "Please enter your email address.");
            isValid = false;
        } else if (!validateEmail(email)) {
            showError("email", "Please enter a valid email address.");
            isValid = false;
        }

        if (!phone) {
            showError("phone", "Please enter your phone number.");
            isValid = false;
        } else if (iti && phoneUtilsReady && !iti.isValidNumber()) {
            showError("phone", "Please enter a valid phone number.");
            isValid = false;
        }

        if (!preferredDate) {
            showError("preferredDate", "Please select a preferred date.");
            isValid = false;
        } else if (!validateDateNotPast(preferredDate)) {
            showError("preferredDate", "Date cannot be in the past.");
            isValid = false;
        }

        if (!preferredTime) {
            showError("preferredTime", "Please select a time slot.");
            isValid = false;
        }

        if (!reason || reason.length < 10) {
            showError("reason", "Please provide a brief description (min 10 characters).");
            isValid = false;
        }

        //if (!report || report.length == 0) {
        //    showError("report", "Please provide a image");
        //    isValid = false;
        //}

        // Bug fix: the form has `novalidate`, so the native `required` on the
        // consent checkbox was never enforced and nothing here checked it —
        // users could submit without consenting. Now actually validated.
        if (!consentGiven) {
            showError("consentCheckbox", "Please provide consent to proceed.");
            isValid = false;
        }

        if (!isValid) return;

        isSubmitting = true;
        submitBtn.disabled = true;
        submitBtn.style.display = "none";
        filePreviewDiv.style.display = "none";
        bookingLoader.setAttribute("aria-hidden", "false");

        try {
            const formData = new FormData();

            formData.append("DoctorId", doctorId);
            formData.append("FullName", fullName);
            formData.append("Phone", phone);
            formData.append("Email", email);
            formData.append("Date", preferredDate);
            formData.append("Type", appointmentType);

            const dayName = new Date(preferredDate).toLocaleDateString("en-US", { weekday: "long" });

            formData.append("Day", dayName);
            formData.append("SlotId", preferredTime);
            formData.append("Time", preferredTimeLabel);
            formData.append("Reason", reason);

            // Use compressed file if available
            if (compressedFile) {
                formData.append("Upload", compressedFile);
            }

            const response = await fetch(`${API_BASE}/api/Patient_Appointment/patient_appointment`, {
                method: "POST",
                body: formData
            });

            let result;
            let rawText = await response.text();

            try {
                result = JSON.parse(rawText);
            } catch {
                result = null;
            }

            const appointmentTypeResult = result?.data?.type ?? result?.type; // API now nests details under `data`
            const addressMessage = result?.message;

            if (appointmentTypeResult === "online") {
                const meetLink = result?.data?.meetLink ?? result?.meetLink;
                const msg = meetLink
                    ? `Your appointment is confirmed.<br/><br/>Please join 5 minutes before your scheduled time. Check your email for details.`
                    : "Your online consultation has been booked successfully.";
                showPopup(msg, true);
                window.__trackBookingSuccess?.("online");
            } else if (appointmentTypeResult === "offline") {
                const locationHtml = `
        <strong>Appointment Location:</strong><br/>
        ${clinicName || ""}<br/>
        ${clinicAddress || ""}<br/>
        ${clinicDistrict || ""}${clinicState ? ", " + clinicState : ""}${clinicPincode ? " – " + clinicPincode : ""}
    `;
                const msg = `Hello ${fullName},<br/><br/>
    Your Appointment is Confirmed!<br/><br/>
    ${locationHtml}<br/><br/>
    Confirmation details have been sent to your registered email<br/>
    Please arrive 15 minutes before your scheduled appointment to complete any necessary check-in.
`;
                showPopup(msg, true);
                window.__trackBookingSuccess?.("offline");
            } else if (!response.ok) {
                showPopup(addressMessage || "Something went wrong while booking your appointment.", false);
                return;
            }

            form.reset();
            filePreviewDiv.innerHTML = "";
            clearErrors();
            compressedFile = null;
            closeModal();

        } catch (err) {
            console.error(err);
            alert("Something went wrong.");

        }
        finally {
            isSubmitting = false;
            submitBtn.disabled = false;
            submitBtn.style.display = "block";
            filePreviewDiv.style.display = "block";
            bookingLoader.setAttribute("aria-hidden", "true");
        }
    });

    function showPopup(message, success = true) {

        // Remove existing popup if any
        document.getElementById("customPopup")?.remove();

        const popup = document.createElement("div");

        popup.id = "customPopup";

        popup.innerHTML = `
    <div style="
        position:fixed;
        top:0;
        left:0;
        width:100%;
        height:100%;
        background:rgba(0,0,0,.5);
        display:flex;
        justify-content:center;
        align-items:center;
        z-index:999999;
    ">
        <div style="
            background:#fff;
            width:800px;
            max-width:90%;
            border-radius:12px;
            padding:30px;
            text-align:center;
            box-shadow:0 10px 30px rgba(0,0,0,.3);
            animation:popupScale .25s ease;
            font-family:Arial,sans-serif;
        ">

            <div style="
                font-size:65px;
                margin-bottom:15px;
                color:${success ? "#28a745" : "#dc3545"};
            ">
                <i class="fa-solid ${success ? "fa-circle-check" : "fa-circle-xmark"}"></i>
            </div>

            <h2 style="
                margin:0 0 15px;
                color:#333;
            ">
                ${success ? "Success" : "Error"}
            </h2>

            <p style="
                margin:0 0 25px;
                color:#666;
                line-height:1.5;
            ">
                ${message}
            </p>

            <button id="popupOkBtn"
                style="
                    background:${success ? "#28a745" : "#dc3545"};
                    color:#fff;
                    border:none;
                    padding:10px 35px;
                    border-radius:6px;
                    cursor:pointer;
                    font-size:15px;
                ">
                OK
            </button>

        </div>
    </div>
    `;

        document.body.appendChild(popup);

        document.getElementById("popupOkBtn").onclick = () => {
            popup.remove();
        };
    }

})();
    Object.assign(form.dataset, original);
})(compressImage);

window.__trackBookingSuccess = type => window.trackEvent?.("booking_submitted", { appointment_type: type });
(function () {
  function checkTruncation(wrap) {
    var btn = wrap.querySelector(".read-more-btn");
    var content = wrap.querySelector(".read-more-content");
    if (!btn || !content) return;

    if (wrap.classList.contains("is-expanded")) { btn.style.display = ""; return; }
    var isTruncated = content.scrollHeight > content.clientHeight + 2;
    btn.style.display = isTruncated ? "" : "none";
  }

  function bindToggle(wrap) {
    var btn = wrap.querySelector(".read-more-btn");
    var label = btn && btn.querySelector("span");
    if (!btn || btn.dataset.bound) return;
    btn.dataset.bound = "true";
    btn.addEventListener("click", function () {
      var expanded = wrap.classList.toggle("is-expanded");
      btn.setAttribute("aria-expanded", expanded ? "true" : "false");
      if (label) label.textContent = expanded ? "Read Less" : "Read More";
    });
  }

  function initReadMore(root) {
    (root || document).querySelectorAll(".read-more-wrap").forEach(function (wrap) {
      bindToggle(wrap);
      checkTruncation(wrap);
    });
  }

  window.DigiDrReadMore = { init: initReadMore, check: checkTruncation };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { initReadMore(); });
  } else {
    initReadMore();
  }

  function debounce(fn, wait) {
    var t;
    return function () {
      clearTimeout(t);
      t = setTimeout(fn, wait);
    };
  }

  window.addEventListener("resize", debounce(function () { initReadMore(); }, 200));
})();

/* FAQ accordion — universal .faq-item / .faq-question / .faq-answer */
(function () {
  var faqList = document.querySelector(".faq-list");
  if (!faqList) return;

  faqList.addEventListener("click", function (e) {
    var btn = e.target.closest(".faq-question");
    if (!btn) return;

    var item = btn.closest(".faq-item");
    var isActive = item.classList.contains("is-active");

    faqList.querySelectorAll(".faq-item.is-active").forEach(function (openItem) {
      if (openItem !== item) {
        openItem.classList.remove("is-active");
        openItem.querySelector(".faq-question").setAttribute("aria-expanded", "false");
      }
    });

    item.classList.toggle("is-active", !isActive);
    btn.setAttribute("aria-expanded", String(!isActive));
  });
})();

// Hide the chatbot launcher while the footer is on screen
(function () {
  const footer = document.querySelector(".site-footer");
  if (!footer || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      document.body.classList.toggle("footer-in-view", entry.isIntersecting);
    });
  });
  observer.observe(footer);
})();

// Facebook Posts Carousel — live embeds from the DigiDr social feed API.
// Cards hold Facebook SDK embeds, which must never be cloned (a cloned embed
// renders blank) nor re-parented (that reloads the iframe). So the DOM is built
// once and left alone: paging only changes the container's scrollLeft, which
// the browser handles natively without touching any card.
(function () {
    // Read the slug from the rendered body dataset.
    // Hide this section if the slug is unresolved.
    const RAW_SLUG = (document.body.dataset.slug || "").trim();
    const DOCTOR_SLUG = RAW_SLUG.includes("{{") ? "" : RAW_SLUG;
    const API_BASE = "https://digidrapi.digidr.app";
    const FB_GRAPH_VERSION = "v23.0"; // Deprecated versions render blank, not errors — bump periodically.
    const MAX_CARDS = 5;
    const MAX_POST_AGE_DAYS = 183;
    const POSTS_PER_ACCOUNT = 50;
    const FEED_TIMEOUT_MS = 7000; // No answer by then → section stays hidden, even if a reply arrives later.

    const section = document.getElementById("social-media");
    const carousel = document.getElementById("socialMediaCarousel");
    const track = document.getElementById("socialMediaTrack");
    const prevBtn = document.querySelector(".social-carousel-prev");
    const nextBtn = document.querySelector(".social-carousel-next");

    if (!section || !carousel || !track) return;

    // The section only shows when the doctor has posts to display. No connected
    // feed, no qualifying posts, an API failure, an unset slug or no answer within
    // FEED_TIMEOUT_MS all hide the whole section, so the page flows straight on.
    function hideSection() {
        section.hidden = true;
        section.style.display = "none"; // Templates may set display on <section>, beating [hidden].
    }

    if (!DOCTOR_SLUG) {
        hideSection();
        return;
    }

    function fetchJson(url) {
        const attempt = () => fetch(url, { credentials: "omit" }).then((r) => {
            if (!r.ok) throw new Error("HTTP " + r.status);
            return r.json();
        });
        // One retry — short network blips are common on mobile.
        return attempt().catch(
            () => new Promise((res) => setTimeout(res, 800)).then(attempt)
        );
    }

    function isVideoPermalink(url) {
        return /\/videos\//i.test(url);
    }

    function isRecent(createdAt) {
        const t = Date.parse(createdAt);
        if (isNaN(t)) return false; // Fail closed — unknown age is treated as stale.
        return (Date.now() - t) / 86400000 <= MAX_POST_AGE_DAYS;
    }

    function fetchDoctorPosts(slug) {
        const url = API_BASE + "/api/MicrositeSocialFeed/" +
            encodeURIComponent(slug) + "?limit=" + POSTS_PER_ACCOUNT;

        return fetchJson(url).then((data) => {
            if (!data || data.success === false || !Array.isArray(data.feeds)) return [];

            const entries = [];
            data.feeds.forEach((feed) => {
                if (!feed || feed.platform !== "facebook" || !Array.isArray(feed.posts)) return;
                feed.posts.forEach((post) => {
                    if (!post || !post.permalink) return;
                    if (!/#digidr(?!\w)/i.test(post.message || "")) return;
                    if (isVideoPermalink(post.permalink)) return;
                    if (!isRecent(post.createdAt)) return;
                    entries.push({
                        accountName: (feed.accountName || "").trim(),
                        permalink: post.permalink,
                        createdAt: post.createdAt || ""
                    });
                });
            });

            entries.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
            return entries.slice(0, MAX_CARDS);
        }).catch(() => []);
    }

    let fbSdkPromise = null;
    function loadFbSdk() {
        if (fbSdkPromise) return fbSdkPromise;
        fbSdkPromise = new Promise((resolve, reject) => {
            const s = document.createElement("script");
            s.src = "https://connect.facebook.net/en_US/sdk.js";
            s.async = true;
            s.defer = true;
            s.crossOrigin = "anonymous";
            s.onload = () => {
                if (!window.FB) return reject(new Error("FB missing"));
                // xfbml:false — parsing is triggered manually once the cards exist.
                window.FB.init({ xfbml: false, version: FB_GRAPH_VERSION });
                resolve(window.FB);
            };
            s.onerror = () => reject(new Error("SDK blocked"));
            document.body.appendChild(s);
        });
        return fbSdkPromise;
    }

    function embedWidth() {
        const raw = getComputedStyle(carousel).getPropertyValue("--post-card-width");
        return parseInt(raw, 10) || 300;
    }

    // The SDK reports success even when the embed is empty: with the plugin
    // iframe blocked (tracker blockers, third-party-cookie restrictions), it
    // still sets fb-xfbml-state="rendered", fires xfbml.render, AND removes the
    // nested fallback blockquote — leaving a 0px iframe in a blank card. So a
    // card only counts as loaded if its iframe actually has height; otherwise we
    // swap in our own link card, which the SDK cannot strip.
    function settleCard(card) {
        if (card.dataset.settled) return;

        const frame = card.querySelector("iframe");
        if (frame && frame.getBoundingClientRect().height > 40) {
            card.dataset.settled = "1";
            card.classList.add("is-loaded");
            return;
        }
        if (!card.dataset.deadline || Date.now() < +card.dataset.deadline) return;

        card.dataset.settled = "1";
        card.classList.add("is-loaded", "is-fallback");
        card.textContent = "";

        const link = document.createElement("a");
        link.className = "social-post-fallback";
        link.href = card.dataset.permalink || "#";
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        const icon = document.createElement("i");
        icon.className = "fa-brands fa-facebook";
        icon.setAttribute("aria-hidden", "true");

        const label = document.createElement("span");
        label.textContent = card.dataset.account
            ? "View this post from " + card.dataset.account + " on Facebook"
            : "View this post on Facebook";

        link.append(icon, label);
        card.appendChild(link);
    }

    function settleAll() {
        track.querySelectorAll(".social-post-card").forEach(settleCard);
    }

    // Poll briefly: a blocked embed never fires an event we could listen for.
    function watchCards() {
        const deadline = Date.now() + 6000;
        track.querySelectorAll(".social-post-card").forEach((card) => {
            card.dataset.deadline = String(deadline);
        });
        const timer = setInterval(() => {
            settleAll();
            const pending = track.querySelectorAll(".social-post-card:not([data-settled])");
            if (!pending.length) clearInterval(timer);
        }, 400);
    }

    // Skeleton that mirrors a Facebook post (avatar + name, image, text lines).
    // Used for placeholder cards while the feed loads, and layered behind each
    // real embed until its iframe paints; hidden via .is-loaded, never moved.
    function buildSkeleton() {
        const skel = document.createElement("div");
        skel.className = "social-post-skeleton";
        skel.setAttribute("aria-hidden", "true");
        skel.innerHTML =
            '<div class="sk-head"><span class="sk sk-avatar"></span>' +
            '<span class="sk-lines"><span class="sk sk-line sk-w60"></span>' +
            '<span class="sk sk-line sk-w40"></span></span></div>' +
            '<span class="sk sk-media"></span>' +
            '<span class="sk sk-line"></span>' +
            '<span class="sk sk-line sk-w80"></span>';
        return skel;
    }

    function showSkeletons() {
        track.innerHTML = "";
        track.setAttribute("aria-busy", "true");
        for (let i = 0; i < 3; i++) {
            const card = document.createElement("div");
            card.className = "social-post-card is-placeholder";
            card.appendChild(buildSkeleton());
            track.appendChild(card);
        }
    }

    function buildCard(entry, width) {
        const card = document.createElement("article");
        card.className = "social-post-card";
        card.dataset.permalink = entry.permalink;
        if (entry.accountName) card.dataset.account = entry.accountName;

        const embed = document.createElement("div");
        embed.className = "fb-post";
        embed.setAttribute("data-href", entry.permalink);
        embed.setAttribute("data-width", String(width));
        embed.setAttribute("data-show-text", "true");

        // Visible if the SDK is blocked by an ad blocker or cookie restrictions.
        const fallback = document.createElement("blockquote");
        fallback.className = "fb-xfbml-parse-ignore";
        fallback.setAttribute("cite", entry.permalink);
        const link = document.createElement("a");
        link.href = entry.permalink;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = entry.accountName
            ? "View this post from " + entry.accountName + " on Facebook"
            : "View this post on Facebook";
        fallback.appendChild(link);

        embed.appendChild(fallback);
        card.appendChild(buildSkeleton());
        card.appendChild(embed);
        return card;
    }

    function initPaging() {
        if (!prevBtn || !nextBtn) return;

        function stepSize() {
            const card = track.firstElementChild;
            if (!card) return carousel.clientWidth;
            const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
            const span = card.offsetWidth + gap;
            const perPage = Math.max(1, Math.floor(carousel.clientWidth / span));
            return span * perPage;
        }

        function syncButtons() {
            const fits = carousel.scrollWidth <= carousel.clientWidth + 1;
            prevBtn.hidden = nextBtn.hidden = fits;
            prevBtn.disabled = carousel.scrollLeft <= 0;
            nextBtn.disabled = carousel.scrollLeft >= carousel.scrollWidth - carousel.clientWidth - 1;
        }

        prevBtn.addEventListener("click", () => {
            carousel.scrollBy({ left: -stepSize(), behavior: "smooth" });
        });
        nextBtn.addEventListener("click", () => {
            carousel.scrollBy({ left: stepSize(), behavior: "smooth" });
        });

        carousel.addEventListener("scroll", syncButtons, { passive: true });
        window.addEventListener("resize", syncButtons);
        syncButtons();
    }

    function embedPosts() {
        watchCards();
        loadFbSdk().then((FB) => {
            FB.Event.subscribe("xfbml.render", settleAll);
            FB.XFBML.parse(track, settleAll);
            initPaging();
        }).catch(() => {
            // SDK never loaded — settle immediately into link cards.
            track.querySelectorAll(".social-post-card").forEach((card) => {
                card.dataset.deadline = "0";
            });
            settleAll();
            initPaging();
        });
    }

    function renderPosts(entries) {
        const width = embedWidth();
        const frag = document.createDocumentFragment();
        entries.forEach((entry) => frag.appendChild(buildCard(entry, width)));
        track.innerHTML = ""; // drop the placeholder skeletons
        track.appendChild(frag);
        track.removeAttribute("aria-busy");

        // The Facebook SDK (and the paint watchdog) still wait until the section
        // nears the viewport; only the small feed request runs at page load.
        if ("IntersectionObserver" in window) {
            const io = new IntersectionObserver((seen, obs) => {
                if (seen.some((e) => e.isIntersecting)) {
                    obs.disconnect();
                    embedPosts();
                }
            }, { rootMargin: "400px 0px" });
            io.observe(section);
        } else {
            embedPosts();
        }
    }

    // The feed is fetched at page load, not when the section scrolls into view,
    // so a doctor without posts has the section hidden before the visitor gets
    // there — it never collapses under them mid-read.
    showSkeletons();

    let decided = false;
    const timeout = setTimeout(() => {
        if (decided) return;
        decided = true;
        hideSection();
    }, FEED_TIMEOUT_MS);

    fetchDoctorPosts(DOCTOR_SLUG).then((entries) => {
        if (decided) return; // Late reply — the section is already hidden.
        decided = true;
        clearTimeout(timeout);
        if (!entries.length) {
            hideSection();
            return;
        }
        renderPosts(entries);
    });
})();

// Keep the clinic address and both contact rows visible when a value is missing.
(function renderContactDetails() {
  const info = document.querySelector('[data-contact-info]');
  if (!info) return;

  const phone = info.querySelector('[data-contact-phone]');
  const phoneDigits = phone ? phone.textContent.split('-').slice(1).join('').replace(/[^\dXx]/g, '') : '';
  if (phoneDigits.length < 6) {
    if (phone) phone.replaceWith('Phone number: NA');
    document.querySelectorAll('[data-contact-phone-cta]').forEach((btn) => btn.remove());
  }

  const email = info.querySelector('[data-contact-email]');
  if (email && !/^[^\s@{}]+@[^\s@{}]+\.[^\s@{}]+$/.test(email.textContent.trim())) {
    email.replaceWith('Email: NA');
  }
})();

// Normalize each hero value before the shared counter reads it.
(function () {
  const since = document.querySelector('[data-practising-since]');
  if (since) {
    const raw = since.textContent.trim();
    const year = raw.match(/\b(?:19|20)\d{2}\b/);
    since.textContent = year && !raw.includes('{{') ? year[0] : 'NA';
  }
  document.querySelectorAll('[data-languages-count]').forEach((count) => {
    const raw = count.textContent.trim();
    if (!/^\d+$/.test(raw) || Number(raw) === 0) count.textContent = 'NA';
  });
  const modes = document.querySelector('[data-consultation-count]');
  if (modes) {
    const count = modes.textContent.trim();
    const card = modes.closest('.consultation-stat');
    const list = card.querySelector('[data-consultation-modes]');
    const empty = card.querySelector('[data-consultation-empty]');
    modes.hidden = count !== '1';
    if (count === '1') modes.textContent = '1 mode';
    list.hidden = count !== '2';
    empty.hidden = count === '1' || count === '2';
  }
  var fel = document.querySelector('[data-hero-fellowship]');
  if (fel && (!fel.textContent.replace(/Fellowship:/i, "").trim() || fel.textContent.indexOf("{{") !== -1)) { fel.hidden = true; fel.style.display = "none"; }
})();


// DigiDr Stat Counter
(function () {
  const statEls = document.querySelectorAll("[data-counter]");
  if (!statEls.length) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const DURATION = 1400;

  function parseTarget(text) {
    const match = text.trim().match(/^([\d,]+)(.*)$/);
    if (!match) return null;
    const target = parseInt(match[1].replace(/,/g, ""), 10);
    if (isNaN(target)) return null;
    return { target, prefix: match[1], suffix: match[2] || "" };
  }

  function formatWithCommas(value, template) {
    if (!template.includes(",")) return String(value);
    return value.toLocaleString("en-US");
  }

  function animateCount(el) {
    const original = el.textContent;
    const parsed = parseTarget(original);
    if (!parsed) return;

    const { target, prefix, suffix } = parsed;

    if (prefersReducedMotion) {
      el.textContent = prefix + suffix;
      return;
    }

    el.textContent = "0" + suffix;

    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / DURATION, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      el.textContent = formatWithCommas(current, prefix) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  statEls.forEach((el) => observer.observe(el));
})();

/* Keyboard and attachment handling */
(function () {
    const date = document.getElementById("preferredDateText");
    date?.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") { event.preventDefault(); date.click(); }
    });
    const form = document.getElementById("bookingForm");
    const report = form?.querySelector("#report");
    const preview = form?.querySelector("#filePreview");
    if (report && preview) {
        // The file reader replaces the preview contents asynchronously.
        // Keep the remove control alongside it so it survives each update.
        const attachment = document.createElement("div");
        attachment.className = "booking-upload-preview";
        attachment.hidden = true;
        preview.before(attachment);
        preview.setAttribute("role", "status");
        const clear = document.createElement("button");
        clear.type = "button";
        clear.className = "upload-clear";
        clear.setAttribute("aria-label", "Remove report");
        clear.title = "Remove report";
        clear.innerHTML = `<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 6h18M9 6V3h6v3M5 6l1 13a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-13M10 10v7m4-7v7"/>
        </svg><span>Remove report</span>`;
        attachment.append(preview, form.querySelector('[data-error-for="report"]'), clear);
        report.addEventListener("change", () => { attachment.hidden = !report.files.length && !form.querySelector('[data-error-for="report"]')?.textContent; });
        form.addEventListener("reset", () => { attachment.hidden = true; });
        clear.addEventListener("click", () => {
            report.value = "";
            report.dispatchEvent(new Event("change"));
            form.querySelector(".booking-upload-btn")?.focus();
        });
    }
    document.addEventListener("keydown", event => {
        const dialog = document.getElementById("customPopup")
            || document.querySelector(".booking-modal.is-open,.gallery-lightbox.is-open,.chatbot-fab-wrap.is-open .chatbot-window");
        if (!dialog) return;
        if (dialog.id === "customPopup" && event.key === "Escape") { document.getElementById("popupOkBtn")?.click(); return; }
        if (event.key !== "Tab") return;
        const controls = Array.from(dialog.querySelectorAll('a[href],button:not(:disabled),input:not(:disabled),textarea,select,[tabindex="0"]'))
            .filter(el => el.getClientRects().length && getComputedStyle(el).visibility !== "hidden" && el.tabIndex >= 0);
        const first = controls[0], last = controls[controls.length - 1];
        if (!first) return;
        if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
            event.preventDefault(); last.focus();
        } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
            event.preventDefault(); first.focus();
        }
    });
})();

const uploadLabel = document.querySelector(".booking-upload-btn");
uploadLabel?.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        document.getElementById("report")?.click();
    }
});


(function () {
  const template = document.getElementById("doctor-faq-section");
  if (!template) return;
  const faqList = template.content.querySelector(".faq-list");

  faqList.querySelectorAll(".faq-item").forEach(item => {
    const question = item.querySelector(".faq-question span").textContent.trim();
    const answer = item.querySelector(".faq-answer p").textContent.trim();
    if ([question, answer].some(value => !value || /^\{\{\s*(?:faqquestion|faqanswer)\s*\}\}$/.test(value))) item.remove();
  });
  if (!faqList.firstElementChild) {
    template.remove();
    return;
  }

  function setExpanded(item, expanded) {
    item.classList.toggle("is-active", expanded);
    item.querySelector(".faq-question").setAttribute("aria-expanded", String(expanded));
    item.querySelector(".faq-answer").setAttribute("aria-hidden", String(!expanded));
  }

  faqList.querySelectorAll(".faq-item").forEach((item, index) => {
    const button = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    button.id = "question-" + index;
    answer.id = "answer-" + index;
    button.setAttribute("aria-controls", answer.id);
    answer.setAttribute("aria-labelledby", button.id);
    setExpanded(item, index === 0);
  });

  faqList.addEventListener("click", event => {
    const button = event.target.closest(".faq-question");
    if (!button) return;
    const item = button.closest(".faq-item");
    const openItem = faqList.querySelector(".is-active");
    if (openItem && openItem !== item) setExpanded(openItem, false);
    setExpanded(item, item !== openItem);
    window.trackEvent?.(item !== openItem ? 'faq_open' : 'faq_close', { question_position: [...faqList.children].indexOf(item) + 1 });
  });
  template.replaceWith(template.content);
})();

document.querySelectorAll('#mainNav a[href="#"],footer a[href="#"]').forEach(link => {if (link.textContent.trim() === 'Blog') link.addEventListener('click', e => e.preventDefault());});
const spokenLanguages = document.querySelector('[data-profile-languages]');
if (spokenLanguages && !spokenLanguages.textContent.trim()) spokenLanguages.textContent = 'NA';

/* Keep a readable control when the icon CDN cannot be reached. */
(() => {
  const drawings = {
    'share-nodes':'M8 11l8-5M8 13l8 5M8 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0M22 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0M22 19a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
    'phone':'M3 3l5-1 2 6-3 2q2 5 7 7l2-3 6 2-1 5Q6 23 3 3Z',
    'whatsapp':'M3 21l1-5a9.4 9.4 0 1 1 4 4ZM8 8q0 7 8 8l1-2-3-1-1 1-3-3 1-1-1-3Z',
    'graduation-cap':'M1 9l11-6 11 6-11 5ZM5 12v5q7 5 14 0v-5M22 10v7',
    'id-card':'M2 4h20v16H2ZM13 10h6m-6 4h5M5 16q3-5 6 0M10 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
    'language':'M2 6h12M8 3v3M5 9l6 7M12 6Q10 15 2 18M12 21l5-12 5 12M14 17h6',
    'calendar-days':'M3 5h18v16H3ZM3 10h18M7 3v4M17 3v4M8 15h1m5 0h1',
    'arrow-down':'M12 3v18M5 14l7 7 7-7','chevron-down':'M5 9l7 7 7-7',
    'video':'M3 5h11a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1ZM16 10l6-4v12l-6-4',
    'laptop-medical':'M3 17V5h18v12M2 17h20v2H2ZM9 11h6m-3-3v6',
    'house-medical':'M2 11L12 2l10 9M5 10v11h14V10M9 14h6m-3-3v6',
    'stethoscope':'M4 3H2v4a6 6 0 0 0 12 0V3h-2M8 13v2a5.5 5.5 0 0 0 11 0v-3M22 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
    'location-dot':'M12 22Q4 14 4 10a8 8 0 0 1 16 0q0 4-8 12M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
    'globe':'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-8 10 0 20 8-10 0-20',
    'instagram':'M7 2h10q5 0 5 5v10q0 5-5 5H7q-5 0-5-5V7q0-5 5-5M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0M17 7h.5',
    'youtube':'M5 5h14q3 0 3 3v8q0 3-3 3H5q-3 0-3-3V8q0-3 3-3ZM10 9l5 3-5 3Z'
  };
  const symbols = {facebook:'f','facebook-f':'f','linkedin-in':'in','x-twitter':'𝕏','circle-info':'ⓘ', 'chevron-right':'›','chevron-left':'‹'};
  document.fonts.ready.then(() => {
    for (const icon of document.querySelectorAll('i:is(.fa-solid,.fa-regular,.fa-brands)')) {
      const face = getComputedStyle(icon).fontFamily.split(',')[0].replace(/["']/g,'');
      if ([...document.fonts].some(font => font.family.replace(/["']/g,'') === face && font.status === 'loaded')) continue;
      const key = Array.from(icon.classList).map(c => c.slice(3)).find(k => drawings[k] || symbols[k]);
      if (!key) continue;
      icon.classList.add('substitute');
      if (icon.closest('[aria-label]')) icon.setAttribute('aria-hidden', 'true');
      if (drawings[key]) icon.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" width="1.15em" height="1.15em" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="'+drawings[key]+'"/></svg>');
      else {
        const glyph = document.createElement('span');
        glyph.setAttribute('aria-hidden', 'true');
        glyph.textContent = symbols[key];
        icon.prepend(glyph);
      }
    }
  });
})();

/* Use a small line drawing when the shared assistant asset is unavailable. */
document.addEventListener('error', event => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || !image.closest('.chatbot-fab-wrap') || image.dataset.fallback) return;
  image.dataset.fallback = 'true';
  image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#11524f"/><path d="M9 10h22v16H20l-6 5v-5H9ZM14 16h12m-12 5h7" fill="none" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/></svg>');
}, true);
(function legalCredentials(){
  const el = document.querySelector('[data-legal-credentials]');
  if (!el) return;
  const {awards, education, registration, council} = el.dataset;
  const parts = [awards, education];
  if (profileValue(registration)) parts.push('Registration No. ' + registration, council);
  const text = parts.map(profileValue).filter(Boolean).join(', ');
  if (!text && el.previousSibling?.nodeType === 3) el.previousSibling.textContent = '';
  el.textContent = text;
})();

(function legalContact(){
  const card = document.querySelector('.legal-contact-card[data-street]');
  if (!card) return;
  const {street, district, city, state, pincode} = card.dataset;
  const heading = card.querySelector('p:first-child');
  const clinic = profileValue(heading.textContent);
  if (!clinic) heading.remove();
  const postal = [clinic, street, profileValue(district) || city, state].map(profileValue).filter(Boolean).join(', ');
  const address = [postal, profileValue(pincode)].filter(Boolean).join(' - ');
  card.querySelector('[data-legal-address]').textContent = 'Address: ' + (address || 'NA');
  const phone = card.querySelector('[data-calling-code]');
  const email = card.querySelector('a[href^="mailto:"]');
  if (phone && (!/^[1-9]\d{0,2}$/.test(phone.dataset.callingCode) || !/^\d{5,14}$/.test(phone.dataset.local))) phone.replaceWith('NA');
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.textContent.trim())) email.replaceWith('NA');
})();

// Reference the visible launcher text even when the shared chat script updates its aria-label.
document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("chatbotFab");
  const label = button?.querySelector(".chatbot-fab-text");
  if (!label) return;
  label.id = "chatbot-launcher-label";
  button.setAttribute("aria-labelledby", label.id);
});
