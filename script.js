// ===== TYPED TEXT ANIMATION =====
const roles = [
  "Full-Stack Developer",
  "React.js Developer",
  "Python Developer",
  "Django Developer",
  "Frontend Developer",
  "Software Engineer"
];

let roleIndex = 0, charIndex = 0, isDeleting = false;
const typedEl = document.getElementById("typed-text");

function type() {
  const current = roles[roleIndex];
  if (isDeleting) {
    typedEl.textContent = current.substring(0, charIndex--);
  } else {
    typedEl.textContent = current.substring(0, charIndex++);
  }

  let speed = isDeleting ? 60 : 100;

  if (!isDeleting && charIndex === current.length + 1) {
    speed = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === -1) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    charIndex = 0;
    speed = 400;
  }

  setTimeout(type, speed);
}
type();

// ===== SKILLS TAB SWITCHING =====
const tabBtns = document.querySelectorAll(".tab-btn");
const tabPanes = document.querySelectorAll(".tab-pane");

tabBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const tabId = btn.getAttribute("data-tab");
    
    // Remove active class from all buttons and panes
    tabBtns.forEach(b => b.classList.remove("active"));
    tabPanes.forEach(pane => pane.classList.remove("active"));
    
    // Add active class to clicked button and corresponding pane
    btn.classList.add("active");
    document.getElementById(tabId).classList.add("active");
  });
});

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById("hamburger");
const navLinks  = document.getElementById("nav-links");
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll(
  ".about-card, .about-main, .tech-card, .project-card, .contact-card, .hero-stats, .section-header"
);
revealEls.forEach(el => el.classList.add("reveal"));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add("visible"), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));

// ===== ACTIVE NAV LINK =====
const sections = document.querySelectorAll("section[id]");
window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) current = section.getAttribute("id");
  });
  document.querySelectorAll(".nav-links a").forEach(link => {
    link.style.color = link.getAttribute("href") === `#${current}` ? "var(--primary)" : "";
  });
});
