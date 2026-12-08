document.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('ca-theme');
  if (savedTheme === 'dark') document.body.classList.add('dark-mode');
  const header = document.querySelector('.header-content');
  if (header) {
    const themeButton = document.createElement('button');
    themeButton.type = 'button';
    themeButton.className = 'theme-toggle';
    themeButton.setAttribute('aria-label', 'Toggle dark and light theme');
    const updateThemeLabel = () => { themeButton.textContent = document.body.classList.contains('dark-mode') ? '☀ Light mode' : '☾ Dark mode'; };
    updateThemeLabel();
    themeButton.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      localStorage.setItem('ca-theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
      updateThemeLabel();
    });
    header.appendChild(themeButton);
  }

  document.querySelectorAll('main section, .card, .content-panel, .gallery-item').forEach(el => el.classList.add('reveal'));
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  } else document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));

  const slides = [...document.querySelectorAll('#gallery-slider .gallery-item')];
  if (slides.length) {
    let current = 0;
    const status = document.getElementById('gallery-status');
    const showSlide = index => {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => { slide.hidden = i !== current; });
      if (status) status.textContent = `${current + 1} / ${slides.length}`;
    };
    document.getElementById('gallery-prev')?.addEventListener('click', () => showSlide(current - 1));
    document.getElementById('gallery-next')?.addEventListener('click', () => showSlide(current + 1));
    showSlide(0);
  }

  const eventFilter = document.getElementById('event-filter');
  if (eventFilter) {
    const cards = [...document.querySelectorAll('.event-card')];
    const status = document.getElementById('filter-status');
    eventFilter.addEventListener('change', () => {
      let visible = 0;
      cards.forEach(card => {
        const match = eventFilter.value === 'all' || card.dataset.category === eventFilter.value;
        card.hidden = !match;
        if (match) visible++;
      });
      status.textContent = `Showing ${visible} ${visible === 1 ? 'event' : 'events'}`;
    });
  }

  const form = document.getElementById('contact-form');
  if (form) {
    const fields = [
      { id: 'full-name', error: 'name-error', message: 'Please enter at least 2 characters.', valid: v => v.trim().length >= 2 },
      { id: 'email', error: 'email-error', message: 'Please enter a valid email address.', valid: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) },
      { id: 'subject', error: 'subject-error', message: 'Please enter a subject (at least 3 characters).', valid: v => v.trim().length >= 3 },
      { id: 'message', error: 'message-error', message: 'Please enter a message (at least 10 characters).', valid: v => v.trim().length >= 10 }
    ];
    fields.forEach(field => document.getElementById(field.id).addEventListener('input', () => {
      const input = document.getElementById(field.id);
      const valid = field.valid(input.value);
      document.getElementById(field.error).textContent = valid || !input.value ? '' : field.message;
      input.setAttribute('aria-invalid', String(!valid && !!input.value));
    }));
    form.addEventListener('submit', event => {
      event.preventDefault();
      let valid = true;
      fields.forEach(field => {
        const input = document.getElementById(field.id);
        const ok = field.valid(input.value);
        document.getElementById(field.error).textContent = ok ? '' : field.message;
        input.setAttribute('aria-invalid', String(!ok));
        if (!ok) valid = false;
      });
      const feedback = document.getElementById('form-feedback');
      if (valid) {
        feedback.textContent = 'Your enquiry passed validation. This demo form does not send or store submissions.';
        feedback.className = 'form-feedback success';
        form.reset();
        fields.forEach(field => document.getElementById(field.id).setAttribute('aria-invalid', 'false'));
      } else {
        feedback.textContent = 'Please correct the highlighted fields and try again.';
        feedback.className = 'form-feedback error';
      }
    });
  }
});
