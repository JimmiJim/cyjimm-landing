(function () {
  'use strict';

  document.querySelectorAll('[data-global-nav]').forEach(function (header) {
    const button = header.querySelector('[data-global-nav-toggle]');
    const nav = header.querySelector('[data-global-nav-links]');
    if (!button || !nav) return;

    const isEnglish = /^en(?:-|$)/i.test(document.documentElement.lang);
    const gamesPath = isEnglish ? '/en/games/' : '/games/';
    const guides = nav.querySelector('a[href="' + (isEnglish ? '/en/guides/' : '/guides/') + '"]:not([lang])');
    if (guides && !nav.querySelector('a[href="' + gamesPath + '"]:not([lang])')) {
      const gamesLink = document.createElement('a');
      gamesLink.href = gamesPath;
      gamesLink.textContent = isEnglish ? 'Games' : 'משחקונים';
      guides.after(gamesLink);
    }

    function closeNavigation(returnFocus) {
      nav.classList.remove('is-open');
      button.setAttribute('aria-expanded', 'false');
      if (returnFocus) button.focus();
    }

    button.addEventListener('click', function () {
      const open = !nav.classList.contains('is-open');
      nav.classList.toggle('is-open', open);
      button.setAttribute('aria-expanded', String(open));
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) closeNavigation(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        event.preventDefault();
        closeNavigation(true);
      }
    });
  });

  // Owner-approved click-to-chat link (CJ-WHATSAPP-FLOATING-20261222): a plain link, no script integration or tracking.
  if (!document.querySelector('.cyjimm-whatsapp')) {
    const isEnglishPage = /^en(?:-|$)/i.test(document.documentElement.lang);
    const label = isEnglishPage ? 'Chat on WhatsApp (opens in a new tab)' : 'שיחה ב-WhatsApp (נפתח בכרטיסייה חדשה)';
    const link = document.createElement('a');
    link.className = 'cyjimm-whatsapp';
    link.href = 'https://wa.me/35799586641';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', label);
    link.title = label;
    link.innerHTML = '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false">' +
      '<path d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>' +
      '<path d="M8.7 7.3c.3-.3.8-.3 1 .1l1 1.8c.2.4.1.8-.2 1.1l-.6.5c.6 1.3 1.6 2.3 2.9 2.9l.5-.6c.3-.3.7-.4 1.1-.2l1.8 1c.4.2.5.7.1 1l-.9.9c-.6.6-1.5.7-2.3.4-2.4-1-4.3-2.9-5.3-5.3-.3-.8-.2-1.7.4-2.3z" fill="currentColor"/>' +
      '</svg>';
    document.body.appendChild(link);
  }
}());
