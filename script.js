/* =========================================
   1. VARIABLES & SETUP
   ========================================= */
const memoryLane = document.getElementById('memory-lane');
const questionSection = document.getElementById('question-section');
const successMessage = document.getElementById('success-message');

const nextBtn = document.getElementById('nextBtn');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');

// Optional: Music Button (if you added it)
const musicBtn = document.getElementById('musicBtn');
const bgMusic = document.getElementById('bgMusic');

/* =========================================
   2. MEMORY LANE SLIDESHOW (SLIDING LEFT)
   ========================================= */
let slideIndex = 0;
const slides = document.getElementsByClassName("mySlides");

// Initialize the first slide immediately
if (slides.length > 0) {
    slides[0].classList.add('active');
}

// CHANGE THIS NUMBER to control speed (3000 = 3 seconds)
setInterval(nextSlide, 3000); 

function nextSlide() {
    if (slides.length === 0) return;

    // Identify current and next slide
    // The % symbol wraps the count back to 0 when it hits 10
    let current = slides[slideIndex];
    let nextIndex = (slideIndex + 1) % slides.length;
    let next = slides[nextIndex];

    // 1. Slide OUT the current image (move left)
    current.classList.remove('active');
    current.classList.add('exit');

    // 2. Slide IN the next image (move to center)
    next.classList.add('active');

    // 3. Cleanup: After the animation finishes (1 second), 
    // reset the old image so it goes back to the right side
    setTimeout(() => {
        current.classList.remove('exit');
    }, 1000); // Matches the 1s transition time in CSS

    // Update index for next time
    slideIndex = nextIndex;
}

/* =========================================
   3. TRANSITION: MEMORY LANE -> QUESTION
   ========================================= */
if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        // Fade out memory lane
        memoryLane.style.display = 'none';
        
        // Show the question section
        questionSection.classList.remove('hidden');
        questionSection.style.display = 'block'; 
    });
}

/* =========================================
/* =========================================
   4. THE RUNAWAY "NO" BUTTON (MOBILE FIXED)
   ========================================= */
function moveButton() {
    // Get button dimensions
    const btnRect = noBtn.getBoundingClientRect();
    
    // Calculate available screen space
    // We create a "safe zone" so it doesn't go off the very edge
    const margin = 20; 
    const maxX = window.innerWidth - btnRect.width - margin;
    const maxY = window.innerHeight - btnRect.height - margin;

    // Generate random position
    // Math.max(0, ...) ensures it doesn't result in a negative number
    const randomX = Math.max(margin, Math.floor(Math.random() * maxX));
    const randomY = Math.max(margin, Math.floor(Math.random() * maxY));

    // Apply new position
    noBtn.style.position = 'fixed'; // Fixed keeps it relative to the screen, not the container
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    
    // Ensure it stays on top of everything
    noBtn.style.zIndex = "9999"; 
}

// Trigger move on Hover (Desktop)
noBtn.addEventListener('mouseover', moveButton);

// Trigger move on Touch (Mobile)
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); // This STOPS the click from happening!
    moveButton();
});

/* =========================================
   5. THE "YES" BUTTON (SUCCESS STATE)
   ========================================= */
yesBtn.addEventListener('click', () => {
    // Hide the question
    questionSection.style.display = 'none';
    
    // Show the success message
    successMessage.classList.remove('hidden');
    successMessage.style.display = 'block';
    
    // Change background to celebration color
    document.body.style.backgroundColor = "#ffcccc";
    
    // Trigger the confetti
    triggerConfetti();
});

/* =========================================
   6. CONFETTI EFFECT
   ========================================= */
function triggerConfetti() {
    // Check if the confetti library is loaded
    if (typeof confetti === "undefined") {
        console.warn("Confetti library not loaded!");
        return;
    }

    const duration = 3000; // 3 seconds
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        
        // Blast from left and right sides
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
}

/* =========================================
   7. MUSIC CONTROL (OPTIONAL)
   ========================================= */
if (musicBtn && bgMusic) {
    musicBtn.addEventListener('click', () => {
        if (bgMusic.paused) {
            bgMusic.play();
            musicBtn.textContent = "⏸️"; // Pause Icon
        } else {
            bgMusic.pause();
            musicBtn.textContent = "🎵"; // Play Icon
        }
    });
}