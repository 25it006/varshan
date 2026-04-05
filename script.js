/* ═══════════════════════════════════════════════════════════════
   AMIRTHAVARSHAN .R  —  Portfolio JS
   ═══════════════════════════════════════════════════════════════ */

/* ──────────────────────────────────────────────────
   1. THEME TOGGLE
────────────────────────────────────────────────── */
const html        = document.documentElement;
const themeToggle = document.getElementById('themeToggle');

const savedTheme = localStorage.getItem('amr-theme') || 'dark';
html.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('amr-theme', next);
});

/* ──────────────────────────────────────────────────
   2. CUSTOM CURSOR
────────────────────────────────────────────────── */
const cursor = document.querySelector('.cursor');
const dot    = cursor.querySelector('.cursor-dot');
const ring   = cursor.querySelector('.cursor-ring');

let curX = 0, curY = 0, ringX = 0, ringY = 0;

document.addEventListener('mousemove', e => {
  curX = e.clientX; curY = e.clientY;
  dot.style.transform = `translate(calc(-50% + ${curX}px), calc(-50% + ${curY}px))`;
});

(function animateRing() {
  ringX += (curX - ringX) * 0.1;
  ringY += (curY - ringY) * 0.1;
  ring.style.transform = `translate(calc(-50% + ${ringX}px), calc(-50% + ${ringY}px))`;
  requestAnimationFrame(animateRing);
})();

const hoverables = 'a, button, .skill-card, .proj-card, .social-card, .exp-item, .chip, .btn, .back-top';
document.querySelectorAll(hoverables).forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
});

/* ──────────────────────────────────────────────────
   3. PARTICLE CANVAS (moving background)
────────────────────────────────────────────────── */
const canvas = document.getElementById('particle-canvas');
const ctx    = canvas.getContext('2d');

let W, H, particles = [];

function resizeCanvas() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', () => { resizeCanvas(); spawnParticles(); });

class Particle {
  constructor() { this.init(true); }
  init(randomY = false) {
    this.x  = Math.random() * W;
    this.y  = randomY ? Math.random() * H : H + 10;
    this.r  = Math.random() * 1.6 + 0.4;
    this.vx = (Math.random() - 0.5) * 0.3;
    this.vy = -(Math.random() * 0.5 + 0.15);
    this.op = Math.random() * 0.5 + 0.1;
    this.life = 0;
    this.maxLife = Math.random() * 300 + 150;
  }
  update() {
    this.x += this.vx; this.y += this.vy;
    this.life++;
    if (this.life > this.maxLife || this.y < -10) this.init();
  }
  draw() {
    const isDark = html.getAttribute('data-theme') !== 'light';
    const c = isDark ? `rgba(57,255,160,${this.op})` : `rgba(10,143,90,${this.op * 0.6})`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  }
}

// Shooting stars
class Meteor {
  constructor() { this.reset(); }
  reset() {
    this.x    = Math.random() * W * 1.3;
    this.y    = Math.random() * H * 0.4;
    this.len  = Math.random() * 100 + 60;
    this.spd  = Math.random() * 6 + 4;
    this.op   = 0;
    this.fade = true;
    this.age  = 0;
    this.delay = Math.random() * 200 + 80;
    this.ang  = Math.PI / 6;
  }
  update() {
    this.age++;
    if (this.age < this.delay) return;
    this.x -= Math.cos(this.ang) * this.spd;
    this.y += Math.sin(this.ang) * this.spd;
    if (this.fade)  { this.op = Math.min(1, this.op + 0.1); if (this.op >= 1) this.fade = false; }
    else            { this.op = Math.max(0, this.op - 0.06); }
    if (this.op <= 0 && !this.fade) this.reset();
    if (this.x < -200 || this.y > H + 100) this.reset();
  }
  draw() {
    if (this.age < this.delay || this.op <= 0) return;
    const isDark = html.getAttribute('data-theme') !== 'light';
    const col = isDark ? '57,255,160' : '10,143,90';
    const tx = this.x + Math.cos(this.ang) * this.len;
    const ty = this.y - Math.sin(this.ang) * this.len;
    const g = ctx.createLinearGradient(this.x, this.y, tx, ty);
    g.addColorStop(0, `rgba(${col},${this.op})`);
    g.addColorStop(1, `rgba(${col},0)`);
    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(tx, ty);
    ctx.strokeStyle = g;
    ctx.lineWidth = 1.8;
    ctx.stroke();
  }
}

function spawnParticles() {
  particles = Array.from({ length: 100 }, () => new Particle());
}
spawnParticles();

const meteors = Array.from({ length: 4 }, () => new Meteor());

(function loop() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach(p => { p.update(); p.draw(); });
  meteors.forEach(m  => { m.update();  m.draw();  });
  requestAnimationFrame(loop);
})();

/* ──────────────────────────────────────────────────
   4. TYPED ROLE TEXT
────────────────────────────────────────────────── */
const typedEl = document.getElementById('typed-text');
const lines   = [
  'IT Student @ RMK Engineering',
  'Full Stack Enthusiast',
  'Problem Solver & Builder',
  'Open Source Contributor',
  'Graduating 2029 🚀'
];
let li = 0, ci = 0, deleting = false;

function typeRole() {
  const cur = lines[li];
  typedEl.textContent = deleting ? cur.slice(0, ci--) : cur.slice(0, ci++);
  let delay = deleting ? 45 : 80;
  if (!deleting && ci > cur.length)  { delay = 2200; deleting = true; }
  if (deleting  && ci < 0)           { deleting = false; li = (li + 1) % lines.length; ci = 0; delay = 350; }
  setTimeout(typeRole, delay);
}
typeRole();

/* ──────────────────────────────────────────────────
   5. SCROLL REVEAL
────────────────────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => revealObs.observe(el));

/* ──────────────────────────────────────────────────
   6. SKILL BARS (animate on scroll)
────────────────────────────────────────────────── */
const barObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
        setTimeout(() => { bar.style.width = bar.dataset.pct + '%'; }, 200);
      });
      barObs.unobserve(e.target);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('#skills').forEach(el => barObs.observe(el));

/* ──────────────────────────────────────────────────
   7. STAT COUNTER ANIMATION
────────────────────────────────────────────────── */
function countUp(el) {
  const target = +el.dataset.val;
  const suffix = el.dataset.suffix || '';
  const duration = 1200;
  const start = performance.now();
  function step(now) {
    const p = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - p, 4);
    el.textContent = Math.round(ease * target) + suffix;
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const statObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('[data-val]').forEach(el => countUp(el));
      statObs.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.hero-stats').forEach(el => statObs.observe(el));

/* ──────────────────────────────────────────────────
   8. PROJECT CARD GLOW ON MOUSE MOVE
────────────────────────────────────────────────── */
document.querySelectorAll('.proj-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', ((e.clientX - r.left) / r.width  * 100).toFixed(1) + '%');
    card.style.setProperty('--my', ((e.clientY - r.top)  / r.height * 100).toFixed(1) + '%');
  });
});

/* ──────────────────────────────────────────────────
   9. NAV ACTIVE LINK HIGHLIGHT
────────────────────────────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navAs    = document.querySelectorAll('.nav-links a');

const navObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navAs.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-30% 0px -65% 0px' });

sections.forEach(s => navObs.observe(s));

/* ──────────────────────────────────────────────────
   10. SMOOTH SCROLL
────────────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

/* ──────────────────────────────────────────────────
   11. BACK TO TOP BUTTON
────────────────────────────────────────────────── */
const backTop = document.querySelector('.back-top');
window.addEventListener('scroll', () => {
  backTop.classList.toggle('visible', window.scrollY > 600);
});
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ──────────────────────────────────────────────────
   12. SKILL FILTER TABS
────────────────────────────────────────────────── */
document.querySelectorAll('.skill-cat-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.skill-cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.cat;
    document.querySelectorAll('.skill-card').forEach(card => {
      const show = cat === 'all' || card.dataset.cat === cat;
      card.style.opacity    = show ? '1' : '0.2';
      card.style.transform  = show ? '' : 'scale(0.95)';
      card.style.pointerEvents = show ? '' : 'none';
    });
  });
});
