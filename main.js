/* =============================================
   main.js — Shared JS for all pages
   ============================================= */

// ============ DARK MODE TOGGLE ============
const themeToggle = document.getElementById('themeToggle');
const themeIcon   = document.getElementById('themeIcon');
const themeLabel  = document.getElementById('themeLabel');
const html        = document.documentElement;

function applyTheme(theme) {
  html.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  if (themeIcon && themeLabel) {
    if (theme === 'dark') {
      themeIcon.textContent  = '☀️';
      themeLabel.textContent = 'Light';
    } else {
      themeIcon.textContent  = '🌙';
      themeLabel.textContent = 'Dark';
    }
  }
}

// Load saved preference (or detect OS preference)
(function initTheme() {
  const saved = localStorage.getItem('theme');
  if (saved) {
    applyTheme(saved);
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    applyTheme('dark');
  } else {
    applyTheme('light');
  }
})();

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });
}

// ============ MOBILE MENU ============
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu    = document.getElementById('mobileMenu');

if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener('click', () => {
    const isVisible = mobileMenu.style.display === 'block';
    mobileMenu.style.display = isVisible ? 'none' : 'block';
    mobileMenuBtn.textContent = isVisible ? '☰' : '✕';
  });
}

// ============ SCROLL REVEAL ============
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // fire once
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -30px 0px',
  });

  elements.forEach(el => observer.observe(el));
}

// Trigger reveal for elements already in view on page load
function revealOnLoad() {
  const elements = document.querySelectorAll('.reveal');
  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      el.classList.add('visible');
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  revealOnLoad();
});

// ============ NAVBAR SHADOW ON SCROLL ============
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar-custom');
  if (!navbar) return;
  if (window.scrollY > 20) {
    navbar.style.boxShadow = '0 2px 24px rgba(0,0,0,0.08)';
  } else {
    navbar.style.boxShadow = 'none';
  }
}, { passive: true });

// ============ SMOOTH ANCHOR SCROLL ============
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navH = document.querySelector('.navbar-custom')?.offsetHeight || 70;
      const top  = target.getBoundingClientRect().top + window.scrollY - navH - 12;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
