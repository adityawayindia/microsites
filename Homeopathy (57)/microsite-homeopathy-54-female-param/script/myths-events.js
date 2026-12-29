(() => {
const track = (name, fields) => {
  if (typeof window.trackEvent === 'function') window.trackEvent(name, fields);
  else {
    window.gtag?.('event', name, fields);
    window.clarity?.('event', name);
  }
};
const mythPage = document.querySelector(".myths-page");
if (mythPage) {
  mythPage.addEventListener("digidr:navigate", ({ detail }) => {
    track("myth_busters_navigate", { myth_id: detail.id, myth_position: detail.index + 1 });
  });
  mythPage.addEventListener("digidr:reveal", ({ detail }) => {
    track("myth_busters_reveal", { myth_id: detail.id });
  });
  mythPage.addEventListener("digidr:vote", ({ detail }) => {
    track("myth_busters_vote", { myth_id: detail.id, vote_state: detail.voted ? "added" : "removed" });
  });
  mythPage.addEventListener("digidr:submission", ({ detail }) => {
    track("myth_busters_submission", { mode: detail.mode });
  });
}

const deck = document.querySelector('.myths-page [storage-key]');
let revealedId;
deck.addEventListener('digidr:reveal', event => { revealedId = event.detail.id; });
deck.addEventListener('click', event => {
  const link = event.composedPath().find(node => node instanceof HTMLAnchorElement);
  if (revealedId && link && /^https?:$/.test(link.protocol) && !link.hasAttribute('data-ga-event')) {
    track('myth_busters_source_click', { label: revealedId });
  }
});
})();
