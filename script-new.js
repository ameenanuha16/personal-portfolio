// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");

  menuToggle.textContent =
    navLinks.classList.contains("open") ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.textContent = "☰";
  });
});

// WELCOME GREETING
const speech = document.getElementById("speech");

const greetings = [
  "Heyyy! Welcome to my world! 💗",
  "Hello there! So happy you're here! ✨",
  "Come, let's explore my journey! 🌸",
  "Thanks for visiting my portfolio! 💕"
];

let greetingIndex = 0;

window.addEventListener("load", () => {
  speech.textContent = greetings[0];

  const waveHand = document.querySelector(".wave-hand");

  if (waveHand) {
    waveHand.style.animation = "none";

    void waveHand.offsetWidth;

    waveHand.style.animation = "wave 1.5s ease-in-out 3";
  }
});

// CHANGE HERO TEXT
const changingText = document.getElementById("changingText");

const phrases = [
  "digital experiences.",
  "creative ideas.",
  "meaningful solutions.",
  "better possibilities."
];

let phraseIndex = 0;

setInterval(() => {
  changingText.style.opacity = "0";

  setTimeout(() => {
    phraseIndex = (phraseIndex + 1) % phrases.length;
    changingText.textContent = phrases[phraseIndex];
    changingText.style.opacity = "1";
  }, 300);
}, 3000);

// CHANGE SPEECH BUBBLE
setInterval(() => {
  greetingIndex = (greetingIndex + 1) % greetings.length;
  speech.textContent = greetings[greetingIndex];
}, 7000);

// SCROLL REVEAL
const revealElements = document.querySelectorAll(
  ".section-label, .section-title, .about-content, .skill-card, .project-card, .achievement-card, .education-card"
);

revealElements.forEach(element => {
  element.classList.add("reveal");
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

revealElements.forEach(element => observer.observe(element));

// BACK TO TOP
const topButton = document.getElementById("topButton");

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    topButton.classList.add("visible");
  } else {
    topButton.classList.remove("visible");
  }
});

topButton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// CURRENT YEAR
document.getElementById("year").textContent =
  new Date().getFullYear();
