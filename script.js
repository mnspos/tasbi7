const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('nav-open');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => navLinks.classList.remove('nav-open'));
  });
}

document.querySelectorAll('[data-scroll]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const target = document.querySelector(trigger.dataset.scroll);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      navLinks?.classList.remove('nav-open');
    }
  });
});

const filterButtons = document.querySelectorAll('[data-filter]');
const projectCards = document.querySelectorAll('.project-card');

if (filterButtons.length && projectCards.length) {
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((btn) => btn.classList.remove('chip--active'));
      button.classList.add('chip--active');

      const filter = button.dataset.filter;
      projectCards.forEach((card) => {
        card.style.display =
          filter === 'all' || card.dataset.category === filter ? 'flex' : 'none';
      });
    });
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll('[data-animate]').forEach((el) => observer.observe(el));

const form = document.querySelector('.contact__form');
const formMessage = document.querySelector('[data-form-message]');

if (form && formMessage) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    formMessage.textContent = 'تم استلام رسالتك وسأعود إليك خلال 24 ساعة.';
    formMessage.style.color = 'var(--accent)';
    form.reset();

    setTimeout(() => {
      formMessage.textContent = 'لن أشارك بياناتك مع أي طرف ثالث.';
      formMessage.style.color = '';
    }, 4000);
  });
}

const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const backToTop = document.querySelector('.back-to-top');
const toggleBackToTop = () => {
  if (!backToTop) return;
  window.scrollY > 400
    ? backToTop.classList.add('is-visible')
    : backToTop.classList.remove('is-visible');
};

window.addEventListener('scroll', toggleBackToTop);
backToTop?.addEventListener('click', () =>
  window.scrollTo({ top: 0, behavior: 'smooth' })
);
toggleBackToTop();
