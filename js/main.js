/* Shared behaviour: theme switch and mobile navigation toggle */
(function () {
  'use strict';

  var root = document.documentElement;
  var themeBtn = document.getElementById('theme-toggle');
  var navBtn = document.getElementById('nav-toggle');
  var nav = document.getElementById('site-nav');

  function readTheme() {
    try { return localStorage.getItem('pf-theme'); } catch (e) { return null; }
  }
  function saveTheme(value) {
    try { localStorage.setItem('pf-theme', value); } catch (e) { /* storage blocked */ }
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (!themeBtn) return;
    var dark = theme === 'dark';
    themeBtn.textContent = dark ? '\u2600\uFE0F' : '\uD83C\uDF19';
    themeBtn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  }

  var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(readTheme() || (prefersDark ? 'dark' : 'light'));

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      saveTheme(next);
    });
  }

  function setMenu(open) {
    nav.classList.toggle('open', open);
    navBtn.setAttribute('aria-expanded', String(open));
    navBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  if (navBtn && nav) {
    navBtn.addEventListener('click', function () {
      setMenu(!nav.classList.contains('open'));
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        setMenu(false);
        navBtn.focus();
      }
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') setMenu(false);
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
