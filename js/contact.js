(function () {
  'use strict';

  var form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var email = form.querySelector('[name="email"]');
    var text = form.querySelector('[name="text"]');
    var ok = true;

    [email, text].forEach(function (field) {
      field.classList.remove('f-input--error');
    });

    if (!email.value.trim() || email.value.indexOf('@') < 1) {
      email.classList.add('f-input--error');
      ok = false;
    }
    if (!text.value.trim()) {
      text.classList.add('f-input--error');
      ok = false;
    }
    if (!ok) return;

    document.getElementById('contactBefore').hidden = true;
    document.getElementById('contactAfter').hidden = false;
  });
})();
