/* tawk.to live chat - bottom-centre floating launcher on every page.
   The widget loads from tawk.to; our own launcher opens it so it can sit bottom-centre. */
var Tawk_API = Tawk_API || {}, Tawk_LoadStart = new Date();
(function () {
  var launcher = document.getElementById('live-chat');
  var ready = false, wantOpen = false, fallbackTimer;

  // Open the chat window roughly centred above the launcher on wide screens (full width on phones).
  function centreOffset() { return Math.max(0, Math.round((window.innerWidth - 370) / 2)); }
  Tawk_API.customStyle = { visibility: {
    desktop: { position: 'bl', xOffset: centreOffset(), yOffset: 84 },
    mobile: { position: 'bl', xOffset: 0, yOffset: 0 }
  } };

  function openChat() {
    Tawk_API.showWidget();
    Tawk_API.maximize();
  }

  Tawk_API.onLoad = function () {
    ready = true;
    clearTimeout(fallbackTimer);
    Tawk_API.hideWidget();            // hide tawk's own corner bubble; our centred launcher replaces it
    if (launcher) launcher.removeAttribute('aria-busy');
    if (wantOpen) openChat();
  };
  Tawk_API.onChatMaximized = function () { if (launcher) launcher.classList.remove('unread'); };
  Tawk_API.onChatMinimized = function () { Tawk_API.hideWidget(); };
  Tawk_API.onChatMessageAgent = function () {
    if (launcher) launcher.classList.add('unread');
  };

  if (launcher) {
    launcher.addEventListener('click', function () {
      if (ready) return openChat();
      wantOpen = true;
      launcher.setAttribute('aria-busy', 'true');
      // If tawk.to cannot load (blocked network or ad-blocker), fall back to WhatsApp after a few seconds.
      clearTimeout(fallbackTimer);
      fallbackTimer = setTimeout(function () {
        if (!ready) { launcher.removeAttribute('aria-busy'); wantOpen = false; window.open('/whatsapp', '_blank', 'noopener'); }
      }, 8000);
    });
  }

  // Start of tawk.to loader
  var s1 = document.createElement('script'), s0 = document.getElementsByTagName('script')[0];
  s1.async = true;
  s1.src = 'https://embed.tawk.to/6b0f464643885a3cb8b9d35e/1k8pql1nt';
  s1.charset = 'UTF-8';
  s1.setAttribute('crossorigin', '*');
  s0.parentNode.insertBefore(s1, s0);
})();
