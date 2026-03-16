/**
 * Main JavaScript for the portfolio website.
 * - Smooth scroll behavior for nav links
 * - Responsive nav toggling
 * - Dark/light mode persistence
 * - Contact form feedback
 * - Scroll reveal animations
 */

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const navToggle = document.getElementById("navToggle");
const navList = document.getElementById("navList");
const yearEl = document.getElementById("year");
const contactForm = document.getElementById("contactForm");

// ---------- Theme / Dark Mode ----------
const THEME_KEY = "portfolio-theme";

/**
 * Apply the theme to <html> based on saved preference or system.
 * @param {"light"|"dark"} theme
 */
function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);

  if (theme === "dark") {
    themeIcon.textContent = "☀️";
  } else {
    themeIcon.textContent = "🌙";
  }
}

/**
 * Get saved theme preference from localStorage (if any).
 * @returns {"light"|"dark"|null}
 */
function getSavedTheme() {
  return localStorage.getItem(THEME_KEY);
}

/**
 * Initialize theme based on preference.
 */
function initTheme() {
  const saved = getSavedTheme();
  if (saved) {
    setTheme(saved);
  } else {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(prefersDark ? "dark" : "light");
  }
}

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const nextTheme = current === "dark" ? "light" : "dark";
  setTheme(nextTheme);
  localStorage.setItem(THEME_KEY, nextTheme);
});

// ---------- Mobile navigation ----------
navToggle.addEventListener("click", () => {
  navList.classList.toggle("open");
});

navList.querySelectorAll(".nav__link").forEach((link) => {
  link.addEventListener("click", () => {
    navList.classList.remove("open");
  });
});

// ---------- Smooth scroll + active nav highlight ----------
const navLinks = document.querySelectorAll(".nav__link");

function updateActiveNav() {
  const scrollPos = window.scrollY + window.innerHeight / 3;
  document
    .querySelectorAll("section[id]")
    .forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${id}`
          );
        });
      }
    });
}

window.addEventListener("scroll", updateActiveNav);
window.addEventListener("load", updateActiveNav);

// ---------- Animate on scroll ----------
// First, mark each section so the CSS can apply the fade transition.
document.querySelectorAll("section").forEach((section) => {
  section.setAttribute("data-animate", "fade");
});

// Use IntersectionObserver to add the visible class when sections enter the viewport.
if ("IntersectionObserver" in window) {
  const fadeElements = document.querySelectorAll("[data-animate='fade']");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.2,
    }
  );

  fadeElements.forEach((el) => observer.observe(el));
} else {
  // Fallback: if IntersectionObserver isn't supported, just show all sections.
  document.querySelectorAll("[data-animate='fade']").forEach((el) => {
    el.classList.add("is-visible");
  });
}

// ---------- Contact form (demo only) ----------
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const message = contactForm.message.value.trim();

  if (!name || !email || !message) {
    alert("Please fill out all fields before submitting.");
    return;
  }

  // NOTE: In a real setup, form submission would be handled via a backend or service.
 alert(
  `Thanks for reaching out, ${name}! 📨\n\nI'll respond as soon as possible.`
);

  contactForm.reset();
});

// ---------- Footer year ----------
yearEl.textContent = new Date().getFullYear();

// Initialize theme on load
initTheme();

/**
 * Accessibility: Close mobile nav with Escape key
 */
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    navList.classList.remove("open");
  }
});