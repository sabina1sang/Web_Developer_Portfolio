// Initialize AOS (scroll animations)
AOS.init({ duration: 1000 });

// Dark/Light Mode
const themeToggle = document.getElementById("theme-toggle");
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    themeToggle.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
  });
}

// Typing Effect
const roles = ["Web Developer", "Full-Stack Developer", "UI/UX Enthusiast"];
let i = 0, j = 0, isDeleting = false;

function type() {
  const typingElement = document.getElementById("typing");
  if (!typingElement) return; // safety check

  const current = roles[i % roles.length];
  typingElement.textContent = current.slice(0, j);

  if (!isDeleting && j < current.length) {
    j++;
    setTimeout(type, 120);
  } else if (isDeleting && j > 0) {
    j--;
    setTimeout(type, 60);
  } else {
    if (!isDeleting) {
      isDeleting = true;
      setTimeout(type, 1000);
    } else {
      isDeleting = false;
      i++;
      setTimeout(type, 200);
    }
  }
}

// Start typing after page loads
document.addEventListener("DOMContentLoaded", type);
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('toggle');
  });
});
