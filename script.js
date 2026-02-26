// script.js
// Small, accessible form handling for the contact form (mock submit).

document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('contactForm');
  var status = document.getElementById('formStatus');

  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Basic validation
    var name = form.name.value.trim();
    var email = form.email.value.trim();
    var message = form.message.value.trim();

    if (!name || !email || !message) {
      status.textContent = 'Please complete all required fields.';
      status.style.color = 'crimson';
      form.querySelector('input, textarea').focus();
      return;
    }

    // Mock submit: simulate network latency and show success message
    status.style.color = '';
    status.textContent = 'Sending…';

    // Simulate async send
    setTimeout(function () {
      status.textContent = 'Thanks — your message has been sent. We will reply within one business day.';
      status.style.color = '';
      form.reset();
    }, 700);
  });
});
