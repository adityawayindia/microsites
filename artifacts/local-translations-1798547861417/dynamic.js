
// Only the site's fixed welcome text may be translated inside chat history.
document.addEventListener('DOMContentLoaded', () => {
  if (!document.getElementById('digidr-i18n-config')) return;
  const welcome = "Hi there! 👋 I'm your Assistant. How can I help you today?";
  const messages = document.getElementById('chatbotMessages');
  if (messages) {
    const observer = new MutationObserver(bindGreeting);
    function bindGreeting() {
      const bubble = messages.querySelector('.chatbot-msg.bot .chatbot-msg-bubble');
      if (!bubble) return;
      observer.disconnect();
      if (bubble.textContent === welcome) window.micrositeLanguage?.setMessage?.(bubble, 'chatbot', welcome);
    }
    observer.observe(messages, {childList:true});
    bindGreeting();
  }

  // Keep the booking date value and the numeric year unchanged.
  const title = document.querySelector('[data-cal-title]');
  if (!title) return;
  let source, rendered;
  function translateMonth() {
    if (title.textContent !== rendered) source = title.textContent;
    rendered = source.replace(/^([A-Za-z]+)(\s+\d{4})$/, (_,month,year) =>
      (window.micrositeLanguage?.message?.('calendar',month) || month) + year);
    if (title.textContent !== rendered) title.textContent = rendered;
  }
  new MutationObserver(translateMonth).observe(title,{childList:true,characterData:true,subtree:true});
  document.addEventListener('site-language-change',translateMonth);
  translateMonth();
}, {once:true});

