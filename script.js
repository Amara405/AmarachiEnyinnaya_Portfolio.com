function toggleMenu() {
  const nav = document.getElementById('nav-links');
  nav.classList.toggle('show');
}

const typewriterElement = document.getElementById("typewriter");

const texts = [
  "Executive & Finance Virtual Assistant",
  "Helping Founders Stay Organized",
  "Supporting Businesses With Smart Systems"
];

let typeIndex = 0; // Which text we are typing
let charIndex = 0; // Which character we are at
const typingSpeed = 100; // ms per character
const erasingSpeed = 50; // ms per character
const delayBetweenTexts = 2000; // ms before erasing

// Type one character
function typeWriter() {
  if (charIndex < texts[typeIndex].length) {
    typewriterElement.textContent += texts[typeIndex].charAt(charIndex);
    charIndex++;
    setTimeout(typeWriter, typingSpeed);
  } else {
    setTimeout(eraseText, delayBetweenTexts);
  }
}

// Erase one character
function eraseText() {
  if (charIndex > 0) {
    typewriterElement.textContent = texts[typeIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(eraseText, erasingSpeed);
  } else {
    // Move to next text
    typeIndex = (typeIndex + 1) % texts.length;
    setTimeout(typeWriter, typingSpeed);
  }
}

// Start the typewriter
function startTypewriter() {
  charIndex = 0;
  typewriterElement.textContent = "";
  typeWriter();
}

// Start typing on page load
startTypewriter();

// Optional: Repeat every 5 minutes
setInterval(startTypewriter, 300000); // 300,000ms = 5 minutes



// Continuous Scroll Animation
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    } else {
      entry.target.classList.remove('show');
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.hidden').forEach((el) => observer.observe(el));

// --- WORKS SECTION SLIDESHOW ---

let slideIndex = 0;
let autoSlideInterval;
const slides = document.querySelectorAll(".slide");

const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

// Show slide function
function showSlide(n) {
  if (n >= slides.length) slideIndex = 0;
  if (n < 0) slideIndex = slides.length - 1;

  slides.forEach(slide => (slide.style.display = "none"));
  slides[slideIndex].style.display = "block";
}

// Auto slide
function startAutoSlide() {
  autoSlideInterval = setInterval(() => {
    slideIndex++;
    showSlide(slideIndex);
  }, 4000);
}

// Stop when hovering
document.querySelector(".slideshow").addEventListener("mouseenter", () => {
  clearInterval(autoSlideInterval);
});
document.querySelector(".slideshow").addEventListener("mouseleave", startAutoSlide);

// Buttons
nextBtn.addEventListener("click", () => {
  slideIndex++;
  showSlide(slideIndex);
});

prevBtn.addEventListener("click", () => {
  slideIndex--;
  showSlide(slideIndex);
});

// Init
showSlide(slideIndex);
startAutoSlide();

