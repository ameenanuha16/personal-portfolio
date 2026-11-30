// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  menuToggle.textContent = navLinks.classList.contains("open") ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.textContent = "☰";
  });
});

// Welcome speech
const speech = document.getElementById("speech");

const greetings = [
  "Heyyy! Welcome to my little world! 💗",
  "Hi there! So happy you're here! ✨",
  "Let's explore my creative journey! 🌸"
];

let greetingIndex = 0;

setTimeout(() => {
  speech.textContent = greetings[0];
}, 500);

setInterval(() => {
  greetingIndex = (greetingIndex + 1) % greetings.length;
  speech.textContent = greetings[greetingIndex];
}, 6000);

// Scroll reveal animations
const revealElements = document.querySelectorAll(
  ".section-heading, .about-card, .interest-card, .skill-card, .project-card, .timeline-card, .education-card"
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

// Back to top button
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

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Character wave again when the page is opened
const waveHand = document.querySelector(".wave-hand");

window.addEventListener("load", () => {
  waveHand.style.animation = "none";

  requestAnimationFrame(() => {
    waveHand.style.animation = "wave 1.6s ease-in-out 1";
  });
});
