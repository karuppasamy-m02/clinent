document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const gameArea = document.getElementById('game-area');
  const scoreDisplay = document.getElementById('score-display');
  const livesDisplay = document.getElementById('lives-display');
  const timerDisplay = document.getElementById('timer-display');
  
  const startScreen = document.getElementById('start-screen');
  const gameOverScreen = document.getElementById('game-over-screen');
  const victoryScreen = document.getElementById('victory-screen');
  
  const btnStart = document.getElementById('btn-start');
  const btnRestart = document.getElementById('btn-restart');
  const btnUnlock = document.getElementById('btn-unlock');
  
  const endTitle = document.getElementById('end-title');
  const endMsg = document.getElementById('end-msg');
  const secretReveal = document.getElementById('secret-reveal');

  // Game State Variables
  let score = 0;
  let lives = 3;
  let timeLeft = 30;
  let gameRunning = false;
  let gameWon = false;
  
  let animationFrameId;
  let timerIntervalId;
  
  // Heart parameters
  let activeHeart = null;
  let heartY = 0;
  let heartX = 0;
  let baseSpeed = 2;
  let currentSpeed = 2;
  const targetScore = 10;
  
  // Check prefers-reduced-motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- INITIALIZATION ---
  btnStart.addEventListener('click', startGame);
  btnRestart.addEventListener('click', startGame);
  
  btnUnlock.addEventListener('click', () => {
    victoryScreen.classList.add('hidden');
    secretReveal.classList.remove('hidden');
    setTimeout(() => {
      secretReveal.classList.add('active'); // triggers fade in from script.js logic if any, or just shows it
      secretReveal.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  });

  function updateHUD() {
    scoreDisplay.textContent = `Score: ${score} / ${targetScore}`;
    timerDisplay.textContent = `${timeLeft}s`;
    
    // Lives string: ❤️ ❤️ 🤍
    let livesStr = '';
    for(let i=0; i<3; i++) {
      if(i < lives) livesStr += '❤️ ';
      else livesStr += '🤍 ';
    }
    livesDisplay.textContent = livesStr.trim();
  }

  function resetGame() {
    score = 0;
    lives = 3;
    timeLeft = 30;
    gameRunning = false;
    gameWon = false;
    currentSpeed = baseSpeed;
    
    if (activeHeart) {
      activeHeart.remove();
      activeHeart = null;
    }
    
    cancelAnimationFrame(animationFrameId);
    clearInterval(timerIntervalId);
    
    startScreen.classList.add('hidden');
    gameOverScreen.classList.add('hidden');
    victoryScreen.classList.add('hidden');
    
    updateHUD();
  }

  // --- GAME LOOP ---
  function startGame() {
    resetGame();
    gameRunning = true;
    
    // Start timer
    timerIntervalId = setInterval(updateTimer, 1000);
    
    spawnHeart();
    gameLoop();
  }

  function updateTimer() {
    if (!gameRunning) return;
    timeLeft--;
    updateHUD();
    
    if (timeLeft <= 0) {
      endGame("Almost there ❤️", "Time ran out before catching 10 hearts.");
    }
  }

  function spawnHeart() {
    if (!gameRunning) return;
    
    if (activeHeart) {
      activeHeart.remove();
    }
    
    activeHeart = document.createElement('div');
    activeHeart.className = 'heart-sprite';
    activeHeart.textContent = '❤️';
    activeHeart.setAttribute('aria-label', 'Catch heart');
    activeHeart.setAttribute('role', 'button');
    activeHeart.tabIndex = 0;
    
    // Calculate boundaries
    const areaWidth = gameArea.clientWidth;
    const heartWidth = 45; // approx size
    
    heartX = Math.random() * (areaWidth - heartWidth);
    heartY = -50;
    
    activeHeart.style.left = `${heartX}px`;
    activeHeart.style.top = `${heartY}px`;
    
    // Tap events
    activeHeart.addEventListener('click', catchHeart);
    // Keyboard accessibility
    activeHeart.addEventListener('keydown', (e) => {
      if(e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        catchHeart(e);
      }
    });
    
    gameArea.appendChild(activeHeart);
  }

  function catchHeart(e) {
    if (!gameRunning) return;
    
    e.stopPropagation(); // Prevent clicks falling through
    
    score++;
    
    // Increase speed slightly every 3 points
    if (score % 3 === 0) {
      currentSpeed += 1;
    }
    
    // Particle effect logic (skipped if reduced motion)
    if (!prefersReducedMotion) {
      createParticles(heartX + 22, heartY + 22);
    }
    
    updateHUD();
    
    if (activeHeart) {
      activeHeart.remove();
      activeHeart = null;
    }
    
    if (score >= targetScore) {
      winGame();
    } else {
      spawnHeart();
    }
  }

  function missHeart() {
    lives--;
    updateHUD();
    
    if (activeHeart) {
      activeHeart.remove();
      activeHeart = null;
    }
    
    if (lives <= 0) {
      endGame("Almost! Try again ❤️", "You ran out of lives.");
    } else {
      spawnHeart();
    }
  }

  function gameLoop() {
    if (!gameRunning) return;
    
    if (activeHeart) {
      heartY += currentSpeed;
      activeHeart.style.top = `${heartY}px`;
      
      const areaHeight = gameArea.clientHeight;
      if (heartY > areaHeight) {
        missHeart();
      }
    }
    
    animationFrameId = requestAnimationFrame(gameLoop);
  }

  function endGame(title, msg) {
    gameRunning = false;
    cancelAnimationFrame(animationFrameId);
    clearInterval(timerIntervalId);
    
    if (activeHeart) {
      activeHeart.remove();
      activeHeart = null;
    }
    
    endTitle.textContent = title;
    endMsg.textContent = msg;
    gameOverScreen.classList.remove('hidden');
  }

  function winGame() {
    gameRunning = false;
    gameWon = true;
    cancelAnimationFrame(animationFrameId);
    clearInterval(timerIntervalId);
    
    if (activeHeart) {
      activeHeart.remove();
      activeHeart = null;
    }
    
    victoryScreen.classList.remove('hidden');
  }

  // --- PARTICLES ---
  function createParticles(x, y) {
    for (let i = 0; i < 5; i++) {
      const particle = document.createElement('div');
      particle.textContent = '✨';
      particle.style.position = 'absolute';
      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;
      particle.style.fontSize = '15px';
      particle.style.pointerEvents = 'none';
      
      const angle = Math.random() * Math.PI * 2;
      const velocity = Math.random() * 50 + 20;
      const tx = Math.cos(angle) * velocity;
      const ty = Math.sin(angle) * velocity - 30;
      
      particle.animate([
        { transform: 'translate(0, 0) scale(1)', opacity: 1 },
        { transform: `translate(${tx}px, ${ty}px) scale(0)`, opacity: 0 }
      ], {
        duration: 600,
        easing: 'cubic-bezier(0, .9, .57, 1)'
      });
      
      gameArea.appendChild(particle);
      
      // Cleanup
      setTimeout(() => particle.remove(), 600);
    }
  }

});
