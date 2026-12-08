/* Pages légales : thème, sommaire actif, progression, impression, retour en haut */
'use strict';
(() => {
  const root = document.documentElement;
  let theme = 'dark';
  try { theme = JSON.parse(localStorage.getItem('lw.theme')) || 'dark'; } catch { /* ignoré */ }
  root.dataset.theme = theme;
  const $ = s => document.querySelector(s);
  document.addEventListener('DOMContentLoaded', () => {
    $('#lgTheme').addEventListener('click', () => {
      theme = theme === 'dark' ? 'light' : 'dark'; root.dataset.theme = theme;
      try { localStorage.setItem('lw.theme', JSON.stringify(theme)); } catch { /* ignoré */ }
    });
    $('#lgPrint').addEventListener('click', () => window.print());
    $('#lgTop').addEventListener('click', () => scrollTo({ top: 0 }));
    const bar = $('#lgBar'), top = $('#lgTop'), head = $('.lg-top');
    const setH = () => root.style.setProperty('--hh', head.offsetHeight + 'px');
    setH(); addEventListener('resize', setH);
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      bar.style.width = (h > 0 ? scrollY / h * 100 : 0) + '%';
      top.classList.toggle('show', scrollY > 600);
    };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
    const links = [...document.querySelectorAll('.lg-toc a')];
    const spy = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); });
    }, { rootMargin: '-30% 0px -60% 0px' });
    document.querySelectorAll('.lg-sec').forEach(s => spy.observe(s));
    if (matchMedia('(max-width: 900px)').matches) {
      const d = document.querySelector('.lg-toc details'); d.open = false;
      links.forEach(a => a.addEventListener('click', () => { d.open = false; }));
    }
  });
})();
