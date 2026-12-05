/* =========================================================
   RTS Tattoo Studio — interactions
   ========================================================= */

const header = document.getElementById('siteHeader');
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');
const bookingModal = document.getElementById('bookingModal');
const articleModal = document.getElementById('articleModal');
const bookingForm = document.getElementById('bookingForm');
const bookingSuccess = document.getElementById('bookingSuccess');
const artistSelect = document.getElementById('artistSelect');

/* ---------- header on scroll ---------- */
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* ---------- mobile navigation ---------- */
const closeNav = () => {
  nav.classList.remove('is-open');
  navToggle.classList.remove('is-open');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Open menu');
};

navToggle.addEventListener('click', () => {
  const open = !nav.classList.contains('is-open');
  nav.classList.toggle('is-open', open);
  navToggle.classList.toggle('is-open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeNav));

/* ---------- scroll reveal ---------- */
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  reveals.forEach(el => revealObserver.observe(el));
} else {
  reveals.forEach(el => el.classList.add('is-visible'));
}

/* ---------- active nav link ---------- */
const sections = document.querySelectorAll('main section[id]');
const navLinks = [...nav.querySelectorAll('a')];
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(section => sectionObserver.observe(section));
}

/* ---------- booking dialog ---------- */
const openBooking = (artist) => {
  closeNav();
  if (artist) artistSelect.value = artist;
  else artistSelect.value = 'No preference';
  bookingForm.hidden = false;
  bookingSuccess.hidden = true;
  bookingForm.reset();
  if (artist) artistSelect.value = artist;
  bookingModal.showModal();
  setTimeout(() => bookingForm.querySelector('input[name="name"]').focus(), 80);
};

document.querySelectorAll('[data-open-booking]').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    openBooking(btn.dataset.artist);
  });
});

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  bookingForm.hidden = true;
  bookingSuccess.hidden = false;
  bookingSuccess.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
});

/* ---------- article dialog ---------- */
const articles = {
  waiting: {
    meta: 'PROCESS / 12.04.26',
    title: 'The Art of Waiting',
    body: [
      'The best part of a tattoo is rarely the tattoo itself. It is the week before — when an idea stops being a thought on your phone and starts becoming a drawing that only exists for you.',
      'We begin with a conversation. What matters to you, where it sits on the body, how long you want to live with it. From there the artist draws, you respond, and the design changes. Sometimes it changes four times. That is not delay; that is the work.',
      'A good line cannot be rushed. Neither can a decision you will wear for decades. When you sit in the chair, the drawing should feel inevitable — as if it was always going to be there, and we simply found it.'
    ]
  },
  linework: {
    meta: 'TECHNIQUE / 11.22.25',
    title: 'Linework That Lasts',
    body: [
      'Ask any collector what separates a tattoo that ages well from one that does not, and the answer is almost always the same: clean lines and enough space to breathe.',
      'Fine line does not mean fragile. It means deliberate — a single confident pass, the right needle grouping, a hand that knows when to stop. The detail comes from restraint, not from crowding every centimetre with ink.',
      'We design for the skin you will have in twenty years, not the photograph you will take tomorrow. That means respecting scale, allowing negative space, and accepting that some ideas are better left as three lines than thirty.'
    ]
  },
  aftercare: {
    meta: 'GUIDE / 10.08.25',
    title: 'Aftercare, Simplified',
    body: [
      'Forget the folklore. You do not need a special soap, an ointment from another continent, or a twenty-step ritual. You need cleanliness, moisture, and patience.',
      'Keep it clean with mild soap and water. Apply a thin layer of unscented moisturiser. Do not pick, do not scrub, do not soak. Wear loose clothing and keep it out of direct sun while it heals.',
      'It will peel and itch. That is normal. Give it two weeks, let the skin do its job, and come back for a touch-up if anything needs tightening. Then live your life — that is the rest of aftercare.'
    ]
  }
};

document.querySelectorAll('[data-article]').forEach(btn => {
  btn.addEventListener('click', () => {
    const article = articles[btn.dataset.article];
    if (!article) return;
    document.getElementById('articleMeta').textContent = article.meta;
    document.getElementById('articleTitle').textContent = article.title;
    document.getElementById('articleBody').innerHTML = article.body.map(p => `<p>${p}</p>`).join('');
    articleModal.showModal();
  });
});

/* ---------- generic dialog closing ---------- */
document.querySelectorAll('[data-close]').forEach(btn => {
  btn.addEventListener('click', () => btn.closest('dialog').close());
});

[bookingModal, articleModal].forEach(dialog => {
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
});

/* ---------- gallery filters + lightbox ---------- */
const galleryItems = [...document.querySelectorAll('.gallery__item')];
const filters = [...document.querySelectorAll('.filter')];
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxCategory = document.getElementById('lightboxCategory');
let visibleItems = [...galleryItems];
let lightboxIndex = 0;

const renderLightbox = () => {
  const item = visibleItems[lightboxIndex];
  if (!item) return;
  lightboxImg.src = item.dataset.src;
  lightboxImg.alt = item.querySelector('img').alt;
  lightboxTitle.textContent = item.dataset.title;
  lightboxCategory.textContent = item.dataset.category;
};

filters.forEach(btn => btn.addEventListener('click', () => {
  const tag = btn.dataset.filter;
  filters.forEach(f => f.classList.toggle('is-active', f === btn));
  visibleItems = galleryItems.filter(item => tag === 'all' || item.dataset.tags.split(' ').includes(tag));
  galleryItems.forEach(item => { item.hidden = !visibleItems.includes(item); });
}));

galleryItems.forEach(item => item.addEventListener('click', () => {
  visibleItems = galleryItems.filter(el => !el.hidden);
  lightboxIndex = visibleItems.indexOf(item);
  renderLightbox();
  lightbox.showModal();
}));

const stepLightbox = (dir) => {
  if (!visibleItems.length) return;
  lightboxIndex = (lightboxIndex + dir + visibleItems.length) % visibleItems.length;
  renderLightbox();
};

document.querySelector('[data-lightbox-prev]').addEventListener('click', () => stepLightbox(-1));
document.querySelector('[data-lightbox-next]').addEventListener('click', () => stepLightbox(1));
document.querySelectorAll('[data-lightbox-close]').forEach(btn => btn.addEventListener('click', () => lightbox.close()));
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.close(); });
document.addEventListener('keydown', (e) => {
  if (!lightbox.open) return;
  if (e.key === 'ArrowLeft') stepLightbox(-1);
  if (e.key === 'ArrowRight') stepLightbox(1);
});

/* ---------- footer year ---------- */
document.getElementById('year').textContent = new Date().getFullYear();
