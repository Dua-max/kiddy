
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.navbar-toggler');
  const menu = document.querySelector('.nav-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('visible'));
  }

  // Gallery lightbox: click an image, then use arrows or keyboard to browse.
  const galleryImages = Array.from(document.querySelectorAll('.gallery-item img'));
  const lightbox = document.getElementById('lightbox');
  if (galleryImages.length && lightbox) {
    const preview = lightbox.querySelector('img');
    let current = 0;
    const showImage = index => {
      current = (index + galleryImages.length) % galleryImages.length;
      preview.src = galleryImages[current].src;
      preview.alt = galleryImages[current].alt;
    };
    const close = () => {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
    };
    galleryImages.forEach((img, index) => img.closest('figure').addEventListener('click', () => {
      showImage(index);
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
    }));
    lightbox.querySelector('.lightbox-close').addEventListener('click', close);
    lightbox.querySelector('.lightbox-prev').addEventListener('click', () => showImage(current - 1));
    lightbox.querySelector('.lightbox-next').addEventListener('click', () => showImage(current + 1));
    lightbox.addEventListener('click', event => { if (event.target === lightbox) close(); });
    document.addEventListener('keydown', event => {
      if (!lightbox.classList.contains('open')) return;
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowLeft') showImage(current - 1);
      if (event.key === 'ArrowRight') showImage(current + 1);
    });
  }

  // Demo contact form: validates fields and confirms locally; connect a backend to receive messages.
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const feedback = document.getElementById('formFeedback');
      if (!form.reportValidity()) return;
      feedback.textContent = 'Thank you! Your message is ready. Connect this form to a backend or form service to receive submissions.';
      form.reset();
    });
  }
});
