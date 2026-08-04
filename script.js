/* ═══════════════════════════════════════════════════
   SHIVANSH KHANNA — Portfolio Scripts
   Scroll reveal, nav interactions, EM wave animation
   ═══════════════════════════════════════════════════ */

(function () {
  'use strict';

  // ── DOM References ──
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const backToTop = document.getElementById('backToTop');
  const circuitLeft = document.getElementById('circuitLeft');
  const circuitRight = document.getElementById('circuitRight');

  // ── Mobile Nav Overlay ──
  const overlay = document.createElement('div');
  overlay.classList.add('nav-overlay');
  document.body.appendChild(overlay);

  // ── Hamburger Toggle ──
  function toggleMenu() {
    const isOpen = hamburger.classList.toggle('open');
    navLinks.classList.toggle('open', isOpen);
    overlay.classList.toggle('active', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  function closeMenu() {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', toggleMenu);
  overlay.addEventListener('click', closeMenu);

  // Close mobile nav on link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // ── Navbar Scroll State ──
  let lastScroll = 0;
  function handleNavScroll() {
    const scrollY = window.scrollY;
    navbar.classList.toggle('scrolled', scrollY > 50);
    lastScroll = scrollY;
  }

  // ── Active Nav Link Tracking ──
  const sections = document.querySelectorAll('section[id]');
  function updateActiveLink() {
    const scrollPos = window.scrollY + window.innerHeight / 3;
    let currentId = '';
    sections.forEach(section => {
      if (section.offsetTop <= scrollPos) {
        currentId = section.getAttribute('id');
      }
    });
    navLinks.querySelectorAll('.nav-link').forEach(link => {
      link.classList.toggle(
        'active',
        link.getAttribute('href') === `#${currentId}`
      );
    });
  }

  // ── Scroll Reveal (Intersection Observer) ──
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach(el => revealObserver.observe(el));

  // ── Back to Top ──
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ── Circuit Scroll Rotation ──
  function rotateCircuits() {
    const scrollY = window.scrollY;
    const rotation = scrollY * 0.12; // degrees per pixel scrolled
    if (circuitLeft) {
      circuitLeft.style.transform = `translateY(-50%) rotate(${rotation}deg)`;
    }
    if (circuitRight) {
      circuitRight.style.transform = `translateY(-50%) rotate(${-rotation}deg)`;
    }
  }

  // ── Combined Scroll Handler (throttled via rAF) ──
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        handleNavScroll();
        updateActiveLink();
        rotateCircuits();
        ticking = false;
      });
      ticking = true;
    }
  });

  // Initial calls
  handleNavScroll();
  updateActiveLink();



  // ── Smooth Scroll for internal anchors ──
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
})();
