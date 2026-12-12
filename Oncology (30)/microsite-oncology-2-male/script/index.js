function profileValue(value) {
  const text = (value || '').trim();
  return /\{\{|\}\}|%7b%7b|^(?:n\s*\/?\s*a|none|null|undefined|not (?:provided|available|specified|supplied|listed|enabled)|(?:clinic address )?to be configured|clinic address available on registration|0+|[-–—.,\s]+)$/i.test(text) ? '' : text;
}

function showProfileModes(online, offline) {
  if (typeof online !== 'boolean' || typeof offline !== 'boolean') return;
  const count = document.querySelector('[data-profile-mode-count]');
  if (!count) return;
  const card = count.parentElement;
  const list = card.querySelector('[data-consultation-modes]');
  if (list) {
    list.querySelector('[data-consultation-mode="online"]').hidden = !online;
    list.querySelector('[data-consultation-mode="offline"]').hidden = !offline;
    list.hidden = !online && !offline;
    card.querySelector('[data-consultation-empty]').hidden = online || offline;
    count.hidden = true;
  } else {
    count.replaceChildren();
    for (const [enabled, label, glyph] of [[online, 'Online', 'fa-video'], [offline, 'Offline', 'fa-house-medical']]) {
      if (!enabled) continue;
      const row = document.createElement('span');
      row.className = 'profile-mode-row';
      const icon = document.createElement('i');
      icon.className = 'fa-solid ' + glyph;
      icon.setAttribute('aria-hidden', 'true');
      row.append(icon, document.createTextNode(label));
      if (count.childNodes.length) count.append(' ');
      count.append(row);
    }
    if (!count.childNodes.length) count.textContent = 'Not Enabled';
  }
}

(function renderProfileFields() {
  const qualification = document.querySelector('[data-profile-awards]');
  if (qualification) {
    qualification.textContent = [qualification.dataset.profileAwards, qualification.dataset.profileEducation]
      .map(profileValue).filter(Boolean).join(', ') || 'NA';
  }
  const registration = document.querySelector('[data-profile-mci]');
  if (registration) registration.textContent = profileValue(registration.textContent) || 'NA';
  const since = document.querySelector('[data-practising-since]');
  if (since) {
    const year = profileValue(since.textContent).match(/\b(?:19|20)\d{2}\b/);
    since.textContent = year ? year[0] : 'NA';
    if (!year) since.removeAttribute('data-counter');
  }
  const modes = document.querySelector('[data-profile-mode-count]');
  if (modes) {
    const count = profileValue(modes.textContent);
    if (count === '2') showProfileModes(true, true);
    else modes.textContent = count === '1' ? '1 mode' : 'Not Enabled';
  }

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
  if (phone && !/^[\dXx]{6,15}$/.test(profileValue(phone.dataset.localPhone).replace(/[\s().+-]/g, ''))) {
    phone.replaceWith('Phone number: NA');
    document.querySelectorAll('[data-contact-phone-cta]').forEach(link => link.remove());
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
      else if (img.hasAttribute('data-gallery-src')) img.src = src;
    }
    if (!gallery.querySelector('.gallery-item img')) {
      gallery.remove();
      document.getElementById('galleryLightbox')?.remove();
      document.querySelectorAll('a[href$="#gallery"]').forEach(link => link.remove());
    } else gallery.hidden = false;
  }
  for (const link of document.querySelectorAll('[data-profile-faqs], [data-profile-images]')) {
    const selector = link.hasAttribute('data-profile-faqs') ? 'faq' : 'gallery';
    const available = document.getElementById('contact-us')
      ? (selector === 'faq' ? !!faq?.querySelector('.faq-item') : !!gallery?.querySelector('.gallery-item img'))
      : (selector === 'faq' ? link.dataset.profileFaqs.split('\n').some(line => {
          const parts = line.split('|'); return parts.length >= 2 && profileValue(parts.shift()) && profileValue(parts.join('|'));
        }) : link.dataset.profileImages.split('\n').some(profileValue));
    if (!available) link.remove();
    else link.hidden = false;
  }
})();

// Always start fresh on load/refresh: reset scroll position and strip any
// URL hash left over from in-page nav so a reload never resumes mid-page.
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

if (window.location.hash) {
  history.replaceState(null, "", window.location.pathname + window.location.search);
}

window.scrollTo(0, 0);

// Intercept in-page anchor links so clicking them scrolls smoothly without
// writing a hash into the URL (which would otherwise persist across refresh).
document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;

  const hash = link.getAttribute("href");
  if (!hash || hash === "#") return;

  const targetEl = document.querySelector(hash);
  if (!targetEl) return;

  event.preventDefault();
  targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
});

async function compressImage(file) {
    const bitmap = await createImageBitmap(file);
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
}

// In-page anchor links: smooth-scroll without writing #section to the address bar,
// and close the mobile menu once a nav link is chosen.
document.addEventListener("click", (event) => {
    const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
    if (!link) return;
    const hash = link.getAttribute("href");
    if (!hash || hash.length < 2) return;
    let section = null;
    try { section = document.querySelector(hash); } catch (e) { return; }
    if (!section) return;

    event.preventDefault();
    if (menuToggle && mainNav && mainNav.classList.contains("open")) {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    }
    section.scrollIntoView({ behavior: "smooth", block: "start" });
});

// Animated Stat Counters (hero stat strip)
(function () {
    const counters = document.querySelectorAll("[data-count-to]");
    if (!counters.length) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const DURATION = 1400;

    function animateCounter(el) {
        const target = parseFloat(el.getAttribute("data-count-to"), 10) || 0;
        const suffix = el.getAttribute("data-suffix") || "";
        const useCommas = target >= 1000;

        function formatValue(value) {
            const rounded = Math.round(value);
            return (useCommas ? rounded.toLocaleString("en-US") : String(rounded)) + suffix;
        }

        if (prefersReducedMotion) {
            el.textContent = formatValue(target);
            return;
        }

        const startTime = performance.now();

        function tick(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / DURATION, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = formatValue(target * eased);
            if (progress < 1) {
                requestAnimationFrame(tick);
            } else {
                el.textContent = formatValue(target);
            }
        }

        requestAnimationFrame(tick);
    }

    if (!("IntersectionObserver" in window)) {
        counters.forEach(animateCounter);
    } else {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.4 });

        counters.forEach((el) => observer.observe(el));
    }
})();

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

  let currentIdx = -1;

  function openLightbox(index) {
    currentIdx = index;
    const img = galleryImages[currentIdx];
    if (img) {
      lightboxImage.src = img.src;
      lightboxImage.alt = img.alt || "Enlarged gallery image";
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.src = "";
    document.body.style.overflow = "";
    currentIdx = -1;
  }

  function showPrev() {
    if (currentIdx > 0) {
      openLightbox(currentIdx - 1);
    } else {
      openLightbox(galleryImages.length - 1);
    }
  }

  function showNext() {
    if (currentIdx < galleryImages.length - 1) {
      openLightbox(currentIdx + 1);
    } else {
      openLightbox(0);
    }
  }

  galleryImages.forEach((img, idx) => {
    img.style.cursor = "zoom-in";
    img.addEventListener("click", () => openLightbox(idx));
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

// Booking Modal (frontend demo ? no API)
(function () {
    const modal = document.getElementById("bookingModal");
    const dialog = modal?.querySelector(".booking-modal-dialog");
    const backdrop = document.getElementById("bookingModalBackdrop");
    const closeBtn = document.getElementById("bookingModalClose");
    const form = document.getElementById("bookingForm");

    // Consent checkbox logic
    const consentCheckbox = document.getElementById("consentCheckbox");
    const submitBtnEl = document.getElementById("submitBtn") || form?.querySelector(".booking-submit-btn");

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

    const clinicTab = document.getElementById("clinicVisitTab");
    const onlineTab = document.getElementById("onlineConsultTab");
    const openTriggers = document.querySelectorAll(".cta-btn");

    let compressedFile = null;
    let appointmentType = "offline";

    if (!modal || !dialog || !form) return;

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

    function setActiveTab(active) {
        if (!clinicTab || !onlineTab) return;
        const isClinic = active === "clinic";
        clinicTab.classList.toggle("is-active", isClinic);
        onlineTab.classList.toggle("is-active", !isClinic);
        clinicTab.setAttribute("aria-selected", String(isClinic));
        onlineTab.setAttribute("aria-selected", String(!isClinic));
        appointmentType = isClinic ? "offline" : "online";
    }

    clinicTab?.addEventListener("click", () => setActiveTab("clinic"));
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

    onlineTab?.addEventListener("click", () => setActiveTab("online"));

    function showError(name, message) {
        const errorEl = form.querySelector(`.booking-error[data-error-for="${name}"]`);
        if (errorEl) errorEl.textContent = message || "";
    }

    function clearErrors() {
        form.querySelectorAll(".booking-error").forEach((el) => {
            el.textContent = "";
        });
        ["fullName", "email", "phone", "preferredDate", "preferredTime", "reason", "report"].forEach((name) => {
            const f = form[name];
            if (f) {
                f.classList.remove("is-invalid");
                f.setAttribute("aria-invalid", "false");
            }
        });
    }

    function validateEmail(value) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    let iti = null;
    let phoneUtilsReady = false;

    function getPhoneErrorMessage(errorCode) {
        if (!window.intlTelInput) return "Please enter a valid phone number.";
        const { VALIDATION_ERROR } = window.intlTelInput;
        switch (errorCode) {
            case VALIDATION_ERROR.INVALID_COUNTRY_CODE: return "Invalid country code.";
            case VALIDATION_ERROR.TOO_SHORT: return "Phone number is too short.";
            case VALIDATION_ERROR.TOO_LONG: return "Phone number is too long.";
            default: return "Please enter a valid phone number.";
        }
    }

    function initPhonePlugin() {
        const phoneInputEl = form.phone;
        if (!phoneInputEl || !window.intlTelInput) return;

        iti = window.intlTelInput(phoneInputEl, {
            initialCountry: "in",
            countryOrder: ["in"],
            separateDialCode: true,
            loadUtils: () => import("https://cdn.jsdelivr.net/npm/intl-tel-input@29.2.2/dist/js/utils.js"),
        });

        iti.promise.then(() => { phoneUtilsReady = true; }).catch(() => {});

        phoneInputEl.addEventListener("countrychange", () => {
            if (phoneInputEl.value.trim()) {
                const errorEl = form.querySelector(`.booking-error[data-error-for="phone"]`);
                if (errorEl) errorEl.textContent = "";
            }
        });

        form.addEventListener("reset", () => {
            iti?.setNumber("");
            iti?.setSelectedCountry("in");
        });
    }

    initPhonePlugin();

    if (form.fullName) {
        form.fullName.addEventListener("input", () => {
            const el = form.fullName;
            const sanitized = el.value.replace(/[^A-Za-z\s.'-]/g, "");
            if (sanitized !== el.value) el.value = sanitized;
        });
    }

    function validateDateNotPast(value) {
        if (!value) return false;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return new Date(value) >= today;
    }

    const preferredDateInput = document.getElementById("preferredDate");
    const reportInput = document.getElementById("report");
    const filePreviewDiv = document.getElementById("filePreview");
    const bookingLoader = document.getElementById("bookingLoader");
    const submitBtn = document.getElementById("submitBtn");

    // Custom modern date picker (replaces native browser calendar)
    (function initDatePicker() {
        const trigger = document.getElementById("preferredDateText");
        const hiddenInput = document.getElementById("preferredDate");
        const field = document.getElementById("preferredDateField");
        const calendar = document.getElementById("preferredDateCalendar");
        if (!trigger || !hiddenInput || !field || !calendar) return;

        const titleEl = calendar.querySelector("[data-cal-title]");
        const gridEl = calendar.querySelector("[data-cal-grid]");
        const prevBtn = calendar.querySelector("[data-cal-prev]");
        const nextBtn = calendar.querySelector("[data-cal-next]");
        const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        let viewDate = new Date(today.getFullYear(), today.getMonth(), 1);
        let selectedDate = null;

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

                if (cellDate < today) {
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
        }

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

        prevBtn?.addEventListener("click", (event) => {
            event.stopPropagation();
            viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1);
            render();
        });

        nextBtn?.addEventListener("click", (event) => {
            event.stopPropagation();
            viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1);
            render();
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && !calendar.hidden) close();
        });

        form.addEventListener("reset", () => {
            selectedDate = null;
            trigger.value = "";
            hiddenInput.value = "";
            viewDate = new Date(today.getFullYear(), today.getMonth(), 1);
            close();
        });
    })();

    reportInput?.addEventListener("change", (e) => {
        const file = e.target.files[0];
        filePreviewDiv.innerHTML = "";
        compressedFile = null;
        if (!file) return;

        window.trackEvent?.("report_uploaded", {});

        const isImage = file.type.startsWith("image/");
        const isPdf = file.type === "application/pdf";

        if (isImage) {
            filePreviewDiv.innerHTML = `
                <div class="preview-container">
                    <div style="text-align: center; padding: 20px;">
                        <p style="margin: 0; color: #666;">Compressing image...</p>
                    </div>
                </div>
            `;

            (async function () {
                try {
                    compressedFile = await compressImage(file);
                    const previewReader = new FileReader();
                    previewReader.onload = (event) => {
                        filePreviewDiv.innerHTML = `
                        <div class="preview-container">
                            <img src="${event.target.result}" alt="Preview" class="preview-image" />
                            <div class="preview-info">
                                <p class="preview-name">${file.name}</p>
                                <p class="preview-size">${(compressedFile.size / 1024).toFixed(2)} KB</p>
                            </div>
                        </div>`;
                    };
                    previewReader.readAsDataURL(compressedFile);
                } catch (err) {
                    console.error("Compression error:", err);
                    filePreviewDiv.innerHTML = `
                    <div class="preview-container">
                        <div style="text-align: center; padding: 20px; color: #f44336;">
                            <p>Error compressing image. Please try another file.</p>
                        </div>
                    </div>`;
                }
            })();
        } else if (isPdf) {
            compressedFile = file;
            filePreviewDiv.innerHTML = `
                <div class="preview-container">
                    <div class="preview-pdf"><i class="fa-solid fa-file-pdf"></i></div>
                    <div class="preview-info">
                        <p class="preview-name">${file.name}</p>
                        <p class="preview-size">${(file.size / 1024).toFixed(2)} KB</p>
                    </div>
                </div>`;
        }
    });

    let isSubmitting = false;

    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (isSubmitting) return;

        clearErrors();

        const fullName = form.fullName.value.trim();
        const email = form.email.value.trim();
        const phone = form.phone.value.trim();
        const fullPhone = phone;
        const preferredDate = form.preferredDate.value;
        const preferredTime = form.preferredTime.value;
        const reason = form.reason.value.trim();
        const report = form.report.value.trim();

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
        if (iti) {
            try { await iti.promise; } catch (e) {}
        }

        if (!phone) {
            showError("phone", "Please enter your phone number.");
            isValid = false;
        } else if (iti && phoneUtilsReady) {
            if (!iti.isValidNumber()) {
                showError("phone", getPhoneErrorMessage(iti.getValidationError()));
                isValid = false;
            }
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

        if (!isValid) return;

        isSubmitting = true;
        submitBtn.disabled = true;
        submitBtn.style.display = "none";
        filePreviewDiv.style.display = "none";
        bookingLoader.setAttribute("aria-hidden", "false");

        await new Promise((resolve) => setTimeout(resolve, 900));

        const msg = appointmentType === "online"
            ? "Your online consultation has been booked successfully. (Demo mode)"
            : "Your clinic appointment has been booked successfully at Hope Cancer Care Centre. (Demo mode)";

        showPopup(msg, true);
        window.trackEvent?.("booking_submitted", { appointment_type: appointmentType });
        form.reset();
        filePreviewDiv.innerHTML = "";
        clearErrors();
        compressedFile = null;
        closeModal();

        isSubmitting = false;
        submitBtn.disabled = false;
        submitBtn.style.display = "block";
        filePreviewDiv.style.display = "block";
        bookingLoader.setAttribute("aria-hidden", "true");
    });

    function showPopup(message, success = true) {
        document.getElementById("customPopup")?.remove();

        const popup = document.createElement("div");
        popup.id = "customPopup";
        popup.innerHTML = `
    <div style="
        position:fixed; top:0; left:0; width:100%; height:100%;
        background:rgba(0,0,0,.5); display:flex; justify-content:center;
        align-items:center; z-index:999999;">
        <div style="
            background:#fff; width:380px; max-width:90%; border-radius:12px;
            padding:30px; text-align:center; box-shadow:0 10px 30px rgba(0,0,0,.3);
            font-family:Outfit,sans-serif;">
            <div style="font-size:65px; margin-bottom:15px; color:${success ? "#0f766e" : "#dc3545"};">
                <i class="fa-solid ${success ? "fa-circle-check" : "fa-circle-xmark"}"></i>
            </div>
            <h2 style="margin:0 0 15px; color:#142824;">${success ? "Success" : "Error"}</h2>
            <p style="margin:0 0 25px; color:#5a6f6a; line-height:1.5;">${message}</p>
            <button id="popupOkBtn" style="
                background:${success ? "#0f766e" : "#dc3545"}; color:#fff; border:none;
                padding:10px 35px; border-radius:999px; cursor:pointer; font-size:16px;">
                OK
            </button>
        </div>
    </div>`;

        document.body.appendChild(popup);
        document.getElementById("popupOkBtn").onclick = () => popup.remove();
    }
})();

/* ==========================================================================
   DigiDr Visitor Counter (frontend placeholder)
   No backend yet — count is tracked in this browser via localStorage and
   is NOT shared across visitors/devices. Starts at 0; each new browser
   session on this site adds 50. Swap getVisitorCount() for a real API
   call once the backend endpoint exists.
   ========================================================================== */
(function () {
  var STORAGE_KEY = "digidrVisitorCount";
  var SESSION_KEY = "digidrVisitorCounted";
  var STYLE_ID = "digidr-visitor-badge-style";

  function getVisitorCount() {
    var stored = parseInt(localStorage.getItem(STORAGE_KEY), 10);
    var count = isNaN(stored) ? 0 : stored;

    if (!sessionStorage.getItem(SESSION_KEY)) {
      count += 50;
      localStorage.setItem(STORAGE_KEY, String(count));
      sessionStorage.setItem(SESSION_KEY, "1");
    }

    return count;
  }

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = [
      ".footer-visitor-badge{display:inline-flex;align-items:center;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:16px;padding:10px 18px;border-radius:999px;background:rgba(255,255,255,0.16);border:1px solid rgba(255,255,255,0.32);box-shadow:0 2px 10px rgba(0,0,0,0.28);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);font-size:18px;line-height:1.4;max-width:100%;transition:background .25s ease,border-color .25s ease,transform .25s ease;}",
      ".footer-visitor-badge:hover{background:rgba(255,255,255,0.24);border-color:rgba(255,255,255,0.44);transform:translateY(-1px);}",
      ".footer-visitor-badge .footer-visitor-badge-icon{font-size:18px;color:#ffffff;}",
      ".footer-visitor-badge .footer-visitor-badge-label{white-space:nowrap;color:#f1f5f9;font-weight:500;}",
      ".footer-visitor-badge .footer-visitor-badge-count{font-weight:700;color:#ffffff;font-variant-numeric:tabular-nums;}",
      "@media (max-width:480px){.footer-visitor-badge{font-size:18px;padding:9px 14px;gap:6px;margin-top:12px;}}"
    ].join("");
    document.head.appendChild(style);
  }

  function findSocialContainer(footer) {
    return (
      footer.querySelector(".peds2-footer-social") ||
      footer.querySelector(".alt-footer-social") ||
      footer.querySelector(".footer-social") ||
      footer.querySelector('[class*="footer-social"]')
    );
  }

  function renderVisitorCounter() {
    var footer = document.querySelector("footer");
    if (!footer || footer.querySelector(".footer-visitor-badge")) return;

    var social = findSocialContainer(footer);
    if (!social || !social.parentNode) return;

    injectStyles();

    var count = getVisitorCount();

    var badge = document.createElement("div");
    badge.className = "footer-visitor-badge";
    badge.setAttribute("role", "status");
    badge.setAttribute(
      "aria-label",
      "No. of Visitor: " + count.toLocaleString("en-US")
    );

    var icon = document.createElement("i");
    icon.className = "fa-solid fa-users footer-visitor-badge-icon";
    icon.setAttribute("aria-hidden", "true");

    var label = document.createElement("span");
    label.className = "footer-visitor-badge-label";
    label.textContent = "No. of Visitor:";

    var countEl = document.createElement("span");
    countEl.className = "footer-visitor-badge-count";
    countEl.textContent = count.toLocaleString("en-US");

    badge.appendChild(icon);
    badge.appendChild(label);
    badge.appendChild(countEl);

    social.insertAdjacentElement("afterend", badge);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderVisitorCounter);
  } else {
    renderVisitorCounter();
  }
})();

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

/* Hero: show only the year in "Practising since" */
(function () {
  document.querySelectorAll("[data-practising-since]").forEach(function (el) {
    var m = el.textContent.match(/(?:19|20)d{2}/);
    if (m) el.textContent = m[0];
  });
})();
