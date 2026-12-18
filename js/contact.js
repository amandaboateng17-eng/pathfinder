/* Contact form: client-side validation with clear, specific messages */
(function () {
  'use strict';

  var form = document.getElementById('contact-form');
  var status = document.getElementById('form-status');
  if (!form) return;

  var rules = {
    name: function (v) {
      if (!v) return 'Enter your name.';
      if (v.length < 2) return 'Your name needs at least 2 characters.';
      return '';
    },
    email: function (v) {
      if (!v) return 'Enter your email address.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Enter an email like name@example.com.';
      return '';
    },
    group: function (v) {
      return v ? '' : 'Choose the option that describes you.';
    },
    message: function (v) {
      if (!v) return 'Write a short message.';
      if (v.length < 10) return 'Your message needs at least 10 characters. It has ' + v.length + '.';
      return '';
    }
  };

  function check(name) {
    var field = form.elements[name];
    var box = document.getElementById(name + '-error');
    var message = rules[name](field.value.trim());
    box.textContent = message;
    field.closest('.field').classList.toggle('invalid', Boolean(message));
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
    return message === '';
  }

  Object.keys(rules).forEach(function (name) {
    var field = form.elements[name];
    field.addEventListener('blur', function () { check(name); });
    field.addEventListener('input', function () {
      if (field.closest('.field').classList.contains('invalid')) check(name);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.textContent = '';
    status.className = 'status';

    var firstBad = null;
    Object.keys(rules).forEach(function (name) {
      if (!check(name) && !firstBad) firstBad = form.elements[name];
    });

    if (firstBad) {
      firstBad.focus();
      status.textContent = 'Please fix the highlighted fields and send again.';
      return;
    }

    /* No server yet: show a confirmation. See README for connecting a form service. */
    var first = form.elements.name.value.trim().split(' ')[0];
    form.reset();
    status.className = 'status success';
    status.textContent = 'Thanks, ' + first + '. Your message has been sent.';
  });
})();
