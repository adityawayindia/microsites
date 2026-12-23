// Use only the public identifiers assigned to this practice. Empty values
// keep the local preview independent of live analytics and appointments.
window.practiceRegistration = Object.freeze({
  micrositeId: "",
  userid: "",
  googleanalyticsid: ""
});

(() => {
  const id = window.practiceRegistration.googleanalyticsid;
  if (!/^G-[A-Z0-9]+$/.test(id) || /^G-X+$/.test(id)) return;
  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
  document.head.appendChild(tag);
  gtag("js", new Date());
  gtag("config", id);
})();
