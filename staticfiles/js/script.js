/**
 * DealSpot – Main JavaScript
 * Handles: Sticky Navbar · Countdown Timer · Scroll Reveal · Subscribe · Mobile Menu
 */

(function () {
  'use strict';

  /* ── NAVBAR ─────────────────────────────────── */
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      navToggle.classList.toggle('active');
    });

    // Close menu when a link inside it is clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.classList.remove('active');
      });
    });

    // Close menu on outside click
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target)) {
        navLinks.classList.remove('open');
        navToggle.classList.remove('active');
      }
    });
  }

  /* ── COUNTDOWN TIMER ────────────────────────── */
  function initCountdown() {
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    if (!hoursEl || !minutesEl || !secondsEl) return;

    // Target: 11 hours, 58 minutes from now
    let totalSeconds = 11 * 3600 + 58 * 60 + 47;

    function pad(n) {
      return String(n).padStart(2, '0');
    }

    function animateChange(el, newVal) {
      if (el.textContent !== newVal) {
        el.style.transform = 'translateY(-100%)';
        el.style.opacity = '0';
        el.style.transition = 'transform 0.2s ease, opacity 0.2s ease';
        setTimeout(() => {
          el.textContent = newVal;
          el.style.transform = 'translateY(100%)';
          setTimeout(() => {
            el.style.transform = 'translateY(0)';
            el.style.opacity = '1';
          }, 10);
        }, 200);
      }
    }

    function tick() {
      if (totalSeconds <= 0) {
        hoursEl.textContent = '00';
        minutesEl.textContent = '00';
        secondsEl.textContent = '00';
        return;
      }

      const h = Math.floor(totalSeconds / 3600);
      const m = Math.floor((totalSeconds % 3600) / 60);
      const s = totalSeconds % 60;

      animateChange(hoursEl, pad(h));
      animateChange(minutesEl, pad(m));
      animateChange(secondsEl, pad(s));

      totalSeconds--;
    }

    tick(); // instant first render
    setInterval(tick, 1000);
  }

  initCountdown();

  /* ── SCROLL REVEAL ──────────────────────────── */
  function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          // Stagger children in grids
          const delay = entry.target.style.transitionDelay || '0ms';
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, parseInt(delay));
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    // Add staggered delays to grid children
    document.querySelectorAll('.products-grid, .deals-grid, .testimonials-grid').forEach(grid => {
      Array.from(grid.children).forEach((child, i) => {
        child.style.transitionDelay = `${i * 80}ms`;
      });
    });

    elements.forEach(el => observer.observe(el));
  }

  initScrollReveal();

  /* ── SUBSCRIBE HANDLER ──────────────────────── */
  window.handleSubscribe = function () {
    const input = document.getElementById('subscribeEmail');
    if (!input) return;

    const email = input.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
      showToast('Please enter your email address.', 'error');
      input.focus();
      return;
    }
    if (!emailRegex.test(email)) {
      showToast('Please enter a valid email address.', 'error');
      input.focus();
      return;
    }

    // Simulate subscription success
    showToast('🎉 You\'re subscribed! Check your inbox for a confirmation.', 'success');
    input.value = '';
  };

  /* ── TOAST NOTIFICATIONS ────────────────────── */
  function showToast(message, type = 'success') {
    // Remove existing toasts
    document.querySelectorAll('.toast').forEach(t => t.remove());

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);

    // Inject toast styles if not present
    if (!document.getElementById('toast-styles')) {
      const style = document.createElement('style');
      style.id = 'toast-styles';
      style.textContent = `
        .toast {
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          padding: 1rem 1.5rem;
          border-radius: 12px;
          font-family: 'Inter', sans-serif;
          font-size: 0.93rem;
          font-weight: 500;
          z-index: 9999;
          animation: toastIn 0.35s ease forwards;
          max-width: 360px;
          line-height: 1.5;
          box-shadow: 0 8px 32px rgba(0,0,0,0.5);
        }
        .toast-success {
          background: rgba(34,197,94,0.15);
          border: 1px solid rgba(34,197,94,0.4);
          color: #86efac;
        }
        .toast-error {
          background: rgba(239,68,68,0.15);
          border: 1px solid rgba(239,68,68,0.4);
          color: #fca5a5;
        }
        @keyframes toastIn {
          from { opacity:0; transform:translateY(20px); }
          to   { opacity:1; transform:translateY(0); }
        }
      `;
      document.head.appendChild(style);
    }

    setTimeout(() => {
      toast.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(20px)';
      setTimeout(() => toast.remove(), 400);
    }, 3500);
  }

  /* ── SMOOTH SCROLL for anchor links ────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80; // navbar height
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ── SKELETON LOADING ───────────────────────── */
  // Cards start hidden and skeleton pulses until images load
  function initSkeletonLoading() {
    const images = document.querySelectorAll('.card-img');
    images.forEach(img => {
      if (!img.complete) {
        img.closest('.card-image-wrap')?.classList.add('skeleton');
        img.addEventListener('load', () => {
          img.closest('.card-image-wrap')?.classList.remove('skeleton');
        });
      }
    });
  }

  // Inject skeleton styles
  const skeletonStyles = document.createElement('style');
  skeletonStyles.textContent = `
    .skeleton {
      background: linear-gradient(90deg, #141a2e 25%, #1e2a45 50%, #141a2e 75%);
      background-size: 200% 100%;
      animation: shimmer 1.5s infinite;
    }
    @keyframes shimmer {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }
  `;
  document.head.appendChild(skeletonStyles);

  initSkeletonLoading();

  /* ── PRODUCT CARD TILT EFFECT ───────────────── */
  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-6px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

})();
