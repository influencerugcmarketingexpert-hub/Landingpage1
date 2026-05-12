/* Hide & Forge — landing interactions */
(function(){
  'use strict';

  /* ---------- Sticky header shadow ---------- */
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    if (window.scrollY > 20) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');
  };
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav ---------- */
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', () => {
      nav.classList.toggle('is-open');
      document.body.style.overflow = nav.classList.contains('is-open') ? 'hidden' : '';
    });
    // close when clicking a link (mobile)
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      if (window.innerWidth <= 820) {
        nav.classList.remove('is-open');
        document.body.style.overflow = '';
      }
    }));
  }

  /* ---------- Product filter tabs ---------- */
  const tabs = document.getElementById('tabs');
  const grid = document.getElementById('productGrid');
  if (tabs && grid) {
    tabs.addEventListener('click', e => {
      const btn = e.target.closest('button[data-tab]');
      if (!btn) return;
      tabs.querySelectorAll('button').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const tab = btn.dataset.tab;
      grid.querySelectorAll('.card').forEach(card => {
        const cats = (card.dataset.cat || '').split(/\s+/);
        const show = tab === 'all' || cats.includes(tab);
        card.classList.toggle('is-hidden', !show);
      });
    });
  }

  /* ---------- Quick add to cart (demo counter) ---------- */
  const cartCount = document.querySelector('.header__cart-count');
  document.querySelectorAll('.card__quick').forEach(b => {
    b.addEventListener('click', e => {
      e.preventDefault();
      if (!cartCount) return;
      const n = parseInt(cartCount.textContent, 10) + 1;
      cartCount.textContent = n;
      b.innerHTML = '<i class="fa-solid fa-check"></i> Added';
      setTimeout(() => b.innerHTML = 'Quick Add <i class="fa-solid fa-plus"></i>', 1400);
    });
  });

  /* ---------- Hero simple rotation (swap bg images) ---------- */
  const heroSlide = document.querySelector('.hero__slide');
  const dots = document.querySelectorAll('.hero__dots button');
  const heroBgs = [
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=1900&q=75',
    'https://images.unsplash.com/photo-1520975916090-3105956dac38?w=1900&q=75',
    'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1900&q=75'
  ];
  let heroIdx = 0;
  function setHero(i){
    heroIdx = (i + heroBgs.length) % heroBgs.length;
    if (heroSlide) heroSlide.style.backgroundImage = `url('${heroBgs[heroIdx]}')`;
    dots.forEach((d, di) => d.classList.toggle('is-active', di === heroIdx));
  }
  dots.forEach((d, i) => d.addEventListener('click', () => setHero(i)));
  setInterval(() => setHero(heroIdx + 1), 6500);

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = 1;
        e.target.style.transform = 'translateY(0)';
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.section, .hero__content, .mtm__card, .story__grid, .editorial__tile')
    .forEach(el => {
      el.style.opacity = 0;
      el.style.transform = 'translateY(16px)';
      el.style.transition = 'opacity .7s ease, transform .7s ease';
      io.observe(el);
    });
})();
