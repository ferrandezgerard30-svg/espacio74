/* ESPACIO74 — interactions */
(function () {
  'use strict';

  const header = document.querySelector('.site-header');
  const mobileBook = document.querySelector('.mobile-book');

  /* ---- Header background on scroll + sticky book bar ---- */
  let lastY = 0;
  function onScroll() {
    const y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 40);
    if (mobileBook) mobileBook.classList.toggle('show', y > 480);
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Mobile nav toggle ---- */
  const toggle = document.querySelector('.nav-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      document.body.classList.toggle('nav-open');
      const open = document.body.classList.contains('nav-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    document.querySelectorAll('.nav a').forEach((a) =>
      a.addEventListener('click', () => {
        document.body.classList.remove('nav-open');
        document.body.style.overflow = '';
        toggle.setAttribute('aria-expanded', 'false');
      })
    );
  }

  /* ---- Scroll reveal ---- */
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
    reveals.forEach((el) => io.observe(el));
    /* Fallback: revela de inmediato lo que ya está en el primer viewport al cargar */
    requestAnimationFrame(() => {
      reveals.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.92) el.classList.add('in');
      });
    });
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  /* ---- Lightbox (gallery) ---- */
  const figures = Array.from(document.querySelectorAll('[data-lightbox]'));
  if (figures.length) {
    const box = document.createElement('div');
    box.className = 'lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.innerHTML =
      '<button class="lightbox__close" aria-label="Cerrar">&times;</button>' +
      '<button class="lightbox__nav prev" aria-label="Anterior">&#8249;</button>' +
      '<img alt="">' +
      '<button class="lightbox__nav next" aria-label="Siguiente">&#8250;</button>';
    document.body.appendChild(box);
    const imgEl = box.querySelector('img');
    let idx = 0;

    const srcs = figures.map((f) => {
      const i = f.querySelector('img');
      return { src: i.getAttribute('src'), alt: i.getAttribute('alt') || '' };
    });

    function show(i) {
      idx = (i + srcs.length) % srcs.length;
      imgEl.src = srcs[idx].src;
      imgEl.alt = srcs[idx].alt;
    }
    function open(i) {
      show(i);
      box.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function close() {
      box.classList.remove('open');
      document.body.style.overflow = '';
    }

    figures.forEach((f, i) =>
      f.addEventListener('click', () => open(i))
    );
    box.querySelector('.lightbox__close').addEventListener('click', close);
    box.querySelector('.next').addEventListener('click', (e) => { e.stopPropagation(); show(idx + 1); });
    box.querySelector('.prev').addEventListener('click', (e) => { e.stopPropagation(); show(idx - 1); });
    box.addEventListener('click', (e) => { if (e.target === box) close(); });
    document.addEventListener('keydown', (e) => {
      if (!box.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') show(idx + 1);
      if (e.key === 'ArrowLeft') show(idx - 1);
    });
  }

  /* ---- Active nav link by path ---- */
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a[href]').forEach((a) => {
    const href = a.getAttribute('href');
    if (href === path || (path === 'index.html' && href === 'index.html')) {
      a.classList.add('is-active');
    }
  });

  /* ---- Contact form (no backend: opens mail / whatsapp) ---- */
  const form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = (data.get('name') || '').toString();
      const msg = (data.get('message') || '').toString();
      const phone = (data.get('phone') || '').toString();
      const text = encodeURIComponent(
        `Hola Espacio74, soy ${name}. ${msg} (Tel: ${phone})`
      );
      window.open(`https://wa.me/34623165782?text=${text}`, '_blank');
      const btn = form.querySelector('.btn-submit');
      if (btn) { btn.textContent = 'Abriendo WhatsApp…'; }
    });
  }
})();
