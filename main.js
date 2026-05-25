/**
 * Chloe Zoey Portfolio - Interaction & Behavior Script
 * Contains: Header states, Mobile Menu, Project Filters, Scroll Observers, and Form validation
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- DOM Elements ---
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle-btn');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const contactForm = document.getElementById('portfolio-contact-form');
  const contactSubmit = document.getElementById('contact-submit');
  const toast = document.getElementById('toast-notification');
  const toastMessage = document.getElementById('toast-message');
  const scrollToTopBtn = document.getElementById('scroll-to-top');

  // ==========================================================================
  // 1. Navigation Header & Scroll-To-Top States
  // ==========================================================================
  const handleScrollEffects = () => {
    const scrollY = window.scrollY;

    // Header shrink and background transition
    if (scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll-To-Top button visibility
    if (scrollY > 500) {
      scrollToTopBtn.classList.add('visible');
    } else {
      scrollToTopBtn.classList.remove('visible');
    }
  };

  window.addEventListener('scroll', handleScrollEffects, { passive: true });
  // Initial run on load
  handleScrollEffects();

  // Scroll to Top action
  scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // ==========================================================================
  // 2. Mobile Responsive Menu Panel
  // ==========================================================================
  const toggleMobileMenu = () => {
    const isOpen = navMenu.classList.contains('open');
    if (isOpen) {
      navMenu.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    } else {
      navMenu.classList.add('open');
      menuToggle.setAttribute('aria-expanded', 'true');
    }
  };

  menuToggle.addEventListener('click', toggleMobileMenu);

  // Close mobile menu when clicking a link or clicking outside
  document.addEventListener('click', (e) => {
    const isClickInside = navMenu.contains(e.target) || menuToggle.contains(e.target);
    if (!isClickInside && navMenu.classList.contains('open')) {
      navMenu.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // ==========================================================================
  // 3. Project Filter Gallery Logic
  // ==========================================================================
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Update active button state
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        if (filterValue === 'all' || category === filterValue) {
          // Show card with smooth native entry states
          card.classList.remove('filtered-out');
        } else {
          // Hide card
          card.classList.add('filtered-out');
        }
      });
    });
  });

  // ==========================================================================
  // 4. Scroll Reveal Animations (Intersection Observer)
  // ==========================================================================
  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Unobserve after revealing to prevent repeated triggering
        observer.unobserve(entry.target);
      }
    });
  };

  const revealOptions = {
    root: null, // viewport
    threshold: 0.15, // trigger when 15% visible
    rootMargin: '0px 0px -50px 0px' // slightly offset trigger threshold
  };

  const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

  const revealElements = document.querySelectorAll('[data-reveal]');
  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // ==========================================================================
  // 5. Scroll Active Navigation Anchor Syncing
  // ==========================================================================
  const sectionCallback = (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        navLinks.forEach(link => {
          const href = link.getAttribute('href');
          if (href === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  };

  const sectionOptions = {
    root: null,
    threshold: 0.3, // Trigger when 30% of the section is visible
    rootMargin: '-20% 0px -50% 0px' // Offset top/bottom to match user reading focus
  };

  const sectionObserver = new IntersectionObserver(sectionCallback, sectionOptions);
  sections.forEach(sec => {
    sectionObserver.observe(sec);
  });

  // ==========================================================================
  // 6. Contact Form Validation & Submission
  // ==========================================================================
  const showToast = (message, isSuccess = true) => {
    toastMessage.textContent = message;
    toast.className = 'toast'; // Reset class
    
    if (isSuccess) {
      toast.classList.add('visible');
      toast.style.background = 'rgba(16, 185, 129, 0.95)'; // Success green
    } else {
      toast.classList.add('visible');
      toast.style.background = 'rgba(239, 68, 68, 0.95)'; // Error red
    }

    // Hide toast after 3.5 seconds
    setTimeout(() => {
      toast.classList.remove('visible');
    }, 3500);
  };

  const validateForm = () => {
    let isValid = true;
    const inputs = contactForm.querySelectorAll('input[required], textarea[required]');

    inputs.forEach(input => {
      const parent = input.parentElement;
      
      // We force validation state classes to update manually if they submit empty
      if (!input.value.trim()) {
        isValid = false;
        // Trigger invalid state visual cues
        input.classList.add('invalid-state');
      } else {
        input.classList.remove('invalid-state');
      }

      if (input.type === 'email' && input.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(input.value.trim())) {
          isValid = false;
          input.classList.add('invalid-state');
        }
      }
    });

    return isValid;
  };

  // Form submission handler
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Trigger full validity checks
    const isValid = validateForm();

    if (!isValid) {
      showToast('请正确填写所有必填字段。', false);
      return;
    }

    // Change submit button to loading state
    contactSubmit.classList.add('submitting');
    contactSubmit.setAttribute('aria-busy', 'true');

    // Simulate network server delay (1.5 seconds)
    setTimeout(() => {
      // Reset loading state
      contactSubmit.classList.remove('submitting');
      contactSubmit.removeAttribute('aria-busy');

      // Clear all inputs
      contactForm.reset();
      
      // Show elegant success notification toast
      showToast('谢谢您的留言！Chloe Zoey 将会尽快给您答复。', true);
    }, 1500);
  });
});
