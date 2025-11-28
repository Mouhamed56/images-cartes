// script.js - theme toggle + small UX helpers
document.addEventListener('DOMContentLoaded', () => {
  // set year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const body = document.body;
  const toggle = document.getElementById('theme-toggle');
  const storageKey = 'site-theme-dark';

  // initialize theme from localStorage or prefer-color-scheme
  function getPreferred() {
    const saved = localStorage.getItem(storageKey);
    if (saved !== null) return saved === '1';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function applyTheme(isDark) {
    if (isDark) {
      body.classList.add('dark');
      toggle && toggle.setAttribute('aria-pressed', 'true');
    } else {
      body.classList.remove('dark');
      toggle && toggle.setAttribute('aria-pressed', 'false');
    }
  }

  // initial
  applyTheme(getPreferred());

  // toggle handler
  if (toggle) {
    toggle.addEventListener('click', () => {
      const isDark = !body.classList.contains('dark');
      applyTheme(isDark);
      localStorage.setItem(storageKey, isDark ? '1' : '0');
    });
  }

  // keyboard accessibility: press T to toggle theme
  document.addEventListener('keydown', (e) => {
    if ((e.key === 't' || e.key === 'T') && (document.activeElement === document.body || document.activeElement === document.documentElement)) {
      if (toggle) toggle.click();
    }
  });
});
