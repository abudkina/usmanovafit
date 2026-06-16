(function () {
  'use strict';

  var STORAGE_KEY = 'cookiesAccepted';

  function acceptCookies() {
    try {
      localStorage.setItem(STORAGE_KEY, '1');
    } catch (e) {}

    var banner = document.getElementById('cookieBanner');
    if (banner) {
      banner.hidden = true;
      banner.style.display = 'none';
    }
    document.body.classList.remove('has-cookie');
  }

  window.acceptCookies = acceptCookies;

  document.addEventListener('click', function (e) {
    if (e.target.closest('#cookieOk')) {
      e.preventDefault();
      acceptCookies();
    }
  });

  function initCookieBanner() {
    var banner = document.getElementById('cookieBanner');
    if (!banner) return;

    try {
      if (localStorage.getItem(STORAGE_KEY)) {
        banner.hidden = true;
        return;
      }
    } catch (e) {}

    banner.hidden = false;
    banner.style.display = 'flex';
    document.body.classList.add('has-cookie');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCookieBanner);
  } else {
    initCookieBanner();
  }
})();
