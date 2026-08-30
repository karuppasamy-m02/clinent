document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Mobile Navigation
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-links a');

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
    });
  }

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      if (hamburger && hamburger.classList.contains('active')) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
      }
    });
  });

  // 2. Scroll Reveal Animations
  const revealElements = document.querySelectorAll('.reveal');

  const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 100;

    revealElements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      if (elementTop < windowHeight - elementVisible) {
        element.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // Trigger on load

  // 3. Gallery Lightbox
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  
  if (lightbox && galleryItems.length > 0) {
    const lightboxImg = lightbox.querySelector('.lightbox-img');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');
    
    let currentIndex = 0;
    const images = Array.from(galleryItems).map(item => item.querySelector('img').src);

    const openLightbox = (index) => {
      currentIndex = index;
      lightboxImg.src = images[currentIndex];
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden'; // Prevent scrolling
    };

    const closeLightbox = () => {
      lightbox.classList.remove('active');
      document.body.style.overflow = 'auto';
    };

    const showNext = () => {
      currentIndex = (currentIndex + 1) % images.length;
      lightboxImg.src = images[currentIndex];
    };

    const showPrev = () => {
      currentIndex = (currentIndex - 1 + images.length) % images.length;
      lightboxImg.src = images[currentIndex];
    };

    galleryItems.forEach((item, index) => {
      item.addEventListener('click', () => openLightbox(index));
    });

    closeBtn.addEventListener('click', closeLightbox);
    nextBtn.addEventListener('click', showNext);
    prevBtn.addEventListener('click', showPrev);

    // Escape key support and arrow keys
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
    });
    
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // 4. Final Surprise Modal & Particles
  const surpriseBtn = document.getElementById('surprise-btn');
  const surpriseModal = document.getElementById('surprise-modal');
  
  if (surpriseBtn && surpriseModal) {
    surpriseBtn.addEventListener('click', () => {
      surpriseModal.classList.add('active');
      createHearts();
    });

    // Close modal if clicked outside content
    surpriseModal.addEventListener('click', (e) => {
      if (e.target === surpriseModal) {
        surpriseModal.classList.remove('active');
      }
    });
  }

  function createHearts() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    for (let i = 0; i < 30; i++) {
      setTimeout(() => {
        const heart = document.createElement('div');
        heart.classList.add('heart-particle');
        heart.innerHTML = '❤️';
        
        // Random positioning and sizing
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.bottom = '-50px';
        const size = Math.random() * 1.5 + 0.5;
        heart.style.transform = `scale(${size})`;
        
        document.body.appendChild(heart);
        
        // Remove after animation
        setTimeout(() => {
          heart.remove();
        }, 3000);
      }, i * 100);
    }
  }
  // 5. Memory Game Logic
  const memoryBoard = document.getElementById('memory-board');
  const movesDisplay = document.getElementById('memory-moves');
  const restartBtn = document.getElementById('restart-btn');
  
  if (memoryBoard) {
    const emojis = ['❤️', '💍', '🌹', '✨', '🎁', '🎂', '💌', '💖'];
    let cards = [...emojis, ...emojis];
    let flippedCards = [];
    let matchedPairs = 0;
    let moves = 0;
    let isLocked = false;

    function initMemoryGame() {
      memoryBoard.innerHTML = '';
      flippedCards = [];
      matchedPairs = 0;
      moves = 0;
      movesDisplay.textContent = `Moves: ${moves}`;
      isLocked = true; // Lock while previewing

      // Shuffle
      cards.sort(() => Math.random() - 0.5);

      const domCards = [];
      cards.forEach(emoji => {
        const card = document.createElement('div');
        card.classList.add('memory-card');
        card.dataset.emoji = emoji;
        card.addEventListener('click', flipCard);
        
        // Show immediately for preview
        card.classList.add('flipped');
        card.textContent = emoji;
        
        memoryBoard.appendChild(card);
        domCards.push(card);
      });

      // Hide after 3 seconds
      setTimeout(() => {
        domCards.forEach(card => {
          card.classList.remove('flipped');
          card.textContent = '';
        });
        isLocked = false;
      }, 3000);
    }

    function flipCard() {
      if (isLocked || this.classList.contains('flipped') || this.classList.contains('matched')) return;
      
      this.classList.add('flipped');
      this.textContent = this.dataset.emoji;
      flippedCards.push(this);

      if (flippedCards.length === 2) {
        moves++;
        movesDisplay.textContent = `Moves: ${moves}`;
        checkMatch();
      }
    }

    function checkMatch() {
      isLocked = true;
      const [card1, card2] = flippedCards;

      if (card1.dataset.emoji === card2.dataset.emoji) {
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedPairs++;
        flippedCards = [];
        isLocked = false;
        
        if (matchedPairs === emojis.length) {
          setTimeout(() => alert('You matched all the love cards! ❤️'), 500);
        }
      } else {
        setTimeout(() => {
          card1.classList.remove('flipped');
          card2.classList.remove('flipped');
          card1.textContent = '';
          card2.textContent = '';
          flippedCards = [];
          isLocked = false;
        }, 1000);
      }
    }

    restartBtn.addEventListener('click', initMemoryGame);
    initMemoryGame();
  }

  // 6. Scratch Card Logic
  const canvas = document.getElementById('scratch-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let isDrawing = false;

    // Fill canvas with silver/grey coating
    ctx.fillStyle = '#cccccc';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Add text on the scratch layer
    ctx.font = '20px Inter';
    ctx.fillStyle = '#666666';
    ctx.textAlign = 'center';
    ctx.fillText('Scratch Here!', canvas.width/2, canvas.height/2);

    // Set composition to erase
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineWidth = 30;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    function getMousePos(evt) {
      const rect = canvas.getBoundingClientRect();
      const clientX = evt.touches ? evt.touches[0].clientX : evt.clientX;
      const clientY = evt.touches ? evt.touches[0].clientY : evt.clientY;
      return {
        x: clientX - rect.left,
        y: clientY - rect.top
      };
    }

    function startDraw(evt) {
      isDrawing = true;
      const pos = getMousePos(evt);
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
      evt.preventDefault();
    }

    function draw(evt) {
      if (!isDrawing) return;
      const pos = getMousePos(evt);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
      evt.preventDefault();
    }

    function endDraw() {
      isDrawing = false;
    }

    canvas.addEventListener('mousedown', startDraw);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', endDraw);
    canvas.addEventListener('mouseleave', endDraw);
    
    canvas.addEventListener('touchstart', startDraw, {passive: false});
    canvas.addEventListener('touchmove', draw, {passive: false});
    canvas.addEventListener('touchend', endDraw);
  }

});
