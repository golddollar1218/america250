/* ===== NAV SCROLL & MOBILE ===== */
const header = document.querySelector('.site-header');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

window.addEventListener('scroll', () => {
  header?.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

navToggle?.addEventListener('click', () => {
  navMenu?.classList.toggle('open');
});

navMenu?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navMenu?.classList.remove('open'));
});

/* ===== COPY CONTRACT ===== */
document.getElementById('copyBtn')?.addEventListener('click', () => {
  const ca = document.getElementById('ca')?.textContent || '';
  navigator.clipboard.writeText(ca).then(() => {
    const btn = document.getElementById('copyBtn');
    if (btn) {
      btn.textContent = 'Copied!';
      setTimeout(() => { btn.textContent = 'Copy'; }, 2000);
    }
  });
});

/* ===== SCROLL REVEAL ===== */
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.12 });

document.querySelectorAll(
  '.step-card, .stat-card, .gallery-item, .about-text, .about-video'
).forEach(el => {
  el.classList.add('reveal');
  revealObs.observe(el);
});

/* ===== COUNT UP ===== */
function countUp(el) {
  const target = parseInt(el.dataset.count, 10);
  if (!target) return;
  const duration = 2000;
  const start = performance.now();
  function tick(now) {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.floor(eased * target).toLocaleString();
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const countObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting && !e.target.dataset.done) {
      e.target.dataset.done = '1';
      countUp(e.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-count]').forEach(el => countObs.observe(el));

/* ===== GALLERY LIGHTBOX ===== */
const lightbox = document.getElementById('lightbox');
const lightboxImg = lightbox?.querySelector('.lightbox-img');
const galleryItems = [...document.querySelectorAll('.gallery-item')];
let currentIdx = 0;

function openLightbox(idx) {
  currentIdx = idx;
  if (!lightbox || !lightboxImg) return;
  lightboxImg.src = galleryItems[idx].dataset.full || '';
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.hidden = true;
  document.body.style.overflow = '';
}

function navLightbox(dir) {
  currentIdx = (currentIdx + dir + galleryItems.length) % galleryItems.length;
  if (lightboxImg) lightboxImg.src = galleryItems[currentIdx].dataset.full || '';
}

galleryItems.forEach((item, i) => {
  item.addEventListener('click', () => openLightbox(i));
});

lightbox?.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
lightbox?.querySelector('.lightbox-prev')?.addEventListener('click', () => navLightbox(-1));
lightbox?.querySelector('.lightbox-next')?.addEventListener('click', () => navLightbox(1));

lightbox?.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (lightbox?.hidden) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') navLightbox(-1);
  if (e.key === 'ArrowRight') navLightbox(1);
});

/* ===== CONFETTI ON BUY ===== */
function burstConfetti(x, y) {
  const colors = ['#b91c1c', '#d4af37', '#ffffff', '#1e3a5f'];
  for (let i = 0; i < 30; i++) {
    const el = document.createElement('div');
    el.style.cssText = `
      position:fixed;left:${x}px;top:${y}px;width:8px;height:8px;
      background:${colors[i % colors.length]};pointer-events:none;z-index:9999;
      border-radius:${Math.random() > 0.5 ? '50%' : '0'};
      animation:confetti-fall ${1.5 + Math.random()}s linear forwards;
    `;
    el.style.setProperty('--dx', `${(Math.random() - 0.5) * 200}px`);
    el.style.setProperty('--dy', `${100 + Math.random() * 300}px`);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2500);
  }
}

const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
  @keyframes confetti-fall {
    to { transform: translate(var(--dx), var(--dy)) rotate(720deg); opacity: 0; }
  }
`;
document.head.appendChild(confettiStyle);

document.querySelectorAll('.btn-hero, .nav-buy, .float-buy').forEach(btn => {
  btn.addEventListener('click', (e) => burstConfetti(e.clientX, e.clientY));
});
