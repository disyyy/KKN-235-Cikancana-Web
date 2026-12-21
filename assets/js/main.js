/* =====================================================================
   KKN 235 CIKANCANA — main.js
   ===================================================================== */

/* ---------------- Loader ---------------- */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (loader) {
    setTimeout(() => {
      loader.style.opacity = '0';
      loader.style.transition = 'opacity .5s ease';
      setTimeout(() => loader.remove(), 500);
    }, 400);
  }
});

/* ---------------- Navbar scroll ---------------- */
const nav = document.getElementById('siteNav');
if (nav) {
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
}

/* ---------------- Mobile menu ---------------- */
const burger = document.getElementById('burger');
const mobilePanel = document.getElementById('mobilePanel');
if (burger && mobilePanel) {
  burger.addEventListener('click', () => {
    const isOpen = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', String(!isOpen));
    burger.classList.toggle('open', !isOpen);
    mobilePanel.classList.toggle('open', !isOpen);
    document.body.style.overflow = isOpen ? '' : 'hidden';
  });
  // Tutup menu saat klik link
  mobilePanel.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      burger.setAttribute('aria-expanded', 'false');
      burger.classList.remove('open');
      mobilePanel.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

/* ---------------- Active nav link ---------------- */
const page = document.body.getAttribute('data-page');
document.querySelectorAll('[data-page]').forEach(el => {
  if (el.getAttribute('data-page') === page) el.classList.add('active');
});

/* ---------------- Scroll reveal ---------------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ---------------- Counter animation (hero stats) ---------------- */
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-count'), 10);
  if (isNaN(target)) return;
  const duration = Math.min(1800, target * 4);
  const start = performance.now();
  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(ease * target);
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

/* ---------------- Ambient canvas ---------------- */
const canvas = document.getElementById('ambient');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function initParticles() {
    particles = Array.from({ length: 18 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 160 + 60,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
      hue: Math.random() > 0.5 ? 145 : 42,
    }));
  }

  function drawFrame() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
      grad.addColorStop(0, `hsla(${p.hue}, 35%, 18%, 0.18)`);
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      p.x += p.vx; p.y += p.vy;
      if (p.x < -p.r) p.x = W + p.r;
      if (p.x > W + p.r) p.x = -p.r;
      if (p.y < -p.r) p.y = H + p.r;
      if (p.y > H + p.r) p.y = -p.r;
    });
    requestAnimationFrame(drawFrame);
  }

  resize();
  initParticles();
  drawFrame();
  window.addEventListener('resize', () => { resize(); }, { passive: true });
}

/* ---------------- Marquee strip ---------------- */
const track = document.querySelector('.marquee-track');
if (track) {
  // CSS animation handles this — no JS needed
}

/* ---------------- Gallery filter (old grid, kept for compat) ---------------- */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');
    document.querySelectorAll('.g-item').forEach(item => {
      const match = filter === 'semua' || item.getAttribute('data-cat') === filter;
      item.style.display = match ? '' : 'none';
    });
  });
});

/* ---------------- Contact form — kirim ke WhatsApp Rifal Fadil ---------------- */
const contactForm = document.getElementById('contactForm');
const WA_NUMBER = '6282121470421'; // Rifal Fadil
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nama   = document.getElementById('nama').value.trim();
    const subjek = document.getElementById('subjek').value.trim() || 'Pesan dari Website KKN 235';
    const pesan  = document.getElementById('pesan').value.trim();

    const text =
      `*[KKN 235 Cikancana — Pesan Website]*\n\n` +
      `*Nama:* ${nama}\n` +
      `*Perihal:* ${subjek}\n\n` +
      `*Pesan:*\n${pesan}`;

    const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank');

    const btn = contactForm.querySelector('button[type="submit"]');
    const original = btn.textContent;
    btn.textContent = 'Membuka WhatsApp…';
    btn.style.background = 'var(--forest)';
    setTimeout(() => {
      btn.textContent = original;
      btn.style.background = '';
      contactForm.reset();
    }, 2800);
  });
}
