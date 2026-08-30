document.addEventListener('DOMContentLoaded', () => {

  // --- Mobile Navigation Logic ---
  const hamburger = document.querySelector('.hamburger');
  const navPanel = document.querySelector('.nav-panel');
  
  if (hamburger && navPanel) {
    hamburger.addEventListener('click', () => {
      const isActive = hamburger.classList.contains('active');
      if (isActive) {
        closeNav();
      } else {
        openNav();
      }
    });
  }

  function openNav() {
    hamburger.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
    navPanel.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent scrolling
  }

  function closeNav() {
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    navPanel.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Close nav when clicking a link
  const navLinks = document.querySelectorAll('.nav-panel a');
  navLinks.forEach(link => {
    link.addEventListener('click', closeNav);
  });

  // --- Scroll Reveal Animations ---
  const revealElements = document.querySelectorAll('.reveal');
  
  function revealOnScroll() {
    const windowHeight = window.innerHeight;
    const elementVisible = 50; // trigger point

    revealElements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      if (elementTop < windowHeight - elementVisible) {
        element.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', revealOnScroll, { passive: true });
  revealOnScroll(); // Trigger immediately on load

  // --- Back to Top ---
  const backToTopBtn = document.querySelector('.back-to-top');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

});
