/* ============================================================
   DOSE OF BEAUTY MED SPA — Script
   Digital Rush Studios
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initScrollProgress();
  initCustomCursor();
  initHeader();
  initMobileMenu();
  initReveal();
  initBeforeAfterSlider();
  initStatsCounter();
  initSmoothScroll();
  initContactForm();
  initLogoFallback();
});

/* ── Scroll Progress Bar ── */
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const scrolled  = window.scrollY;
    const total     = document.documentElement.scrollHeight - window.innerHeight;
    const pct       = total > 0 ? (scrolled / total) * 100 : 0;
    bar.style.width = `${pct}%`;
  }, { passive: true });
}

/* ── Custom Cursor ── */
function initCustomCursor() {
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;
  let raf;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
  }, { passive: true });

  (function animateRing() {
    ringX += (mouseX - ringX) * 0.1;
    ringY += (mouseY - ringY) * 0.1;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    raf = requestAnimationFrame(animateRing);
  })();

  const hoverTargets = 'a, button, .service-card, .special-card, .testimonial, .why-feat, .suite-benefit';
  document.querySelectorAll(hoverTargets).forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('cursor-ring--active'));
    el.addEventListener('mouseleave', () => ring.classList.remove('cursor-ring--active'));
  });

  document.addEventListener('mouseleave', () => {
    dot.style.opacity  = '0';
    ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity  = '1';
    ring.style.opacity = '0.7';
  });
}

/* ── Sticky Header ── */
function initHeader() {
  const header = document.getElementById('header');
  if (!header) return;

  function update() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  update();
  window.addEventListener('scroll', update, { passive: true });
}

/* ── Mobile Menu ── */
function initMobileMenu() {
  const toggle  = document.getElementById('menuToggle');
  const close   = document.getElementById('menuClose');
  const nav     = document.getElementById('mobileNav');
  const overlay = document.getElementById('navOverlay');
  if (!toggle || !nav) return;

  function open() {
    nav.classList.add('open');
    overlay.classList.add('visible');
    toggle.classList.add('active');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    nav.classList.remove('open');
    overlay.classList.remove('visible');
    toggle.classList.remove('active');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  toggle.addEventListener('click', open);
  close?.addEventListener('click', closeMenu);
  overlay.addEventListener('click', closeMenu);

  nav.querySelectorAll('.mobile-nav__link, .mobile-nav__cta').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMenu();
  });
}

/* ── Scroll Reveal ── */
function initReveal() {
  const elements = document.querySelectorAll('.reveal, .reveal-delay-1, .reveal-delay-2, .reveal-delay-3');
  if (!elements.length) return;

  // Immediately show elements already in the viewport — no transition delay
  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 40 && rect.bottom > -40) {
      el.style.transition = 'none';
      el.classList.add('visible');
      // Re-enable transitions after next paint so scroll reveals still animate
      requestAnimationFrame(() => requestAnimationFrame(() => { el.style.transition = ''; }));
    }
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -30px 0px'
  });

  elements.forEach(el => {
    if (!el.classList.contains('visible')) observer.observe(el);
  });
}

/* ── Before/After Slider ── */
function initBeforeAfterSlider() {
  const slider    = document.getElementById('baSlider');
  const handle    = document.getElementById('baHandle');
  const beforePane = document.getElementById('baBeforePane');
  if (!slider || !handle || !beforePane) return;

  let isDragging = false;
  let currentPct = 50;

  function setPosition(pct) {
    currentPct = Math.max(2, Math.min(98, pct));
    handle.style.left         = `${currentPct}%`;
    beforePane.style.clipPath = `inset(0 ${100 - currentPct}% 0 0)`;
  }
  setPosition(50);

  function getPercent(clientX) {
    const rect = slider.getBoundingClientRect();
    return ((clientX - rect.left) / rect.width) * 100;
  }

  handle.addEventListener('mousedown', e => {
    isDragging = true;
    e.preventDefault();
  });
  document.addEventListener('mousemove', e => {
    if (isDragging) setPosition(getPercent(e.clientX));
  });
  document.addEventListener('mouseup', () => { isDragging = false; });

  handle.addEventListener('touchstart', e => {
    isDragging = true;
    e.preventDefault();
  }, { passive: false });
  document.addEventListener('touchmove', e => {
    if (isDragging && e.touches[0]) {
      setPosition(getPercent(e.touches[0].clientX));
    }
  }, { passive: true });
  document.addEventListener('touchend', () => { isDragging = false; });

  // Click to jump
  slider.addEventListener('click', e => {
    if (!isDragging) setPosition(getPercent(e.clientX));
  });
}

/* ── Stats Counter ── */
function initStatsCounter() {
  const counters = document.querySelectorAll('.count');
  if (!counters.length) return;

  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el      = entry.target;
      const target  = parseInt(el.dataset.target, 10);
      const duration = 2000;
      const start   = performance.now();

      function tick(now) {
        const elapsed  = now - start;
        const progress = Math.min(elapsed / duration, 1);
        el.textContent = Math.floor(easeOutCubic(progress) * target);
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = target;
      }
      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

/* ── Smooth Scroll ── */
function initSmoothScroll() {
  const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'), 10) || 80;

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const id = link.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - navH - 8;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ── Contact Form ── */
function initContactForm() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Sending...';
    btn.disabled    = true;

    // Simulate submission — replace with real handler
    setTimeout(() => {
      form.querySelectorAll('input, select, textarea').forEach(el => el.value = '');
      btn.style.display = 'none';
      if (success) success.classList.add('visible');
    }, 1400);
  });
}

/* ── Logo Fallback ── */
function initLogoFallback() {
  // If logo image is missing, show the styled text version
  const logoImg = document.getElementById('headerLogoImg');
  if (logoImg && !logoImg.complete) {
    logoImg.addEventListener('error', () => {
      logoImg.style.display = 'none';
      const textLogo = document.getElementById('headerLogoText');
      if (textLogo) textLogo.style.display = 'flex';
    });
  }

  // Footer logos same approach
  document.querySelectorAll('.footer__logo-img').forEach(img => {
    img.addEventListener('error', function() {
      this.style.display = 'none';
      const txt = this.nextElementSibling;
      if (txt) txt.style.display = 'flex';
    });
  });
}
