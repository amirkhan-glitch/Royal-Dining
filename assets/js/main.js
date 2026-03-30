/* ============================================================
   THE ROYAL DINING — Main JavaScript
   ============================================================ */

'use strict';

/* ---- Navbar Scroll Effect ---- */
(function () {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const onScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ---- Hero Background Ken-Burns Effect ---- */
(function () {
  const heroBg = document.getElementById('hero-bg');
  if (!heroBg) return;
  // Trigger scale animation after a short delay
  setTimeout(() => heroBg.classList.add('loaded'), 200);
})();

/* ---- Mobile Navigation ---- */
(function () {
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileNav    = document.getElementById('mobile-nav');
  const overlay      = document.getElementById('mobile-overlay');

  if (!hamburgerBtn || !mobileNav || !overlay) return;

  const openMenu = () => {
    mobileNav.classList.add('open');
    overlay.classList.add('open');
    hamburgerBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';

    // Animate hamburger → X
    const lines = hamburgerBtn.querySelectorAll('span');
    if (lines.length === 3) {
      lines[0].style.transform = 'translateY(7px) rotate(45deg)';
      lines[1].style.opacity   = '0';
      lines[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    }
  };

  const closeMenu = () => {
    mobileNav.classList.remove('open');
    overlay.classList.remove('open');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';

    const lines = hamburgerBtn.querySelectorAll('span');
    if (lines.length === 3) {
      lines[0].style.transform = '';
      lines[1].style.opacity   = '1';
      lines[2].style.transform = '';
    }
  };

  hamburgerBtn.addEventListener('click', () => {
    mobileNav.classList.contains('open') ? closeMenu() : openMenu();
  });

  overlay.addEventListener('click', closeMenu);

  // Close on mobile nav link click
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', closeMenu);
  });
})();

/* ---- Smooth Reveal on Scroll ---- */
(function () {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  const observerOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px',
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealEls.forEach(el => observer.observe(el));
})();

/* ---- Hero Stat Counter Animation ---- */
(function () {
  const statEls = document.querySelectorAll('.hero-stat-num[data-count]');
  if (!statEls.length) return;

  const animateCount = (el) => {
    const target     = parseFloat(el.dataset.count);
    const isDecimal  = target % 1 !== 0;
    const duration   = 1800;
    const startTime  = performance.now();

    const tick = (now) => {
      const elapsed  = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const ease     = 1 - Math.pow(1 - progress, 3);
      const current  = target * ease;
      el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  const heroSection = document.getElementById('hero');
  if (!heroSection) return;

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      // Small delay to let page settle
      setTimeout(() => statEls.forEach(animateCount), 600);
      observer.disconnect();
    }
  }, { threshold: 0.5 });

  observer.observe(heroSection);
})();

/* ---- Menu Tabs Filter ---- */
(function () {
  const tabs     = document.querySelectorAll('.menu-tab');
  const cards    = document.querySelectorAll('.menu-card');
  if (!tabs.length || !cards.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Update active tab
      tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      const category = tab.dataset.category;

      cards.forEach(card => {
        const cardCat = card.dataset.category;
        const show    = category === 'all' || cardCat === category;

        if (show) {
          card.style.display = '';
          requestAnimationFrame(() => {
            card.style.opacity   = '1';
            card.style.transform = '';
          });
        } else {
          card.style.opacity   = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            if (card.dataset.category !== category && category !== 'all') {
              card.style.display = 'none';
            }
          }, 300);
        }
      });
    });
  });
})();

/* ---- Smooth Scroll for all anchor links ---- */
(function () {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();

      const navHeight = document.getElementById('navbar')?.offsetHeight || 72;
      const top       = target.getBoundingClientRect().top + window.scrollY - navHeight - 8;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

/* ---- Active Nav Link Highlighting on Scroll ---- */
(function () {
  const sections = document.querySelectorAll('section[id], div[id="hero"]');
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-nav a');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          const href = link.getAttribute('href');
          if (href === `#${id}`) {
            link.style.color = 'var(--gold)';
          } else {
            link.style.color = '';
          }
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observer.observe(s));
})();

/* ---- Page Load: hero bg image pre-load & fade ---- */
(function () {
  const heroBg = document.getElementById('hero-bg');
  if (!heroBg) return;

  const img    = new Image();
  img.src      = 'assets/images/hero.png';
  img.onload   = () => {
    heroBg.style.opacity = '1';
  };
  heroBg.style.opacity = '0.6';
  heroBg.style.transition = 'opacity 0.8s ease';
})();

/* ---- Parallax on hero bg ---- */
(function () {
  const heroBg = document.getElementById('hero-bg');
  if (!heroBg) return;

  // Disable parallax on mobile for performance
  const isMobile = () => window.innerWidth < 768;

  window.addEventListener('scroll', () => {
    if (isMobile()) return;
    const scrolled = window.scrollY;
    heroBg.style.transform = `scale(1.05) translateY(${scrolled * 0.25}px)`;
  }, { passive: true });
})();

/* ---- Subtle card tilt effect on hover (desktop only) ---- */
(function () {
  if (window.innerWidth < 1024) return;

  document.querySelectorAll('.service-card, .testimonial-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect   = card.getBoundingClientRect();
      const x      = e.clientX - rect.left;
      const y      = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -4;
      const rotateY = ((x - centerX) / centerX) * 4;

      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();

/* ---- Open/Closed Status Badge ---- */
(function () {
  const statusEl = document.getElementById('cta-open-status');
  if (!statusEl) return;

  const now   = new Date();
  const hour  = now.getHours();
  const isOpen = hour >= 11 || hour < 2; // Open 11 AM to 2 AM

  if (!isOpen) {
    const dot = statusEl.querySelector('.dot');
    if (dot) {
      dot.style.background   = '#E53935';
      dot.style.boxShadow    = '0 0 8px #E53935';
      dot.style.animationName = 'none';
    }
    statusEl.innerHTML = statusEl.innerHTML.replace(
      "We're Open Every Day — 11:00 AM to 2:00 AM",
      "Currently Closed — Opens at 11:00 AM"
    );
  }
})();

/* ---- Testimonials track: duplicate support & pause on hover ---- */
(function () {
  // Already handled by CSS animation + hover pause
  // Extra: touch swipe support for mobile testimonials
  const track = document.getElementById('testimonials-track');
  if (!track) return;

  let startX   = 0;
  let scrollLeft = 0;
  let isDragging = false;

  track.addEventListener('touchstart', (e) => {
    startX     = e.touches[0].pageX;
    isDragging = true;
  }, { passive: true });

  track.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    // Natural CSS animation handles it, just provide interaction feel
  }, { passive: true });

  track.addEventListener('touchend', () => {
    isDragging = false;
  });
})();

/* ---- Lazy load images polyfill ---- */
(function () {
  if ('loading' in HTMLImageElement.prototype) return; // native support

  const lazyImages = document.querySelectorAll('img[loading="lazy"]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) img.src = img.dataset.src;
        observer.unobserve(img);
      }
    });
  });

  lazyImages.forEach(img => observer.observe(img));
})();
