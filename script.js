// Initialize AOS (scroll animations)
if (window.AOS) {
  AOS.init({ duration: 1000 });
}

// Dark/Light Mode
const themeToggle = document.getElementById("theme-toggle");
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    themeToggle.textContent = document.body.classList.contains("dark-mode") ? "\u2600\uFE0F" : "\uD83C\uDF19";
  });
}

// Typing Effect
const roles = ["Web Developer", "Full-Stack Developer", "UI/UX Enthusiast"];
let i = 0;
let j = 0;
let isDeleting = false;

function type() {
  const typingElement = document.getElementById("typing");
  if (!typingElement) return;

  const current = roles[i % roles.length];
  typingElement.textContent = current.slice(0, j);

  if (!isDeleting && j < current.length) {
    j++;
    setTimeout(type, 120);
  } else if (isDeleting && j > 0) {
    j--;
    setTimeout(type, 60);
  } else if (!isDeleting) {
    isDeleting = true;
    setTimeout(type, 1000);
  } else {
    isDeleting = false;
    i++;
    setTimeout(type, 200);
  }
}

// Start typing after page loads
document.addEventListener("DOMContentLoaded", type);
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  if (!hamburger || !navLinks) return;

  const toggleMenu = () => {
    navLinks.classList.toggle("active");
    hamburger.classList.toggle("toggle");
    hamburger.setAttribute("aria-expanded", navLinks.classList.contains("active"));
  };

  const closeMenu = () => {
    navLinks.classList.remove("active");
    hamburger.classList.remove("toggle");
    hamburger.setAttribute("aria-expanded", "false");
  };

  hamburger.addEventListener("click", toggleMenu);
  hamburger.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleMenu();
    }
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
});
