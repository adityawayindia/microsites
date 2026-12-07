// GA4 analytics - all event tracking for this microsite lives in this file.
//
// 1) Declarative tracking: add data-ga-event="event_name" to any element and
//    clicks on it (or any nested icon/span inside it) are sent automatically.
//    Optional data-ga-label overrides the auto-derived label (element text).
//
// 2) Programmatic tracking: call window.trackEvent(name, params) from other
//    scripts (e.g. script/index.js) for events tied to form/app state that
//    can't be expressed as a plain click listener (consent toggles, file
//    uploads, form submissions).
window.trackEvent = function trackEvent(eventName, params) {
  if (typeof gtag === "function") {
    gtag("event", eventName, {
      page_path: window.location.pathname,
      ...params,
    });
  }
  if (typeof clarity === "function") {
    clarity("event", eventName);
  }
};

document.addEventListener("click", (event) => {
  const el = event.composedPath().find(node => node instanceof Element && node.hasAttribute("data-ga-event"));
  if (!el) return;

  window.trackEvent(el.getAttribute("data-ga-event"), {
    label:
      el.getAttribute("data-ga-label") ||
      el.getAttribute("aria-label") ||
      el.textContent.trim().slice(0, 60),
  });
});

// The parameterized FAQ and video list are finalized before DOMContentLoaded.
document.addEventListener("DOMContentLoaded", () => {
  const targets = document.querySelectorAll("[data-ga-view]");
  if (!targets.length || !("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.intersectionRatio < 0.5) continue;
      observer.unobserve(entry.target);
      window.trackEvent(entry.target.dataset.gaView);
    }
  }, { threshold: 0.5 });
  targets.forEach(target => observer.observe(target));
}, { once: true });

const mythPage = document.querySelector(".myths-page");
if (mythPage) {
  mythPage.addEventListener("digidr:navigate", ({ detail }) => {
    window.trackEvent("myth_busters_navigate", { myth_id: detail.id, myth_position: detail.index + 1 });
  });
  mythPage.addEventListener("digidr:reveal", ({ detail }) => {
    window.trackEvent("myth_busters_reveal", { myth_id: detail.id });
  });
  mythPage.addEventListener("digidr:vote", ({ detail }) => {
    window.trackEvent("myth_busters_vote", { myth_id: detail.id, vote_state: detail.voted ? "added" : "removed" });
  });
  mythPage.addEventListener("digidr:submission", ({ detail }) => {
    window.trackEvent("myth_busters_submission", { mode: detail.mode });
  });
}
