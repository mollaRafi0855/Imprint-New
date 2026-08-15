/* ============================================
   IMPRINT PRINTS — Main JavaScript
   Premium Minimal Printing Service Website
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMegaMenu();
  initMobileNav();
  initScrollReveal();
  initFAQ();
  initPricingTabs();
  initSmoothScroll();
  initPageTransitions();
  initScrollProgressBar();
  init3DTiltAndSpotlight();
  initCurtainAndMaskReveals();
  initInteractiveProcess();
  initCustomCursor();
  initTypewriterEffect();
  initAntigravityParticleCanvas();
});

/* ---------- Header Scroll Effect ---------- */
function initHeader() {
  const header = document.querySelector('.header');
  if (!header) return;

  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;

    if (currentScroll > 10) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }

    lastScroll = currentScroll;
  }, { passive: true });
}

/* ---------- Top Scroll Progress Bar ---------- */
function initScrollProgressBar() {
  let progress = document.getElementById('scroll-progress');
  if (!progress) {
    progress = document.createElement('div');
    progress.id = 'scroll-progress';
    document.body.prepend(progress);
  }

  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight > 0) {
      const percentage = (window.scrollY / totalHeight) * 100;
      progress.style.width = percentage + '%';
    }
  }, { passive: true });
}

/* ---------- Mega Menu ---------- */
function initMegaMenu() {
  const trigger = document.querySelector('.header__nav-link--services');
  const megaMenu = document.querySelector('.mega-menu');
  const overlay = document.querySelector('.mega-menu-overlay');

  if (!trigger || !megaMenu) return;

  let isOpen = false;
  let closeTimeout;

  function openMenu() {
    clearTimeout(closeTimeout);
    isOpen = true;
    megaMenu.classList.add('open');
    if (overlay) overlay.classList.add('open');
    trigger.classList.add('active');
    trigger.setAttribute('aria-expanded', 'true');
  }

  function closeMenu() {
    isOpen = false;
    megaMenu.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
    trigger.classList.remove('active');
    trigger.setAttribute('aria-expanded', 'false');
  }

  function delayedClose() {
    closeTimeout = setTimeout(closeMenu, 200);
  }

  // Click toggle
  trigger.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Hover behavior on desktop
  if (window.matchMedia('(hover: hover)').matches) {
    trigger.addEventListener('mouseenter', openMenu);
    trigger.addEventListener('mouseleave', delayedClose);
    megaMenu.addEventListener('mouseenter', () => clearTimeout(closeTimeout));
    megaMenu.addEventListener('mouseleave', delayedClose);
  }

  // Click overlay to close
  if (overlay) {
    overlay.addEventListener('click', closeMenu);
  }

  // Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) {
      closeMenu();
      trigger.focus();
    }
  });

  // Close when clicking outside
  document.addEventListener('click', (e) => {
    if (isOpen && !megaMenu.contains(e.target) && !trigger.contains(e.target)) {
      closeMenu();
    }
  });

  // Close mega menu links after click
  const megaLinks = megaMenu.querySelectorAll('a');
  megaLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });
}

/* ---------- Mobile Navigation ---------- */
function initMobileNav() {
  const toggle = document.querySelector('.header__mobile-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const body = document.body;

  if (!toggle || !mobileNav) return;

  toggle.addEventListener('click', () => {
    const isOpen = mobileNav.classList.contains('open');

    if (isOpen) {
      mobileNav.classList.remove('open');
      toggle.classList.remove('mobile-open');
      body.style.overflow = '';
      toggle.setAttribute('aria-expanded', 'false');
    } else {
      mobileNav.classList.add('open');
      toggle.classList.add('mobile-open');
      body.style.overflow = 'hidden';
      toggle.setAttribute('aria-expanded', 'true');
    }
  });

  // Mobile accordion
  const accordionTriggers = document.querySelectorAll('.mobile-nav__accordion-trigger');
  accordionTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const subMenu = trigger.nextElementSibling;
      const isOpen = subMenu.classList.contains('open');

      // Close all
      document.querySelectorAll('.mobile-nav__sub-menu').forEach(sm => {
        sm.classList.remove('open');
      });
      document.querySelectorAll('.mobile-nav__accordion-trigger').forEach(t => {
        t.classList.remove('active');
      });

      if (!isOpen) {
        subMenu.classList.add('open');
        trigger.classList.add('active');
      }
    });
  });

  // Close mobile nav on link click
  const mobileLinks = mobileNav.querySelectorAll('a');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      toggle.classList.remove('mobile-open');
      body.style.overflow = '';
    });
  });
}

/* ---------- Scroll Reveal ---------- */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-zoom');
  if (!reveals.length) return;

  // Check for reduced motion preference
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    reveals.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  });

  reveals.forEach(el => observer.observe(el));
}

/* ---------- FAQ Accordion ---------- */
function initFAQ() {
  const items = document.querySelectorAll('.faq-item');

  items.forEach(item => {
    const question = item.querySelector('.faq-item__question');

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');

      // Close all other items
      items.forEach(other => {
        if (other !== item) {
          other.classList.remove('active');
          other.querySelector('.faq-item__question').setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle current
      if (isOpen) {
        item.classList.remove('active');
        question.setAttribute('aria-expanded', 'false');
      } else {
        item.classList.add('active');
        question.setAttribute('aria-expanded', 'true');
      }
    });

    // Keyboard
    question.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        question.click();
      }
    });
  });
}

/* ---------- Pricing Tabs ---------- */
function initPricingTabs() {
  const tabs = document.querySelectorAll('.pricing-tab');
  const panels = document.querySelectorAll('.pricing-panel');

  if (!tabs.length || !panels.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-tab');

      // Update tabs
      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      // Update panels
      panels.forEach(panel => {
        panel.classList.remove('active');
        if (panel.getAttribute('data-panel') === target) {
          panel.classList.add('active');
        }
      });
    });

    // Keyboard navigation for tabs
    tab.addEventListener('keydown', (e) => {
      const tabsArr = Array.from(tabs);
      const currentIndex = tabsArr.indexOf(tab);
      let targetIndex;

      if (e.key === 'ArrowRight') {
        targetIndex = (currentIndex + 1) % tabsArr.length;
      } else if (e.key === 'ArrowLeft') {
        targetIndex = (currentIndex - 1 + tabsArr.length) % tabsArr.length;
      }

      if (targetIndex !== undefined) {
        e.preventDefault();
        tabsArr[targetIndex].focus();
        tabsArr[targetIndex].click();
      }
    });
  });
}

/* ---------- Smooth Scroll ---------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

/* ---------- Page Link Exit Transition ---------- */
function initPageTransitions() {
  const internalLinks = document.querySelectorAll('a[href]:not([href^="#"]):not([target="_blank"]):not([href^="mailto:"]):not([href^="tel:"]):not([href^="javascript:"])');

  internalLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || href === '#' || e.ctrlKey || e.metaKey) return;

      e.preventDefault();
      document.body.style.opacity = '0';
      document.body.style.transform = 'translateY(-4px)';
      document.body.style.transition = 'opacity 0.35s ease-out, transform 0.35s ease-out';

      setTimeout(() => {
        window.location.href = href;
      }, 340);
    });
  });
}

/* ---------- Dribbble-Style 3D Tilt & Mouse Spotlight ---------- */
function init3DTiltAndSpotlight() {
  const cards = document.querySelectorAll('.service-card, .other-card, .value-card, .pricing-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);

      // Gentle 3D Tilt Effect
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;

      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
      card.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
    });

    card.addEventListener('mouseenter', () => {
      card.style.transition = 'none';
    });
  });
}

/* ---------- Curtain Clip-Path & Mask Reveals ---------- */
function initCurtainAndMaskReveals() {
  const curtainElements = document.querySelectorAll('.curtain-reveal, .reveal-mask');
  if (!curtainElements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -30px 0px'
  });

  curtainElements.forEach(el => observer.observe(el));
}

/* ---------- Interactive Process Timeline (How It Works) ---------- */
function initInteractiveProcess() {
  const steps = document.querySelectorAll('.process-step');
  const lineFill = document.getElementById('process-line-fill');
  const badge = document.getElementById('process-showcase-badge');
  const title = document.getElementById('process-showcase-title');
  const desc = document.getElementById('process-showcase-desc');
  const action = document.getElementById('process-showcase-action');

  if (!steps.length || !lineFill) return;

  const stepDetails = {
    1: {
      badge: 'Step 1 of 4',
      title: '01. Explore Printing & Binding Options',
      desc: 'Browse through our full catalog of academic document printing, thesis hardcover binding, posters, banners, and custom printing services.',
      action: '<a href="services.html" class="btn btn--primary btn--sm">Browse Services Catalog →</a>'
    },
    2: {
      badge: 'Step 2 of 4',
      title: '02. Contact Us on WhatsApp or Facebook',
      desc: 'Reach out to Imprint Prints instantly. No registration or login forms required. Send us a message directly via WhatsApp or Facebook Messenger.',
      action: '<a href="https://wa.me/8801741706969?text=Hello%20Imprint%20Prints%2C%20I%20would%20like%20to%20place%20a%20printing%20order." class="btn btn--whatsapp btn--sm" target="_blank" rel="noopener noreferrer">Chat on WhatsApp Now →</a>'
    },
    3: {
      badge: 'Step 3 of 4',
      title: '03. Share Files & Printing Requirements',
      desc: 'Attach your PDF document, specify color/B&W style, paper GSM preference, and binding choice directly in the chat window.',
      action: '<a href="academic-printing.html#guidelines" class="btn btn--primary btn--sm">View Submission Guidelines →</a>'
    },
    4: {
      badge: 'Step 4 of 4',
      title: '04. Order Confirmation & Fast Delivery',
      desc: 'Our team verifies your requirements, provides instant pricing confirmation, and delivers crisp printed documents right to your doorstep anywhere in Bangladesh.',
      action: '<div style="display: flex; gap: 12px; flex-wrap: wrap;"><a href="https://wa.me/8801741706969?text=Hello%20Imprint%20Prints%2C%20I%20would%20like%20to%20place%20an%20order." class="btn btn--whatsapp btn--sm" target="_blank" rel="noopener noreferrer">Chat on WhatsApp →</a><a href="https://www.facebook.com/imprint.prints03" class="btn btn--facebook btn--sm" target="_blank" rel="noopener noreferrer">Message on Facebook →</a></div>'
    }
  };

  let currentStep = 1;
  let autoCycleTimer = null;

  function setActiveStep(stepNum) {
    currentStep = parseInt(stepNum, 10);

    steps.forEach(s => {
      const num = parseInt(s.dataset.step, 10);
      s.classList.toggle('active', num === currentStep);
    });

    const fillPercent = ((currentStep - 1) / (steps.length - 1)) * 100;
    lineFill.style.width = `${fillPercent}%`;

    const details = stepDetails[currentStep];
    if (details && badge && title && desc && action) {
      badge.textContent = details.badge;
      title.textContent = details.title;
      desc.textContent = details.desc;
      action.innerHTML = details.action;
    }
  }

  steps.forEach(step => {
    step.addEventListener('click', () => {
      stopAutoCycle();
      setActiveStep(step.dataset.step);
    });
    step.addEventListener('mouseenter', () => {
      stopAutoCycle();
      setActiveStep(step.dataset.step);
    });
  });

  function startAutoCycle() {
    autoCycleTimer = setInterval(() => {
      let nextStep = currentStep + 1;
      if (nextStep > 4) nextStep = 1;
      setActiveStep(nextStep);
    }, 5500);
  }

  function stopAutoCycle() {
    if (autoCycleTimer) {
      clearInterval(autoCycleTimer);
      autoCycleTimer = null;
    }
  }

  setActiveStep(1);
  startAutoCycle();
}

/* ---------- Custom Glowing Blue Dot Cursor Follower ---------- */
function initCustomCursor() {
  if (window.matchMedia('(max-width: 960px)').matches) return;

  let cursor = document.getElementById('custom-cursor');
  if (!cursor) {
    cursor = document.createElement('div');
    cursor.id = 'custom-cursor';
    document.body.appendChild(cursor);
  }

  window.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    cursor.style.opacity = '1';
  });

  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
  });

  const hoverTargets = document.querySelectorAll('a, button, .pricing-card, .service-card, .other-card, .pricing-tab, .process-step, input, select');
  hoverTargets.forEach(target => {
    target.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    target.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
}

/* ---------- Google Antigravity-Style Dynamic Typewriter ---------- */
function initTypewriterEffect() {
  const target = document.getElementById('hero-typewriter');
  if (!target) return;

  const words = [
    'Without Stress.',
    'Assignments.',
    'Thesis Books.',
    'Class Notes.',
    'Project Reports.'
  ];

  let wordIndex = 0;
  let charIndex = words[0].length;
  let isDeleting = true;
  let typingSpeed = 50;

  const cursorHTML = '<span class="typewriter-cursor">|</span>';

  function typeLoop() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
      target.innerHTML = currentWord.substring(0, charIndex - 1) + cursorHTML;
      charIndex--;
      typingSpeed = 30;
    } else {
      target.innerHTML = currentWord.substring(0, charIndex + 1) + cursorHTML;
      charIndex++;
      typingSpeed = 65;
    }

    if (!isDeleting && charIndex === currentWord.length) {
      typingSpeed = 2800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typingSpeed = 350;
    }

    setTimeout(typeLoop, typingSpeed);
  }

  setTimeout(typeLoop, 1800);
}

/* ---------- Google Antigravity Interactive Particle Canvas ---------- */
function initAntigravityParticleCanvas() {
  const canvases = document.querySelectorAll('#antigravity-canvas, .antigravity-canvas');
  if (!canvases.length) return;

  canvases.forEach(canvas => {
    const heroSection = canvas.closest('.hero, .page-hero') || canvas.parentElement;
    const ctx = canvas.getContext('2d');
    let width, height;

    function resize() {
      width = heroSection ? heroSection.clientWidth : window.innerWidth;
      height = heroSection ? heroSection.clientHeight : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    }

    resize();
    window.addEventListener('resize', resize);

    const colors = [
      'rgba(0, 102, 204, 0.85)',
      'rgba(0, 198, 255, 0.85)',
      'rgba(88, 86, 214, 0.8)',
      'rgba(255, 149, 0, 0.75)',
      'rgba(255, 45, 85, 0.7)'
    ];

    const particleCount = Math.min(Math.floor((width * height) / 9000), 140);
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2.2 + 1.2,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        angle: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.015 + 0.005
      });
    }

    let mouse = { x: -1000, y: -1000, active: false };

    if (heroSection) {
      heroSection.addEventListener('mousemove', (e) => {
        const rect = heroSection.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
        mouse.active = true;
      });

      heroSection.addEventListener('mouseleave', () => {
        mouse.active = false;
      });
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.angle += p.speed;
        p.x += Math.cos(p.angle) * 0.35 + p.vx;
        p.y += Math.sin(p.angle) * 0.35 + p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 180;

          if (dist < maxDist) {
            const force = (1 - dist / maxDist) * 35;
            const angle = Math.atan2(dy, dx);
            p.x += Math.cos(angle) * force * 0.1;
            p.y += Math.sin(angle) * force * 0.1;

            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = p.color;
            ctx.globalAlpha = (1 - dist / maxDist) * 0.3;
            ctx.lineWidth = 0.8;
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      requestAnimationFrame(animate);
    }

    animate();
  });
}
