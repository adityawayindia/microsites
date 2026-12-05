(() => {
  const plan = document.querySelector('.hero-plan');
  const name = plan?.querySelector('.hero-mast h1');
  if (!name) return;

  function splitsWord() {
    const nodes = document.createTreeWalker(name, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    while (nodes.nextNode()) {
      const node = nodes.currentNode;
      for (const word of node.textContent.matchAll(/\S+/g)) {
        range.setStart(node, word.index);
        range.setEnd(node, word.index + word[0].length);
        const lines = Array.from(range.getClientRects(), rect => Math.round(rect.top));
        if (new Set(lines).size > 1) return true;
      }
    }
    return false;
  }

  let frame;
  function resize() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      plan.classList.remove('name-room');
      if (splitsWord()) plan.classList.add('name-room');
    });
  }
  resize();
  document.fonts?.ready.then(resize);
  window.addEventListener('resize', resize, { passive: true });
  new MutationObserver(resize).observe(name, { childList: true, characterData: true, subtree: true });
})();