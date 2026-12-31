      // Keep long translations within a phone viewport without changing the English logo.
      let frame;
      const originalSizes = new WeakMap();
      function fitWordmark() {
        const logo = root.querySelector('.wordmark');
        if (!logo) return;
        if (!originalSizes.has(logo)) originalSizes.set(logo, logo.style.fontSize);
        logo.style.fontSize = originalSizes.get(logo);
        if (document.documentElement.lang === 'en' || innerWidth > 640) return;
        for (let i=0; i<3; ++i) {
          const box = logo.getBoundingClientRect();
          const available = innerWidth - box.left - 14;
          if (available <= 0 || box.width <= available) break;
          const size = parseFloat(getComputedStyle(logo).fontSize);
          logo.style.fontSize = Math.max(16, Math.floor(size * available / box.width)) + 'px';
        }
      }
      function scheduleFit() {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(fitWordmark);
      }
      document.addEventListener('site-language-change', scheduleFit);
      window.addEventListener('resize', scheduleFit, {passive:true});
      document.fonts?.ready.then(scheduleFit);
      document.fonts?.addEventListener('loadingdone', scheduleFit);
      let previousWidth;
      new ResizeObserver(([entry]) => {
        if (previousWidth === entry.contentRect.width) return;
        previousWidth = entry.contentRect.width;
        scheduleFit();
      }).observe(host);
