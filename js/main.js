/* RescueLink interface helpers. No backend, Firebase, API, or real map is connected yet. */
document.addEventListener('DOMContentLoaded', function () {
  var menuButton = document.querySelector('.menu-toggle');
  var navLinks = document.querySelector('.nav-links');

  if (menuButton && navLinks) {
    menuButton.addEventListener('click', function () {
      var isOpen = navLinks.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
    });
  }

  document.querySelectorAll('.password-toggle').forEach(function (button) {
    button.addEventListener('click', function () {
      var input = button.parentElement.querySelector('input');
      var showPassword = input.type === 'password';
      input.type = showPassword ? 'text' : 'password';
      button.textContent = showPassword ? 'Hide' : 'Show';
      button.setAttribute('aria-label', showPassword ? 'Hide password' : 'Show password');
    });
  });

  // Future Firebase authentication integration: replace this demo redirect with secure sign-in/sign-up logic.
  document.querySelectorAll('.demo-form').forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var message = form.querySelector('.form-message');
      if (message) {
        message.textContent = form.dataset.success || 'Demo form submitted.';
        message.classList.add('is-visible');
      }
      window.setTimeout(function () { window.location.href = form.action; }, 550);
    });
  });
});
