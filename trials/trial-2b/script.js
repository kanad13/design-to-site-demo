(function () {
  'use strict';

  // Mobile menu: the toggle only exists below 720px; the menu stays visible above it via CSS.
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('site-nav');

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('is-open', open);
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

  // Contact form: validate on submit, then re-validate each field as the user fixes it.
  var form = document.getElementById('contact-form');
  var status = document.getElementById('form-status');
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  var rules = {
    name: function (v) {
      if (!v) return 'Enter your name.';
      if (v.length < 2) return 'Your name needs at least 2 characters.';
      return '';
    },
    email: function (v) {
      if (!v) return 'Enter your email address.';
      if (!EMAIL.test(v)) return 'Enter a valid email address, like name@example.com.';
      return '';
    },
    message: function (v) {
      if (!v) return 'Write a short message.';
      if (v.length < 10) return 'Your message needs at least 10 characters.';
      return '';
    }
  };

  function check(field) {
    var msg = rules[field.name](field.value.trim());
    var out = document.getElementById(field.id + '-error');
    out.textContent = msg;
    if (msg) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
    return !msg;
  }

  var fields = Array.prototype.slice.call(form.querySelectorAll('input, textarea'));

  fields.forEach(function (field) {
    field.addEventListener('blur', function () { if (field.value) check(field); });
    field.addEventListener('input', function () {
      status.textContent = '';
      if (field.getAttribute('aria-invalid') === 'true') check(field);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var firstInvalid = null;
    fields.forEach(function (field) {
      if (!check(field) && !firstInvalid) firstInvalid = field;
    });
    if (firstInvalid) {
      status.textContent = '';
      firstInvalid.focus();
      return;
    }
    // Static site: no backend, so confirm locally.
    form.reset();
    status.textContent = 'Thanks! Your message is on its way. We will reply within two working days.';
  });
})();
