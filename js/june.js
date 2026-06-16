(function () {
  'use strict';

  var FINISH = new Date(2026, 5, 22, 0, 0, 0);
  var ICON = 'https://fs.getcourse.ru/fileservice/file/download/a/934144/sc/243/h/ff58df834c2e240ab87a4e225d9b03f4.png';
  var BULLET = 'https://fs.getcourse.ru/fileservice/file/download/a/934144/sc/148/h/d5f1c74a29a91afe4653b37c9f184420.png';

  function pad(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function daysLabel(n) {
    var mod10 = n % 10;
    var mod100 = n % 100;
    if (mod100 >= 11 && mod100 <= 14) return 'ДНЕЙ';
    if (mod10 === 1) return 'ДЕНЬ';
    if (mod10 >= 2 && mod10 <= 4) return 'ДНЯ';
    return 'ДНЕЙ';
  }

  function updateCountdowns() {
    var now = Date.now();
    var diff = Math.max(0, FINISH - now);
    var totalSec = Math.floor(diff / 1000);
    var days = Math.floor(totalSec / 86400);
    var hours = Math.floor((totalSec % 86400) / 3600);
    var mins = Math.floor((totalSec % 3600) / 60);
    var secs = totalSec % 60;
    var timeHtml =
      '<span class="countdown-hours">' + pad(hours) + '</span>' +
      '<span class="countdown-sep">:</span>' +
      '<span class="countdown-minutes">' + pad(mins) + '</span>' +
      '<span class="countdown-sep">:</span>' +
      '<span class="countdown-seconds">' + pad(secs) + '</span>';

    document.querySelectorAll('[data-countdown]').forEach(function (el) {
      if (days > 1) {
        el.innerHTML =
          '<span class="countdown-days">' + days + '</span> ' +
          '<span class="countdown-days-label">' + daysLabel(days) + '</span> ' +
          timeHtml;
      } else {
        el.innerHTML = timeHtml;
      }
    });
  }

  function initAccordions() {
    document.querySelectorAll('.accordion').forEach(function (acc) {
      acc.addEventListener('click', function () {
        acc.classList.toggle('active');
      });
    });
  }

  function initFaq() {
    document.querySelectorAll('.faq-question').forEach(function (question) {
      question.addEventListener('click', function () {
        var item = question.closest('.faq-item');
        var isActive = item.classList.contains('active');

        document.querySelectorAll('.faq-item').forEach(function (i) {
          i.classList.remove('active');
          var icon = i.querySelector('.faq-icon');
          if (icon) icon.textContent = '+';
        });

        if (!isActive) {
          item.classList.add('active');
          var activeIcon = item.querySelector('.faq-icon');
          if (activeIcon) activeIcon.textContent = '×';
        }
      });
    });
  }

  function initScrollButtons() {
    document.querySelectorAll('[data-scroll]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var sel = btn.getAttribute('data-scroll');
        var target = document.querySelector(sel);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  function initTicker() {
    var ticker = document.getElementById('tickerContent');
    if (!ticker) return;

    var label = 'ЦЕНА ДЕЙСТВУЕТ ТОЛЬКО В ДНИ РАСПРОДАЖИ';
    var html = '';
    for (var i = 0; i < 6; i++) {
      html += '<span class="ticker-label">' + label + '</span>' +
        '<img src="' + ICON + '" alt="" class="ticker-icon">';
    }
    ticker.innerHTML = html;

    var clone = document.getElementById('tickerClone');
    if (clone) clone.innerHTML = html;
  }

  function initNotifications() {
    var box = document.getElementById('notifBox');
    if (!box) return;

    var names = [
      'Наталья В.', 'Анна К.', 'Мария Л.', 'Ольга П.', 'Екатерина С.',
      'Дарья М.', 'Юлия Р.', 'Светлана Т.', 'Виктория А.', 'Кристина Д.'
    ];
    var cities = [
      'Москва', 'Санкт‑Петербург', 'Екатеринбург', 'Казань', 'Новосибирск',
      'Краснодар', 'Минск', 'Алматы', 'Самара', 'Уфа'
    ];

    function randomItem(arr) {
      return arr[Math.floor(Math.random() * arr.length)];
    }

    function showNotification() {
      var name = randomItem(names);
      var city = randomItem(cities);
      var minutes = Math.floor(Math.random() * 9) + 1;

      document.getElementById('notifName').textContent = name;
      document.getElementById('notifAvatar').textContent = name[0] + (name.split(' ')[1] ? name.split(' ')[1][0] : '');
      document.getElementById('notifTime').textContent = minutes + ' минут назад · ' + city;

      box.classList.add('show');
      setTimeout(function () { box.classList.remove('show'); }, 5000);
    }

    setTimeout(function () {
      showNotification();
      setInterval(showNotification, 30000);
    }, 15000);
  }

  function initLeadPopup() {
    var popup = document.getElementById('leadPopup');
    var form = document.getElementById('leadPopupForm');
    var message = document.getElementById('leadPopupMessage');
    var closeBtn = document.getElementById('leadPopupClose');
    if (!popup || !form) return;

    var hideTimer = null;

    var phoneInput = form.querySelector('[name="phone"]');
    if (phoneInput) {
      phoneInput.addEventListener('input', function () {
        phoneInput.value = formatPhone(phoneInput.value);
      });
      phoneInput.addEventListener('focus', function () {
        if (!phoneInput.value) phoneInput.value = '+7 (';
      });
      phoneInput.addEventListener('blur', function () {
        if (phoneInput.value === '+7 (' || phoneInput.value === '+7') phoneInput.value = '';
      });
    }

    function showPopupMessage(text, type) {
      if (!message) return;
      message.hidden = false;
      message.textContent = text;
      message.className = 'lead-popup__message lead-popup__message--' + type;
    }

    function validateLeadPopup() {
      var valid = true;
      var name = form.querySelector('[name="name"]');
      var phone = form.querySelector('[name="phone"]');
      var consent = form.querySelector('[name="consent"]');

      [name, phone].forEach(function (field) {
        field.classList.remove('lead-popup__input--error');
      });

      if (!name.value.trim()) {
        name.classList.add('lead-popup__input--error');
        valid = false;
      }

      if (phone.value.replace(/\D/g, '').length < 11) {
        phone.classList.add('lead-popup__input--error');
        valid = false;
      }

      if (!consent.checked) valid = false;
      return valid;
    }

    function hideLeadPopup() {
      popup.classList.remove('show');
      if (hideTimer) {
        clearTimeout(hideTimer);
        hideTimer = null;
      }
    }

    function showLeadPopup() {
      if (popup.classList.contains('show')) return;
      if (message) message.hidden = true;
      popup.classList.add('show');
      hideTimer = setTimeout(hideLeadPopup, 15000);
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', hideLeadPopup);
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      if (!validateLeadPopup()) {
        showPopupMessage('Заполните обязательные поля и подтвердите согласие.', 'error');
        return;
      }

      var params = new URLSearchParams(window.location.search);
      var data = {
        name: form.name.value.trim(),
        phone: form.phone.value,
        email: form.email.value.trim(),
        goal: form.goal.value,
        utm_source: params.get('utm_source') || '',
        utm_medium: params.get('utm_medium') || '',
        utm_campaign: params.get('utm_campaign') || '',
        date: new Date().toISOString()
      };

      var leads = JSON.parse(localStorage.getItem('leads') || '[]');
      leads.push(data);
      localStorage.setItem('leads', JSON.stringify(leads));

      form.reset();
      showPopupMessage('Заявка отправлена! Мы свяжемся с вами в ближайшее время.', 'success');
      hideTimer = setTimeout(hideLeadPopup, 3000);
    });

    setTimeout(function () {
      showLeadPopup();
      setInterval(showLeadPopup, 15000);
    }, 15000);
  }

  function formatPhone(value) {
    var digits = value.replace(/\D/g, '');
    if (digits.startsWith('8')) digits = '7' + digits.slice(1);
    if (!digits.startsWith('7') && digits.length) digits = '7' + digits;
    digits = digits.slice(0, 11);
    var result = '+7';
    if (digits.length > 1) result += ' (' + digits.slice(1, 4);
    if (digits.length >= 4) result += ') ' + digits.slice(4, 7);
    if (digits.length >= 7) result += '-' + digits.slice(7, 9);
    if (digits.length >= 9) result += '-' + digits.slice(9, 11);
    return result === '+7' ? '' : result;
  }

  function initPhoneMask() {
    var input = document.querySelector('#orderForm input[name="phone"]');
    if (!input) return;
    input.addEventListener('input', function () { input.value = formatPhone(input.value); });
    input.addEventListener('focus', function () { if (!input.value) input.value = '+7 ('; });
    input.addEventListener('blur', function () {
      if (input.value === '+7 (' || input.value === '+7') input.value = '';
    });
  }

  function initOrderModal() {
    var modal = document.getElementById('orderModal');
    var openBtn = document.getElementById('orderOpenBtn');
    var closeBtn = document.getElementById('orderModalClose');
    var backdrop = document.getElementById('orderModalBackdrop');
    var stickyBtn = document.getElementById('stickyContinue');
    if (!modal) return;

    function openModal() {
      modal.hidden = false;
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function closeModal() {
      modal.hidden = true;
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    window.closeOrderModal = closeModal;

    if (openBtn) openBtn.addEventListener('click', openModal);
    if (stickyBtn) stickyBtn.addEventListener('click', openModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (backdrop) backdrop.addEventListener('click', closeModal);
  }

  function initForm() {
    var form = document.getElementById('orderForm');
    if (!form) return;

    var params = new URLSearchParams(window.location.search);
    var utmSource = form.querySelector('[name="utm_source"]');
    var utmMedium = form.querySelector('[name="utm_medium"]');
    var utmCampaign = form.querySelector('[name="utm_campaign"]');
    if (utmSource) utmSource.value = params.get('utm_source') || 'main';
    if (utmMedium) utmMedium.value = params.get('utm_medium') || 'usmanovafit';
    if (utmCampaign) utmCampaign.value = params.get('utm_campaign') || 'june_top5';

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.querySelector('[name="name"]');
      var email = form.querySelector('[name="email"]');
      var phone = form.querySelector('[name="phone"]');
      var consent = form.querySelector('[name="consent"]');
      var ok = true;

      [name, email, phone].forEach(function (f) {
        f.classList.remove('f-input--error');
      });

      if (!name.value.trim()) { name.classList.add('f-input--error'); ok = false; }
      if (!email.value.trim() || email.value.indexOf('@') < 1) { email.classList.add('f-input--error'); ok = false; }
      if (phone.value.replace(/\D/g, '').length < 11) { phone.classList.add('f-input--error'); ok = false; }
      if (!consent || !consent.checked) ok = false;

      if (!ok) return;

      var msg = document.getElementById('formMessage');
      if (msg) {
        msg.hidden = false;
        msg.textContent = 'Заявка отправлена! Мы свяжемся с вами для оформления оплаты.';
      }
      form.reset();
      if (consent) consent.checked = true;
      setTimeout(function () {
        if (window.closeOrderModal) window.closeOrderModal();
      }, 2000);
    });
  }


  function initStickyBar() {
    var bar = document.getElementById('stickyBar');
    if (!bar) return;

    function syncSticky() {
      if (window.matchMedia('(max-width: 1020px)').matches) {
        document.body.classList.add('has-sticky');
      } else {
        document.body.classList.remove('has-sticky');
      }
    }

    syncSticky();
    window.addEventListener('resize', syncSticky);
  }

  updateCountdowns();
  setInterval(updateCountdowns, 1000);
  initAccordions();
  initFaq();
  initScrollButtons();
  initTicker();
  initNotifications();
  initPhoneMask();
  initOrderModal();
  initForm();
  initLeadPopup();
  // initStickyBar();
})();
