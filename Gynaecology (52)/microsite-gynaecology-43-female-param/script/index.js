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
    else if (count === '1') modes.textContent = '1 mode';
    else showProfileModes(false, false);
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

(function initGallery() {
  function hasImageSource(value) {
    const src = (value || '').trim();
    return src !== '' && !/\{\{|%7b%7b|^(?:null|undefined|n\/?a|-)$/i.test(src);
  }

  const gallery = document.getElementById('gallery');
  if (gallery) {
    for (const img of gallery.querySelectorAll('[data-gallery-src]')) {
      const src = img.dataset.gallerySrc;
      if (hasImageSource(src)) {
        img.src = src.trim();
        img.removeAttribute('data-gallery-src');
      } else {
        img.closest('.gallery-item').remove();
      }
    }
  }

  const hasImages = Boolean(gallery?.querySelector('.gallery-item img[src]'));
  for (const link of document.querySelectorAll('a[href$="#gallery"]')) {
    // Legal pages link back to the gallery and receive the same images list.
    const available = gallery ? hasImages : (link.dataset.galleryImages || '').split('\n').some(hasImageSource);
    if (available) {
      link.hidden = false;
      link.removeAttribute('data-gallery-images');
    } else {
      link.remove();
    }
  }

  if (gallery && !hasImages) {
    gallery.remove();
    document.getElementById('galleryLightbox')?.remove();
  } else if (gallery) {
    gallery.hidden = false;
  }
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
    if (!profileValue(form.dataset.userid)) return;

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
    if (!profileValue(form.dataset.userid)) {
        form.addEventListener("submit", event => event.preventDefault());
        document.querySelectorAll(".cta-btn").forEach(btn => { btn.style.display = "none"; });
        return;
    }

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
      if (!consentModal?.classList.contains("is-open") || !consentDialog || !consentAgree?.disabled) return;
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
    onlineTab?.addEventListener("focus", () => toggleInfoTip(true));
    onlineTab?.addEventListener("blur", () => toggleInfoTip(false));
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
                font-size:calc(65px * var(--type-scale));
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
                    font-size:calc(15px * var(--type-scale));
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


// Always start fresh on load/refresh: reset scroll position and strip any
// URL hash left over from in-page nav so a reload never resumes mid-page.
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

const incomingSectionHash = window.location.hash;
if (window.location.hash) {
  history.replaceState(null, "", window.location.pathname + window.location.search);
}

window.scrollTo(0, 0);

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

// Resolve hero values before starting the numeric counters.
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

// GA4 booking_submitted (AGENTS.md §40). The booking code calls this after a successful
// booking with "online" or "offline"; without it the event is never sent.
window.__trackBookingSuccess = function (type) {
  window.trackEvent?.("booking_submitted", { appointment_type: type });
};

(function renderClinicAddress() {
  const card = document.querySelector('[data-clinic-card]:not(:has([data-profile-clinic]))');
  if (!card) return;

  function clean(value) {
    const text = (value || '').trim();
    if (/\{\{|\}\}|^(?:n\/?a|none|null|undefined|not (?:available|provided|specified)|(?:clinic address )?to be configured|clinic address available on registration|0+|[-–—]+)$/i.test(text)) return '';
    return text;
  }

  const details = card.querySelector('p');
  const name = details.querySelector('strong');
  const street = clean(details.querySelector('[data-clinic-street]').textContent);
  const district = clean(details.querySelector('[data-clinic-district]').textContent) || clean(details.dataset.city);
  const state = clean(details.querySelector('[data-clinic-state]').textContent);
  const pin = clean(details.querySelector('[data-clinic-pin]').textContent);
  const locality = [district, state].filter(Boolean).join(', ');
  const region = [locality, pin].filter(Boolean).join(' – ');
  const lines = [clean(name.textContent) && name, street, region].filter(Boolean);

  if (!lines.length) {
    details.textContent = 'NA';
    return;
  }
  details.replaceChildren();
  lines.forEach((line, index) => {
    if (index) details.append(document.createElement('br'));
    details.append(line);
  });
})();

(function renderHeroCredentials() {
  function fieldValue(element) {
    const value = element.textContent.trim();
    return /\{\{|\}\}|^(?:n\s*\/?\s*a|none|null|undefined|not (?:available|provided|specified)|0+|[-\u2013\u2014]+)$/i.test(value) ? '' : value;
  }

  const education = document.querySelector('[data-hero-education]');
  if (education) {
    const parts = Array.from(education.children, fieldValue).filter(Boolean);
    if (parts.length) education.textContent = parts.join(', ');
    else education.closest('p').remove();
  }

  const registration = document.querySelector('[data-hero-registration]');
  if (registration && !fieldValue(registration)) registration.closest('p').remove();
})();

/* Hide the fellowship line when empty. */
(function () {
  var fel = document.querySelector('[data-hero-fellowship]');
  if (fel && (!fel.textContent.replace(/Fellowship:/i, "").trim() || fel.textContent.indexOf("{{") !== -1)) { fel.hidden = true; fel.style.display = "none"; }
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

// Facebook Posts Carousel — live embeds from the DigiDr social feed API.
// Cards hold Facebook SDK embeds, which must never be cloned (a cloned embed
// renders blank) nor re-parented (that reloads the iframe). So the DOM is built
// once and left alone: paging only changes the container's scrollLeft, which
// the browser handles natively without touching any card.
(function () {
    // The backend supplies the profile slug through the body dataset.
    const RAW_SLUG = (document.body.dataset.slug || "").trim();
    const DOCTOR_SLUG = RAW_SLUG.includes("{{") ? "" : RAW_SLUG;
    const API_BASE = "https://digidrapi.digidr.app";
    const FB_GRAPH_VERSION = "v23.0"; // Deprecated versions render blank, not errors — bump periodically.
    const MAX_CARDS = 5;
    const MAX_POST_AGE_DAYS = 183; // ~6 months
    const POSTS_PER_ACCOUNT = 50; // The filters below drop most posts, so ask for a deeper page.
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

    // Only posts whose text carries the #DigiDr hashtag (any casing) are shown.
    const DIGIDR_TAG = /#digidr(?!\w)/i;
    function hasDigiDrTag(message) {
        return typeof message === "string" && DIGIDR_TAG.test(message);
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
                    if (isVideoPermalink(post.permalink)) return;
                    if (!isRecent(post.createdAt)) return;
                    if (!hasDigiDrTag(post.message)) return;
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
            // Nothing to page through when every card already fits.
            const fits = carousel.scrollWidth <= carousel.clientWidth + 1;
            prevBtn.hidden = fits;
            nextBtn.hidden = fits;
            const maxScroll = carousel.scrollWidth - carousel.clientWidth - 1;
            prevBtn.disabled = carousel.scrollLeft <= 0;
            nextBtn.disabled = carousel.scrollLeft >= maxScroll;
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

﻿/* Presentation/accessibility integration. The shared booking API and payload stay unchanged. */
(function () {
  document.addEventListener('click',event=>{
    const link=event.target.closest?.('a[href]');if(!link)return;
    const url=new URL(link.href,location.href);if(!url.hash||url.origin!==location.origin)return;
    const normalize=p=>p.replace(/index\.html$/,'').replace(/\/$/,'');
    if(normalize(url.pathname)!==normalize(location.pathname))return;
    const target=document.getElementById(decodeURIComponent(url.hash.slice(1)));if(!target)return;
    event.preventDefault();
    target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
    document.getElementById('mainNav')?.classList.remove('open');document.getElementById('menuToggle')?.setAttribute('aria-expanded','false');
    history.replaceState(null,'',location.pathname+location.search);
  },true);
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'){document.getElementById('mainNav')?.classList.remove('open');document.getElementById('menuToggle')?.setAttribute('aria-expanded','false');const popup=document.getElementById('customPopup');if(popup)document.getElementById('popupOkBtn')?.click();}
    if((event.key==='Enter'||event.key===' ')&&event.target.matches('.gallery-item img')){event.preventDefault();event.target.click();}
    if(event.key!=='Tab')return;
    const dialog=document.getElementById('customPopup')||document.querySelector('#consentModal.is-open')||document.querySelector('#bookingModal.is-open')||document.querySelector('.gallery-lightbox.is-open');
    if(!dialog)return;
    const els=[...dialog.querySelectorAll('button,a[href],input:not([type="hidden"]),select,textarea,[tabindex="0"]')].filter(el=>!el.disabled&&el.getClientRects().length);
    if(!els.length)return;const first=els[0],last=els.at(-1);
    if(event.shiftKey&&(document.activeElement===first||!dialog.contains(document.activeElement))){event.preventDefault();last.focus();}
    else if(!event.shiftKey&&(document.activeElement===last||!dialog.contains(document.activeElement))){event.preventDefault();first.focus();}
  });
  let lastDialog=null,lastFocused=null;
  new MutationObserver(()=>{
    const dialog=document.getElementById('customPopup')||document.querySelector('#consentModal.is-open')||document.querySelector('#bookingModal.is-open')||document.querySelector('.gallery-lightbox.is-open');
    if(dialog===lastDialog)return;
    if(dialog){if(!lastDialog && !dialog.contains(document.activeElement))lastFocused=document.activeElement;if(dialog.id==='customPopup'){dialog.setAttribute('role','dialog');dialog.setAttribute('aria-modal','true');dialog.setAttribute('aria-label','Appointment confirmation');}const target=lastDialog?.id==='consentModal'&&dialog.id==='bookingModal'?document.getElementById('consentCheckbox'):dialog.querySelector('button,input:not([type="hidden"])');queueMicrotask(()=>target?.focus());}
    else if(lastFocused?.isConnected)lastFocused.focus();lastDialog=dialog;
  }).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
  const form=document.getElementById('bookingForm');if(!form)return;
  const fullName=form.elements.fullName,phone=form.elements.phone,report=form.elements.report,preview=document.getElementById('filePreview');
  const error=(key,message)=>{const el=form.querySelector('[data-error-for="'+key+'"]');if(el){el.textContent=message;el.setAttribute('role','alert');}};
  fullName.addEventListener('input',()=>{fullName.value=fullName.value.replace(/[^\p{L}\p{M}\s'’-]/gu,'');});
  document.querySelector('.booking-upload-btn')?.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();report.click();}});
  report.addEventListener('change',event=>{const file=report.files[0];error('report','');if(!file)return;const valid=['application/pdf','image/jpeg','image/png'].includes(file.type);if(!valid||file.size>5*1024*1024){event.stopImmediatePropagation();report.value='';queueMicrotask(()=>{report.dispatchEvent(new Event('change',{bubbles:true}));error('report',!valid?'Choose a PDF, JPG or PNG file.':'Please choose a file no larger than 5 MB.');});}},true);
  new MutationObserver(()=>{if(!report.files.length||!preview.querySelector('.preview-info')||preview.querySelector('.file-remove'))return;const remove=document.createElement('button');remove.type='button';remove.className='file-remove';remove.textContent='Remove report';remove.addEventListener('click',()=>{report.value='';report.dispatchEvent(new Event('change',{bubbles:true}));});preview.append(remove);}).observe(preview,{childList:true,subtree:true});
  const tab=document.getElementById('onlineConsultTab'),tip=document.getElementById('onlineConsultTip');tab?.addEventListener('focus',()=>{if(tab.matches(':focus-visible'))tip.hidden=false;});tab?.addEventListener('blur',()=>tip.hidden=true);
  form.addEventListener('submit',event=>{
    const fail=[];const name=fullName.value.trim();
    if(!name||!/^[\p{L}\p{M}\s'’-]+$/u.test(name))fail.push(['fullName','Please enter your full name using letters.']);
    if(!form.elements.email.value||!form.elements.email.validity.valid)fail.push(['email','Please enter a valid email address.']);
    if(typeof phoneUtilsReady==='undefined'||!phoneUtilsReady||!iti)fail.push(['phone','Phone validation is loading. Please try again in a moment.']);else if(!iti.isValidNumber())fail.push(['phone','Please enter a valid mobile number.']);
    const date=form.elements.preferredDate.value,today=new Date();today.setHours(0,0,0,0);if(!date||new Date(date+'T00:00:00')<today)fail.push(['preferredDate','Please select an available date.']);
    if(!form.elements.preferredTime.value)fail.push(['preferredTime','Please select a time slot.']);
    if(form.elements.reason.value.trim().length<10)fail.push(['reason','Please describe your reason for visiting in at least 10 characters.']);
    if(!form.elements.consentCheckbox.checked)fail.push(['consentCheckbox','Please read and agree to the consent notice.']);
    if(preview.textContent.includes('Compressing image'))fail.push(['report','Please wait for your report to finish preparing.']);
    if(fail.length){event.preventDefault();event.stopImmediatePropagation();form.querySelectorAll('.booking-error').forEach(el=>el.textContent='');fail.forEach(([key,message])=>error(key,message));const field=form.querySelector('[name="'+fail[0][0]+'"]');if(field?.type!=='hidden')field?.focus();}
  },true);
})();

// Resolve cross-page section links after removing the fragment from the address bar.
if(incomingSectionHash && performance.getEntriesByType('navigation')[0]?.type !== 'reload'){
 window.addEventListener('load',()=>{const target=document.getElementById(decodeURIComponent(incomingSectionHash.slice(1)));requestAnimationFrame(()=>target?.scrollIntoView({behavior:'instant',block:'start'}));},{once:true});
}

(function () {
  function checkTruncation(wrap) {
    var btn = wrap.querySelector(".read-more-btn");
    var content = wrap.querySelector(".read-more-content");
    if (!btn || !content) return;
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
  });
  template.replaceWith(template.content);
})();

(function initResearchPapers() {
  const section = document.getElementById('research-papers');
  const shortcuts = document.querySelectorAll('[data-paper-titles]');
  const hasText = value => value.replace(/\{\{[^{}]*\}\}/g, '').trim().length > 0;

  if (section) {
    for (const item of section.querySelectorAll('.research-item')) {
      if (!hasText(item.querySelector('h3').textContent)) {
        item.remove();
        continue;
      }
      for (const value of item.querySelectorAll('[data-paper-value]')) {
        if (!hasText(value.textContent)) value.parentElement.remove();
      }
      const link = item.querySelector('.research-link');
      if (link) {
        const raw = link.getAttribute('href') || '';
        try {
          const url = new URL(raw);
          if (!['https:', 'http:'].includes(url.protocol) || /[{}]/.test(raw)) link.remove();
        } catch {
          link.remove();
        }
      }
      for (const row of item.querySelectorAll('.research-meta, .research-card-bottom')) {
        if (!row.childElementCount) row.remove();
      }
    }
    if (!section.querySelector('.research-item')) {
      section.remove();
      shortcuts.forEach(link => link.remove());
      return;
    }
    section.hidden = false;
  }
  for (const link of shortcuts) {
    if (hasText(link.dataset.paperTitles)) link.hidden = false;
    else link.remove();
  }
})();

(function initHeartVideos() {
  const section = document.getElementById('heart-videos');
  if (!section) return;
  const list = section.querySelector('.video-list');
  const channelHosts = ['youtube.com', 'www.youtube.com', 'm.youtube.com'];
  const embedHosts = [...channelHosts, 'www.youtube-nocookie.com', 'youtube-nocookie.com'];
  const idPattern = /^[\w-]{11}$/;

  function publicUrl(value) {
    if (!value || /[{}]|%7[bd]/i.test(value)) return null;
    try {
      const url = new URL(value);
      return url.protocol === 'https:' && !url.username && !url.password ? url : null;
    } catch { return null; }
  }
  function youtubeId(url) {
    if (!url || url.port) return '';
    const path = url.pathname.replace(/\/$/, '');
    let id;
    if (url.hostname === 'youtu.be' || url.hostname === 'www.youtu.be') id = path.slice(1);
    else if (embedHosts.includes(url.hostname)) {
      if (path === '/watch') id = url.searchParams.get('v');
      else if (path === '/playlist') id = 'videoseries';
      else id = path.match(/^\/(?:embed|shorts|live)\/([\w-]{11})$/)?.[1];
    }
    if (!idPattern.test(id || '') || (id === 'videoseries' && !url.searchParams.get('list'))) return '';
    return id;
  }

  const channel = section.querySelector('.video-channel-link');
  if (channel) {
    const url = publicUrl(channel.getAttribute('href'));
    if (!url || url.port || !channelHosts.includes(url.hostname)) channel.remove();
  }

  let validCount = 0;
  for (const widget of list.querySelectorAll('.video-widget')) {
    const frame = widget.querySelector('.video-embed').content.querySelector('iframe');
    const poster = widget.querySelector('.video-poster');
    const watch = publicUrl(poster.getAttribute('href'));
    const embed = publicUrl(frame.getAttribute('src'));
    const embedId = embed?.pathname.startsWith('/embed/') && embedHosts.includes(embed.hostname) ? youtubeId(embed) : '';
    const watchId = youtubeId(watch);
    const suppliedId = (widget.dataset.videoId || '').trim();
    const id = idPattern.test(suppliedId) && suppliedId !== 'videoseries' ? suppliedId : embedId || watchId;
    if (!id || validCount === 6) { widget.remove(); continue; }
    validCount++;
    widget.dataset.videoId = id;

    // Keep matching publisher URLs verbatim, including their player options.
    const playlist = (id === embedId && embed.searchParams.get('list')) || (id === watchId && watch.searchParams.get('list'));
    if (watchId !== id) {
      const destination = new URL(id === 'videoseries' ? 'https://www.youtube.com/playlist' : 'https://www.youtube.com/watch');
      if (id !== 'videoseries') destination.searchParams.set('v', id);
      if (playlist) destination.searchParams.set('list', playlist);
      poster.href = destination.href;
    }
    if (embedId !== id) {
      const player = new URL('https://www.youtube-nocookie.com/embed/' + id);
      player.searchParams.set('autoplay', '1');
      player.searchParams.set('playsinline', '1');
      if (playlist) player.searchParams.set('list', playlist);
      if (watchId === id) {
        const start = watch.searchParams.get('start') || watch.searchParams.get('t');
        if (/^\d+s?$/.test(start || '')) player.searchParams.set('start', start.replace(/s$/, ''));
      }
      frame.src = player.href;
    }

    const title = frame.title.trim();
    frame.title = title && !title.includes('{{') ? title : 'YouTube video';
    widget.querySelector('h3').textContent = frame.title;
    for (const field of widget.querySelectorAll('.video-date, .video-description')) {
      if (!field.textContent.trim() || field.textContent.includes('{{')) field.remove();
    }
    const action = poster.dataset.playLabel?.trim();
    const label = action && !action.includes('{{') ? action : 'Play video';
    poster.setAttribute('aria-label', label + ' — ' + frame.title);
    poster.dataset.gaLabel = frame.title;

    const thumbnail = poster.querySelector('.video-thumbnail');
    const supplied = publicUrl(thumbnail.dataset.src || thumbnail.getAttribute('src'));
    const fallback = id === 'videoseries' ? '' : 'https://i.ytimg.com/vi/' + id + '/mqdefault.jpg';
    thumbnail.removeAttribute('data-src');
    thumbnail.addEventListener('error', () => {
      if (fallback && thumbnail.src !== fallback) thumbnail.src = fallback;
      else thumbnail.remove();
    });
    if (supplied || fallback) thumbnail.src = supplied?.href || fallback;
    else thumbnail.remove();
  }
  if (!list.childElementCount) { section.remove(); return; }
  let activeVideo;
  const extraVideos = Array.from(list.children).slice(3);
  if (extraVideos.length) {
    const toggle = section.querySelector('.video-toggle');
    for (const card of extraVideos) card.hidden = true;
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      const expand = toggle.getAttribute('aria-expanded') === 'false';
      for (const card of extraVideos) card.hidden = !expand;
      toggle.setAttribute('aria-expanded', String(expand));
      toggle.textContent = expand ? 'View less' : 'View more';
      if (expand) {
        extraVideos[0].querySelector('.video-poster').focus();
      } else if (activeVideo?.frame.closest('[hidden]')) {
        activeVideo.frame.replaceWith(activeVideo.poster);
        activeVideo = null;
      }
    });
  }
  section.hidden = false;

  // File previews use the thumbnail's watch link because YouTube embeds require an HTTP referrer.
  if (!['http:', 'https:'].includes(location.protocol)) return;
  list.addEventListener('click', event => {
    const poster = event.target.closest('.video-poster');
    if (!poster || event.defaultPrevented || event.button !== 0 ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const template = poster.parentElement.querySelector('.video-embed');
    const frame = template.content.firstElementChild.cloneNode(true);
    event.preventDefault();
    if (activeVideo) activeVideo.frame.replaceWith(activeVideo.poster);
    poster.replaceWith(frame);
    frame.focus({ preventScroll: true });
    activeVideo = { frame, poster };
  });
})();

(function(){document.querySelectorAll('[data-doctor-faq-link]').forEach(a=>{const home=document.querySelector('main #home');const pairs=(a.dataset.faqPairs||'').split('\n').some(v=>{const p=v.split('|');return p.length===2&&p.every(x=>x.trim())});if(home?!document.getElementById('faq'):!pairs)a.remove();else a.removeAttribute('data-faq-pairs');});})();
/* Keep full navigation while the actual header content fits its available width. */
(() => {
  const bar = document.querySelector('.navbar');
  const nav = bar?.querySelector('#mainNav');
  const brand = bar?.querySelector('.brand');
  const toggle = bar?.querySelector('#menuToggle');
  const booking = bar?.querySelector('#openBookingBtn');
  if (!bar || !nav || !brand || !toggle) return;
  let frame = 0;
  const intrinsicWidth = element => {
    const original = element.getAttribute('style');
    element.style.cssText += ';position:absolute!important;visibility:hidden!important;display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;width:max-content!important;max-width:none!important;min-width:0!important;left:0!important;right:auto!important;top:0!important;margin:0!important;padding-block:0!important;overflow:visible!important;';
    if (element === nav) element.style.setProperty('padding', '0', 'important');
    const width = element.getBoundingClientRect().width;
    if (original === null) element.removeAttribute('style');
    else element.setAttribute('style', original);
    return width;
  };
  function update() {
    frame = 0;
    const style = getComputedStyle(bar);
    const available = bar.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const gap = parseFloat(style.columnGap) || 18;
    const hasBooking = booking && !booking.hidden && getComputedStyle(booking).display !== 'none';
    const required = intrinsicWidth(brand) + intrinsicWidth(nav) + (hasBooking ? intrinsicWidth(booking) : 0) + gap * 2 + 22;
    const wide = innerWidth > 480 && available >= required;
    bar.classList.add('nav-fit-ready');
    bar.classList.toggle('nav-fit-wide', wide);
    bar.classList.toggle('nav-fit-compact', !wide);
    if (wide) {
      const menuHadFocus = document.activeElement === toggle;
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      if (menuHadFocus) nav.querySelector('a')?.focus();
    }
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(update); }
  let lastWidth = -1;
  const resize = new ResizeObserver(entries => { const width = entries[0].contentRect.width; if (Math.abs(width - lastWidth) > .5) { lastWidth = width; schedule(); } });
  resize.observe(bar);
  const changes = new MutationObserver(schedule);
  changes.observe(nav, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['hidden'] });
  changes.observe(brand, { childList: true, subtree: true, characterData: true });
  if (booking) changes.observe(booking, { attributes: true, attributeFilter: ['hidden'], childList: true, subtree: true, characterData: true });
  window.addEventListener('resize', schedule, { passive: true });
  document.fonts?.ready.then(schedule);
  document.fonts?.addEventListener('loadingdone', schedule);
  update();
})();


// Project the two decorative layers in opposite directions. No work on touch devices.
(() => {
  const stage = document.querySelector('.portrait-stage');
  if (!stage) return;
  const enabled = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
  function reset() {
    stage.style.removeProperty('--tilt');
    stage.style.removeProperty('--lift');
  }
  stage.addEventListener('pointermove', event => {
    if (!enabled.matches) return;
    const box = stage.getBoundingClientRect();
    stage.style.setProperty('--tilt', (event.clientX - box.left - box.width / 2) / box.width * 9 + 'deg');
    stage.style.setProperty('--lift', (event.clientY - box.top - box.height / 2) / box.height * 20 + 'px');
  });
  stage.addEventListener('pointerleave', reset);
  enabled.addEventListener('change', reset);
})();


// Visitor counter on every page.

  (function () {
    const micrositeId = document.body.dataset.micrositeid;
    const el = document.getElementById("visitorCount");
    if (!micrositeId || !el) return;

    fetch(`https://digidrapi.digidr.app/api/Microsite/${micrositeId}/visit`, {
      method: "POST"
    })
      .then(res => res.ok ? res.json() : Promise.reject(res.status))
      .then(data => {
        el.textContent = data.visitorCount.toLocaleString();
      })
      .catch(err => console.error("Visitor count error:", err));
  })();
