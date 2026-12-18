(function () {
  'use strict';

  /* Mobile navigation */
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('nav-menu');

  function setMenu(open) {
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  toggle.addEventListener('click', function () {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      toggle.focus();
    }
  });
  window.matchMedia('(min-width: 721px)').addEventListener('change', function (e) {
    if (e.matches) setMenu(false);
  });

  /* Contact form validation */
  var form = document.getElementById('contact-form');
  var success = document.getElementById('form-success');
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
      if (!v) return 'Write a message.';
      if (v.length < 10) return 'Your message needs at least 10 characters.';
      return '';
    }
  };

  function check(field) {
    var error = rules[field.name](field.value.trim());
    var out = document.getElementById(field.id + '-error');
    out.textContent = error;
    if (error) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
    return !error;
  }

  var fields = Array.prototype.slice.call(form.querySelectorAll('input, textarea'));
  fields.forEach(function (field) {
    field.addEventListener('blur', function () {
      if (field.value !== '' || field.hasAttribute('aria-invalid')) check(field);
    });
    field.addEventListener('input', function () {
      if (field.hasAttribute('aria-invalid')) check(field);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var firstInvalid = null;
    fields.forEach(function (field) {
      if (!check(field) && !firstInvalid) firstInvalid = field;
    });
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }
    /* No backend exists for this static site: confirm locally and reset. */
    var first = form.elements.name.value.trim().split(/\s+/)[0];
    success.textContent = 'Thanks, ' + first + '. Your message is on its way. We will reply within two working days.';
    form.reset();
    form.hidden = true;
    success.hidden = false;
    success.focus();
  });
})();
