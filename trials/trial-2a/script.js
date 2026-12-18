(function () {
  'use strict';

  // Mobile menu: the toggle only exists below 720px (see CSS), so this stays inert on desktop.
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('site-menu');
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('open', open);
  }
  toggle.addEventListener('click', function () {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setMenu(false);
  });

  // Contact form validation.
  var form = document.getElementById('contact-form');
  var status = document.getElementById('form-status');
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  var rules = {
    name: function (v) {
      if (!v) return 'Enter your name.';
      if (v.length < 2) return 'Your name must have at least 2 characters.';
      return '';
    },
    email: function (v) {
      if (!v) return 'Enter your email address.';
      if (!EMAIL_RE.test(v)) return 'Enter a valid email address, such as name@example.com.';
      return '';
    },
    message: function (v) {
      if (!v) return 'Write a message.';
      if (v.length < 10) return 'Your message must have at least 10 characters.';
      return '';
    }
  };

  function check(field) {
    var msg = rules[field.name](field.value.trim());
    var out = document.getElementById(field.id + '-error');
    out.textContent = msg;
    out.classList.toggle('show', Boolean(msg));
    if (msg) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
    return !msg;
  }

  var fields = Array.prototype.slice.call(form.querySelectorAll('input, textarea'));
  fields.forEach(function (f) {
    // Validate on blur first, then live once a field has shown an error.
    f.addEventListener('blur', function () { if (f.value || f.hasAttribute('aria-invalid')) check(f); });
    f.addEventListener('input', function () {
      status.hidden = true;
      if (f.hasAttribute('aria-invalid')) check(f);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var firstBad = null;
    fields.forEach(function (f) {
      if (!check(f) && !firstBad) firstBad = f;
    });
    if (firstBad) {
      status.hidden = true;
      firstBad.focus();
      return;
    }
    // No backend in this static site: confirm to the user and reset.
    form.reset();
    status.textContent = 'Thanks! Your message is on its way. We will reply within two working days.';
    status.hidden = false;
  });
})();
