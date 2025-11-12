document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const feedback = document.querySelector('.form-feedback');
  const newsletterForm = document.querySelector('.newsletter-form');
  const yearTarget = document.querySelector('#year');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isExpanded));
      navLinks.dataset.visible = String(!isExpanded);
    });
  }

  if (yearTarget) {
    yearTarget.textContent = String(new Date().getFullYear());
  }

  if (newsletterForm && feedback) {
    newsletterForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const formData = new FormData(newsletterForm);
      const email = formData.get('email');

      if (typeof email === 'string' && email.includes('@')) {
        feedback.textContent = 'Thanks for subscribing! Please check your inbox.';
        feedback.style.color = '#53dfa3';
        newsletterForm.reset();
      } else {
        feedback.textContent = 'Please enter a valid email address.';
        feedback.style.color = '#ff8b8b';
      }
    });
  }
});

