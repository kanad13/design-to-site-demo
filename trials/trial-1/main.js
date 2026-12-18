(function () {
  'use strict';

  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('site-nav');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }
  toggle.addEventListener('click', function () {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  // Anchor links: close the menu, and move focus to a form field where the link asks for it
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function () {
      setMenu(false);
      var sel = a.getAttribute('data-focus');
      if (sel) {
        var el = document.querySelector(sel);
        if (el) setTimeout(function () { el.focus({ preventScroll: true }); }, 450);
      }
    });
  });

  // Contact form validation
  var form = document.getElementById('contact-form');
  var status = document.getElementById('form-status');
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  var rules = {
    name: function (v) {
      if (!v) return 'Enter your name.';
      if (v.length < 2) return 'Your name needs at least 2 characters.';
      return '';
    },
    email: function (v) {
      if (!v) return 'Enter your email address.';
      if (!EMAIL_RE.test(v)) return 'Enter a valid email address, like name@example.com.';
      return '';
    },
    message: function (v) {
      if (!v) return 'Write a message.';
      if (v.length < 10) return 'Your message needs at least 10 characters.';
      return '';
    }
  };

  function check(field) {
    var msg = rules[field.name](field.value.trim());
    var err = document.getElementById(field.id + '-error');
    err.textContent = msg;
    if (msg) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
    return !msg;
  }

  var fields = Array.prototype.slice.call(form.querySelectorAll('input, textarea'));
  fields.forEach(function (f) {
    f.addEventListener('blur', function () { if (f.value || f.hasAttribute('aria-invalid')) check(f); });
    f.addEventListener('input', function () { if (f.hasAttribute('aria-invalid')) check(f); status.textContent = ''; });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.textContent = '';
    var firstBad = null;
    fields.forEach(function (f) { if (!check(f) && !firstBad) firstBad = f; });
    if (firstBad) { firstBad.focus(); return; }
    // Static site: no backend, so confirm locally.
    form.reset();
    status.textContent = 'Thanks! Your message is ready to send. We will reply within two working days.';
  });
})();
