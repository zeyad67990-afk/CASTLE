/* Language, navigation, gallery and reveal interactions. */
(() => {
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const LANG_KEY = 'castle-lang';
  let lang = 'ar';

  /* ---------- Language ---------- */
  const setLanguage = (next) => {
    lang = next;
    const dict = TRANSLATIONS[lang];
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';

    $$('[data-i18n]').forEach((el) => { el.textContent = dict[el.dataset.i18n]; });
    [['i18nAlt', 'alt', 'data-i18n-alt'], ['i18nAria', 'aria-label', 'data-i18n-aria'], ['i18nPlaceholder', 'placeholder', 'data-i18n-placeholder']]
      .forEach(([key, attr, selector]) => $$(`[${selector}]`).forEach((el) => el.setAttribute(attr, dict[el.dataset[key]])));

    document.title = dict['meta.title'];
    $('meta[name="description"]').content = dict['meta.description'];

    const toggle = $('#langToggle');
    toggle.textContent = lang === 'ar' ? 'EN' : 'ع';
    toggle.lang = lang === 'ar' ? 'en' : 'ar';
    toggle.setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');

    Contact.setLanguage(lang);
  };

  let stored = null;
  try { stored = localStorage.getItem(LANG_KEY); } catch { /* storage blocked */ }
  setLanguage(stored === 'en' ? 'en' : 'ar');

  $('#langToggle').addEventListener('click', () => {
    setLanguage(lang === 'ar' ? 'en' : 'ar');
    try { localStorage.setItem(LANG_KEY, lang); } catch { /* storage blocked */ }
  });

  /* ---------- Header & mobile menu ---------- */
  const header = $('#header');
  const menuToggle = $('#menuToggle');
  const desktop = window.matchMedia('(min-width: 1100px)');

  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const setMenu = (open) => {
    menuToggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
    $$('main, footer, .fab').forEach((el) => { el.inert = open; });
  };
  menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
  $$('#nav a, .header .wordmark').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  desktop.addEventListener('change', () => setMenu(false));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && document.body.classList.contains('menu-open')) {
      setMenu(false);
      menuToggle.focus();
    }
  });

  /* ---------- Current section in navigation ---------- */
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      $$('#nav ul a').forEach((a) => {
        if (a.hash === `#${entry.target.id}`) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    }), { rootMargin: '-45% 0px -50% 0px' });
    $$('main > section').forEach((section) => spy.observe(section));

    /* ---------- Scroll reveal ---------- */
    const reveal = new IntersectionObserver((entries, observer) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      observer.unobserve(entry.target);
    }), { threshold: 0.12 });
    $$('.reveal').forEach((el) => reveal.observe(el));
  } else {
    $$('.reveal').forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- Gallery filters ---------- */
  const gallery = $('#gallery');
  const shots = $$('.shot', gallery);
  const filters = $$('[data-filter]');
  filters.forEach((button) => button.addEventListener('click', () => {
    const category = button.dataset.filter;
    filters.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    gallery.classList.toggle('is-filtered', category !== 'all');
    shots.forEach((shot) => { shot.hidden = category !== 'all' && shot.dataset.category !== category; });
  }));

  /* ---------- Lightbox ---------- */
  const box = $('#lightbox');
  const boxImg = $('#lightboxImg');
  let visible = [];
  let index = 0;

  const show = (i) => {
    index = (i + visible.length) % visible.length;
    const img = $('img', visible[index]);
    boxImg.src = img.getAttribute('src');
    boxImg.alt = img.alt;
    $('#lightboxCap').textContent = `${img.alt} (${TRANSLATIONS[lang]['common.illustrative']})`;
  };

  shots.forEach((shot) => $('.shot__btn', shot).addEventListener('click', () => {
    visible = shots.filter((s) => !s.hidden);
    show(visible.indexOf(shot));
    box.showModal();
    document.body.classList.add('lightbox-open');
  }));

  const step = (delta) => show(index + delta);
  $('.lightbox__close').addEventListener('click', () => box.close());
  $('.lightbox__prev').addEventListener('click', () => step(-1));
  $('.lightbox__next').addEventListener('click', () => step(1));
  box.addEventListener('close', () => document.body.classList.remove('lightbox-open'));
  box.addEventListener('click', (event) => { if (event.target === box) box.close(); });
  box.addEventListener('keydown', (event) => {
    const forward = lang === 'ar' ? 'ArrowLeft' : 'ArrowRight';
    const back = lang === 'ar' ? 'ArrowRight' : 'ArrowLeft';
    if (event.key === forward) step(1);
    if (event.key === back) step(-1);
  });
  let startX = null;
  box.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) step((dx < 0) === (lang === 'en') ? 1 : -1);
  });

  $('#year').textContent = new Date().getFullYear();
})();
