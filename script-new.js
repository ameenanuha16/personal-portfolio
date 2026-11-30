// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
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
}

// AVATAR GREETING AND GOODBYE
const speech = document.getElementById("speech");
let greeted = false;
let saidGoodbye = false;
let voiceAllowed = false;

function speakAvatar(message) {
  if (!voiceAllowed || !("speechSynthesis" in window)) return;

  window.speechSynthesis.cancel();

  const voice = new SpeechSynthesisUtterance(message);
  voice.rate = 0.95;
  voice.pitch = 1.1;

  window.speechSynthesis.speak(voice);
}

function greetVisitor() {
  if (greeted || !speech) return;

  greeted = true;
  speech.textContent =
    "Heyyy! Welcome to Ameena's portfolio! 💗";

  speakAvatar("Hey! Welcome to Ameena's portfolio!");
}

function sayGoodbye() {
  if (saidGoodbye || !speech) return;

  saidGoodbye = true;
  speech.textContent =
    "Thank you for exploring my portfolio! See you soon, byeee! 💗";

  speakAvatar(
    "Thank you for exploring my portfolio. See you soon, bye!"
  );
}

window.addEventListener("load", () => {
  greetVisitor();

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});

// Enable voice after visitor's first click or tap
document.addEventListener("pointerdown", () => {
  voiceAllowed = true;

  if (greeted && !saidGoodbye) {
    speakAvatar("Hey! Welcome to Ameena's portfolio!");
  }
}, { once: true });

// ANIMATED HERO TEXT
const changingText = document.getElementById("changingText");

const phrases = [
  "digital experiences.",
  "creative ideas.",
  "meaningful solutions.",
  "better possibilities."
];

let phraseIndex = 0;

if (changingText) {
  setInterval(() => {
    changingText.style.opacity = "0";

    setTimeout(() => {
      phraseIndex = (phraseIndex + 1) % phrases.length;
      changingText.textContent = phrases[phraseIndex];
      changingText.style.opacity = "1";
    }, 300);
  }, 3000);
}

// SECTION REVEAL
const revealElements = document.querySelectorAll(
  ".section-label, .section-title, .about-content, .skill-card, .project-card, .achievement-card, .education-card"
);

revealElements.forEach(element => {
  element.classList.add("reveal");
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(element => observer.observe(element));
} else {
  revealElements.forEach(element => element.classList.add("show"));
}

// BACK TO TOP AND GOODBYE AT PAGE END
const topButton = document.getElementById("topButton");

function handleScroll() {
  if (topButton) {
    topButton.classList.toggle("visible", window.scrollY > 400);
  }

  const atBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 90;

  if (atBottom) sayGoodbye();
}

window.addEventListener("scroll", handleScroll, {
  passive: true
});

if (topButton) {
  topButton.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}
