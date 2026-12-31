  // Align the picker with the appointment link in headers using display:contents.
  if (header && anchor?.matches('.cta-btn')) {
    const align = () => {
      if (!trigger.isConnected) return;
      host.style.order = getComputedStyle(anchor).order;
    };
    window.addEventListener('resize',align,{passive:true});
    mobile.addEventListener('change',align);
    align();
  }
