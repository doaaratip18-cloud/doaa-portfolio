// Shared interactions used by all five pages.
document.addEventListener('DOMContentLoaded', () => {
  // Keep the footer year current.
  document.querySelectorAll('.year').forEach((item) => {
    item.textContent = new Date().getFullYear();
  });

  // Interaction 1: responsive navigation menu.
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
      menuButton.textContent = isOpen ? '×' : '☰';
    });
  }

  // Interaction 2: dark mode, with the choice remembered in localStorage.
  const themeButton = document.querySelector('.theme-toggle');
  if (themeButton) {
    if (localStorage.getItem('portfolio-theme') === 'dark') document.body.classList.add('dark');
    themeButton.textContent = document.body.classList.contains('dark') ? '☀' : '☾';
    themeButton.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      const darkOn = document.body.classList.contains('dark');
      localStorage.setItem('portfolio-theme', darkOn ? 'dark' : 'light');
      themeButton.textContent = darkOn ? '☀' : '☾';
    });
  }

  // Interaction 3: live project search and category filtering.
  const search = document.querySelector('#project-search');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  const noResults = document.querySelector('#no-results');
  let activeFilter = 'all';

  function updateProjects() {
    if (!cards.length) return;
    const term = search ? search.value.trim().toLowerCase() : '';
    let visibleCount = 0;
    cards.forEach((card) => {
      const matchesText = card.textContent.toLowerCase().includes(term);
      const matchesCategory = activeFilter === 'all' || card.dataset.category === activeFilter;
      const visible = matchesText && matchesCategory;
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });
    if (noResults) noResults.hidden = visibleCount !== 0;
  }

  if (search) search.addEventListener('input', updateProjects);
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      activeFilter = button.dataset.filter;
      filterButtons.forEach((item) => item.classList.toggle('active', item === button));
      updateProjects();
    });
  });

  // Interaction 4: client-side validation for the contact form.
  const form = document.querySelector('#contact-form');
  if (form) {
    const fields = ['name', 'email', 'message'];
    const status = document.querySelector('#form-status');

    function showError(field, message) {
      const input = document.getElementById(field);
      const error = document.getElementById(`${field}-error`);
      input.classList.toggle('invalid', Boolean(message));
      input.setAttribute('aria-invalid', String(Boolean(message)));
      error.textContent = message;
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      let valid = true;
      const name = document.querySelector('#name').value.trim();
      const email = document.querySelector('#email').value.trim();
      const message = document.querySelector('#message').value.trim();

      const errors = {
        name: name ? '' : 'Please enter your name.',
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Please enter a valid email address.',
        message: message ? '' : 'Please enter a message.'
      };

      fields.forEach((field) => {
        showError(field, errors[field]);
        if (errors[field]) valid = false;
      });

      status.className = 'form-status';
      if (valid) {
        status.textContent = 'Success! Your entries are valid. This demo does not send the message.';
        status.classList.add('success');
        form.reset();
      } else {
        status.textContent = 'Please correct the highlighted fields.';
        status.classList.add('failure');
      }
    });

    fields.forEach((field) => {
      document.getElementById(field).addEventListener('input', () => {
        showError(field, '');
        status.textContent = '';
        status.className = 'form-status';
      });
    });
  }
});