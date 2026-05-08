/* ============================================================
   MALAK PORTFOLIO — PREMIUM JS
   ============================================================ */

/* ── PARTICLE CANVAS ───────────────────────────────────────── */
(function () {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const COLORS = ['rgba(56,191,255,', 'rgba(29,108,245,', 'rgba(13,228,255,'];

  function Particle() {
    this.reset = function () {
      this.x    = Math.random() * W;
      this.y    = Math.random() * H;
      this.r    = Math.random() * 1.5 + 0.3;
      this.vx   = (Math.random() - 0.5) * 0.3;
      this.vy   = -Math.random() * 0.5 - 0.1;
      this.alpha = Math.random() * 0.5 + 0.1;
      this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
    };
    this.reset();
  }

  for (let i = 0; i < 80; i++) {
    particles.push(new Particle());
  }

  function tick() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      p.x  += p.vx;
      p.y  += p.vy;
      if (p.y < -5 || p.x < -5 || p.x > W + 5) p.reset();

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + p.alpha + ')';
      ctx.fill();
    });
    requestAnimationFrame(tick);
  }
  tick();
})();

/* ── CUSTOM CURSOR ─────────────────────────────────────────── */
const cursorDot  = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');

let mouseX = 0, mouseY = 0;
let ringX  = 0, ringY  = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top  = mouseY + 'px';
});

// Smooth ring follow
function animateCursor() {
  ringX += (mouseX - ringX) * 0.14;
  ringY += (mouseY - ringY) * 0.14;

  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top  = ringY + 'px';

  requestAnimationFrame(animateCursor);
}
animateCursor();

document.addEventListener('mouseleave', () => {
  cursorDot.style.opacity  = '0';
  cursorRing.style.opacity = '0';
});
document.addEventListener('mouseenter', () => {
  cursorDot.style.opacity  = '1';
  cursorRing.style.opacity = '1';
});

/* ── NAV: SCROLL & MOBILE ──────────────────────────────────── */
const nav       = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');
const allNavLinks = document.querySelectorAll('.nav-link');
const sections    = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // Sticky style
  if (window.scrollY > 50) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }

  // Active nav link
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 200;
    if (window.scrollY >= top) {
      current = section.getAttribute('id');
    }
  });

  allNavLinks.forEach(link => {
    link.classList.remove('active-link');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active-link');
    }
  });
});

// Mobile toggle
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = navToggle.querySelectorAll('span');
  navLinks.classList.contains('open')
    ? (spans[0].style.transform = 'rotate(45deg) translate(5px,5px)',
       spans[1].style.opacity   = '0',
       spans[2].style.transform = 'rotate(-45deg) translate(5px,-5px)')
    : (spans[0].style.transform = '',
       spans[1].style.opacity   = '',
       spans[2].style.transform = '');
});

// Close on link click
allNavLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.querySelectorAll('span').forEach(s => {
      s.style.transform = '';
      s.style.opacity   = '';
    });
  });
});

/* ── REVEAL ON SCROLL ──────────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger children
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('active');
        }, delay);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
);

revealEls.forEach((el, i) => {
  revealObserver.observe(el);
});

/* ── HERO PARALLAX ─────────────────────────────────────────── */
const heroVisual = document.querySelector('.hero-visual');

document.addEventListener('mousemove', (e) => {
  if (!heroVisual) return;
  const x = (window.innerWidth  / 2 - e.clientX) / 50;
  const y = (window.innerHeight / 2 - e.clientY) / 50;
  heroVisual.style.transform = `translate(${x}px, ${y}px)`;
});

/* ── LIGHTBOX ──────────────────────────────────────────────── */
const lightbox      = document.getElementById('lightbox');
const lightboxImg   = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

function openLightbox(src) {
  lightboxImg.src = src;
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox || e.target === lightboxClose) {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
});

/* ── ARC CAROUSEL ──────────────────────────────────────────── */
function setupArcCarousel(carousel) {
  const cards   = Array.from(carousel.querySelectorAll('.arc-card'));
  const prevBtn = carousel.querySelector('.prev');
  const nextBtn = carousel.querySelector('.next');
  const total   = cards.length;
  let current   = 0;

  function render() {
    const isMobile = window.innerWidth < 640;
    const isTablet = window.innerWidth < 960;

    const gap = isMobile ? 110 : isTablet ? 145 : 190;

    cards.forEach((card, index) => {
      let offset = index - current;
      if (offset >  total / 2) offset -= total;
      if (offset < -total / 2) offset += total;

      const abs = Math.abs(offset);

      if (abs > 3) {
        card.style.opacity       = '0';
        card.style.pointerEvents = 'none';
        return;
      }

      const x       = offset * gap;
      const y       = abs * 30;
      const scale   = 1 - abs * 0.13;
      const rotate  = offset * -7;
      const opacity = 1 - abs * 0.22;

      card.style.opacity       = opacity;
      card.style.pointerEvents = 'auto';
      card.style.zIndex        = 20 - abs;
      card.style.filter        = `blur(${abs * 0.4}px)`;
      card.style.transform     = `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${rotate}deg) scale(${scale})`;

      card.classList.toggle('is-active', offset === 0);
    });
  }

  prevBtn.addEventListener('click', () => {
    current = (current - 1 + total) % total;
    render();
  });

  nextBtn.addEventListener('click', () => {
    current = (current + 1) % total;
    render();
  });

  cards.forEach((card, index) => {
    card.addEventListener('click', () => {
      if (index === current) {
        const img = card.querySelector('img');
        if (img) openLightbox(img.src);
      } else {
        current = index;
        render();
      }
    });
  });

  render();
  window.addEventListener('resize', render);
}

document.querySelectorAll('[data-carousel]').forEach(setupArcCarousel);

/* ── CERTIFICATE CAROUSEL ──────────────────────────────────── */
(function () {
  const track    = document.getElementById('certTrack');
  const prevBtn  = document.getElementById('certPrev');
  const nextBtn  = document.getElementById('certNext');

  if (!track || !prevBtn || !nextBtn) return;

  const items    = Array.from(track.children);
  let   index    = 0;

  function getVisible() {
    return window.innerWidth < 600 ? 1 : window.innerWidth < 900 ? 2 : 3;
  }

  function update() {
    const itemWidth = items[0].offsetWidth + 20; // gap
    track.style.transform = `translateX(-${index * itemWidth}px)`;

    prevBtn.style.opacity      = index === 0 ? '0.3' : '1';
    prevBtn.style.pointerEvents = index === 0 ? 'none' : 'auto';
    const maxIndex = Math.max(0, items.length - getVisible());
    nextBtn.style.opacity       = index >= maxIndex ? '0.3' : '1';
    nextBtn.style.pointerEvents = index >= maxIndex ? 'none' : 'auto';
  }

  prevBtn.addEventListener('click', () => {
    if (index > 0) { index--; update(); }
  });

  nextBtn.addEventListener('click', () => {
    const maxIndex = Math.max(0, items.length - getVisible());
    if (index < maxIndex) { index++; update(); }
  });

  // Drag / swipe
  let startX = 0, isDragging = false;
  track.addEventListener('pointerdown',  e => { startX = e.clientX; isDragging = true; track.style.transition = 'none'; });
  track.addEventListener('pointerup',    e => {
    if (!isDragging) return;
    isDragging = false;
    track.style.transition = '';
    const diff = startX - e.clientX;
    if (diff > 50)  nextBtn.click();
    if (diff < -50) prevBtn.click();
    else update();
  });
  track.addEventListener('pointercancel', () => { isDragging = false; track.style.transition = ''; update(); });

  window.addEventListener('resize', update);
  update();
})();

/* ── SMOOTH SCROLL for all anchor links ────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

/* ── STAGGERED REVEAL for skill cards ──────────────────────── */
const skillCards = document.querySelectorAll('.skill-card');
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const cards = entry.target.querySelectorAll('.skill-card');
      cards.forEach((card, i) => {
        setTimeout(() => {
          card.style.opacity   = '1';
          card.style.transform = 'translateY(0)';
        }, i * 100);
      });
    }
  });
}, { threshold: 0.1 });

const skillsGrid = document.querySelector('.skills-grid');
if (skillsGrid) {
  skillCards.forEach(card => {
    card.style.opacity   = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });
  skillObserver.observe(skillsGrid);
}

/* ── CERT ITEMS stagger ────────────────────────────────────── */
const certItems = document.querySelectorAll('.cert-item');
const certObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      certItems.forEach((item, i) => {
        setTimeout(() => {
          item.style.opacity   = '1';
          item.style.transform = 'translateY(0)';
        }, i * 80);
      });
    }
  });
}, { threshold: 0.1 });

certItems.forEach(item => {
  item.style.opacity   = '0';
  item.style.transform = 'translateY(20px)';
  item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
});
if (document.getElementById('certTrack')) {
  certObserver.observe(document.getElementById('certTrack'));
}