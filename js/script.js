/* =========================================================
   ADARSH K LALU — VANILLA JAVASCRIPT
   Small interactions with comments for beginner developers.
   ========================================================= */

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const allNavLinks = document.querySelectorAll(".nav-link");
const themeButton = document.querySelector(".theme-toggle");
const toast = document.querySelector(".toast");

// Mobile navigation: open/close the menu and close it after a link is selected.
menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", isOpen);
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

allNavLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

// Theme toggle. The selected theme is remembered in this browser.
const savedTheme = localStorage.getItem("adarsh-portfolio-theme");
if (savedTheme === "light") document.body.classList.add("light-theme");
updateThemeIcon();

themeButton.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  localStorage.setItem("adarsh-portfolio-theme",
    document.body.classList.contains("light-theme") ? "light" : "dark");
  updateThemeIcon();
});

function updateThemeIcon() {
  const isLight = document.body.classList.contains("light-theme");
  document.querySelector(".theme-icon").textContent = isLight ? "☾" : "☼";
  themeButton.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
}

// Typing animation: add or change the phrases in this list.
const roles = ["BCA student", "aspiring developer", "creative problem-solver", "content creator"];
const typedRole = document.querySelector("#typed-role");
let roleIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeRole() {
  const currentRole = roles[roleIndex];
  typedRole.textContent = currentRole.substring(0, letterIndex);

  if (!deleting && letterIndex < currentRole.length) {
    letterIndex++;
    setTimeout(typeRole, 85);
  } else if (deleting && letterIndex > 0) {
    letterIndex--;
    setTimeout(typeRole, 42);
  } else {
    deleting = !deleting;
    if (!deleting) roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeRole, deleting ? 1100 : 250);
  }
}
typeRole();

// Reveal elements as they enter the screen.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

// Highlight the navigation link for the section currently in view.
const sections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      allNavLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
      // A short, stylised shot + glass-shatter transition when a new section enters view.
      playScrollImpact();
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach((section) => sectionObserver.observe(section));


// Decorative cinematic glass impact: a spider-web bullet-hole crack, inspired by the reference image.
let lastImpactAt = 0;
function playScrollImpact() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const now = Date.now();
  if (now - lastImpactAt < 1100) return;
  lastImpactAt = now;

  document.querySelector(".scroll-cinema-fx")?.remove();
  const fx = document.createElement("div");
  fx.className = "scroll-cinema-fx";
  fx.setAttribute("aria-hidden", "true");

  // Fine, uneven radial fractures and branching hairline cracks.
  const paths = [];
  const cx = 500, cy = 455;
  const count = 30;
  for (let i = 0; i < count; i++) {
    const a = (Math.PI * 2 * i / count) + Math.sin(i * 2.7) * 0.055;
    const length = 250 + (i % 6) * 48;
    const x1 = cx + Math.cos(a) * length * 0.32;
    const y1 = cy + Math.sin(a) * length * 0.32;
    const x2 = cx + Math.cos(a + 0.025 * Math.sin(i)) * length * 0.68;
    const y2 = cy + Math.sin(a + 0.025 * Math.sin(i)) * length * 0.68;
    const x3 = cx + Math.cos(a - 0.018 * Math.cos(i)) * length;
    const y3 = cy + Math.sin(a - 0.018 * Math.cos(i)) * length;
    paths.push(`<path d="M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} L ${x3.toFixed(1)} ${y3.toFixed(1)}"/>`);
    // Short secondary fractures branching off the main crack.
    for (let b = 1; b <= 2; b++) {
      const t = 0.28 + b * 0.22;
      const bx = cx + Math.cos(a) * length * t;
      const by = cy + Math.sin(a) * length * t;
      const side = (i % 2 ? 1 : -1) * (0.22 + b * 0.08);
      const branchLen = 42 + (i % 4) * 17;
      const ba = a + side;
      const ex = bx + Math.cos(ba) * branchLen;
      const ey = by + Math.sin(ba) * branchLen;
      paths.push(`<path class="branch" d="M ${bx.toFixed(1)} ${by.toFixed(1)} l ${(ex-bx).toFixed(1)} ${(ey-by).toFixed(1)}"/>`);
    }
  }
  const rings = [34, 76, 128, 190].map((r, i) =>
    `<circle class="fracture-ring ring-${i}" cx="${cx}" cy="${cy}" r="${r}"/>`
  ).join("");
  fx.innerHTML = `
    <span class="impact-flash"></span>
    <svg class="glass-web" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" role="presentation">
      <defs>
        <radialGradient id="impactGlow"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".08" stop-color="#dffaff" stop-opacity=".45"/><stop offset=".35" stop-color="#dffaff" stop-opacity=".08"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      </defs>
      <circle cx="${cx}" cy="${cy}" r="225" fill="url(#impactGlow)"/>
      <g class="crack-lines">${paths.join("")}</g>
      <g class="crack-rings">${rings}</g>
      <circle class="impact-core" cx="${cx}" cy="${cy}" r="8"/>
    </svg>`;
  for (let i = 0; i < 18; i++) {
    const shard = document.createElement("span");
    const angle = (Math.PI * 2 * i) / 18;
    const distance = 45 + (i % 5) * 24;
    shard.className = "glass-shard";
    shard.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
    shard.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
    shard.style.setProperty("--spin", `${(i % 2 ? 1 : -1) * (100 + i * 19)}deg`);
    fx.appendChild(shard);
  }
  document.body.appendChild(fx);
  window.setTimeout(() => fx.remove(), 1450);
}

// Back-to-top control appears after the visitor scrolls.
const backToTop = document.querySelector(".back-to-top");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 500);
});
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Simple toast feedback for unfinished demo/repository/certificate links.
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3600);
}

document.querySelectorAll("[data-demo]").forEach((button) => {
  button.addEventListener("click", () => showToast(button.dataset.demo));
});
document.querySelectorAll("[data-certificate]").forEach((button) => {
  button.addEventListener("click", () => showToast(button.dataset.certificate));
});

// Resume: add your PDF at the path in the HTML before using this button.
document.querySelector("[data-resume]").addEventListener("click", (event) => {
  const resumeLink = event.currentTarget.getAttribute("href");
  if (resumeLink.endsWith(".pdf") && !event.currentTarget.dataset.ready) {
    // The browser will attempt the download. If the file is absent, explain how to add it.
    showToast("Add your PDF as assets/Adarsh-K-Lalu-Resume.pdf to enable this download.");
  }
});

// Contact form validation only. No message is sent because there is no backend.
const contactForm = document.querySelector("#contact-form");
const feedback = document.querySelector("#form-feedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.querySelector("#name").value.trim();
  const email = document.querySelector("#email").value.trim();
  const subject = document.querySelector("#subject").value.trim();
  const message = document.querySelector("#message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !subject || !message) {
    feedback.textContent = "Please complete all four fields.";
    feedback.style.color = "#F4A261";
    return;
  }

  if (!emailPattern.test(email)) {
    feedback.textContent = "Please enter a valid email address.";
    feedback.style.color = "#F4A261";
    return;
  }

  feedback.textContent = "Looks good! This is a front-end demo only; connect a backend to send it.";
  feedback.style.color = "#61D095";
  contactForm.reset();
});

// Remove the opening title screen after its cinematic exit.
const openingScreen = document.querySelector(".opening-screen");
if (openingScreen && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  window.setTimeout(() => openingScreen.remove(), 3200);
} else {
  openingScreen?.remove();
}

// Automatically keep the footer year current.
document.querySelector("#year").textContent = new Date().getFullYear();
