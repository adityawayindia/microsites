  // Preserve the separate animated letters, including when restoring English.
  function wordmark(root) {
    const slots = [...root.querySelectorAll('.busters > span')];
    if (slots.length !== 7) return;
    const word = translated('BUSTERS');
    const parts = typeof Intl.Segmenter === 'function'
      ? Array.from(new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(word), item => item.segment)
      : Array.from(word);
    slots.forEach((slot,i) => {
      const value = i === slots.length-1 ? parts.slice(i).join('') : parts[i] || '';
      if (slot.textContent !== value) slot.textContent = value;
    });
  }
