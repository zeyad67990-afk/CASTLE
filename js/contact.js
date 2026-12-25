/* =====================================================================
   COMPANY CONFIGURATION — edit these values before publishing.
   Leave a value as '' to keep it hidden. Never publish unverified data.
   ===================================================================== */
const WHATSAPP_NUMBER = '201011106272'; // ← REQUIRED. Digits only with country code, e.g. '20XXXXXXXXXX'

const SITE_CONFIG = {
  phone: '+20 101 110 6272', // shown as a call link
  phoneDisplay: '01011106272',
  email: '',
  addressAr: '',
  addressEn: '',
  mapEmbedUrl: '',      // Google Maps → Share → Embed a map → the src="..." value
  directionsUrl: 'https://maps.app.goo.gl/rj2QeBBmXfjsoVit5', // Google Maps → Share → link
  mapsProfileUrl: 'https://maps.app.goo.gl/rj2QeBBmXfjsoVit5',
  social: [             // e.g. { name: 'TikTok', url: 'https://...' }
    { name: 'Facebook', url: 'https://www.facebook.com/1768818299873383/' },
    { name: 'Instagram', url: 'https://www.instagram.com/castle_company' },
  ],
};

/* ===================================================================== */

const Contact = (() => {
  const svg = (body) => `<svg viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;
  const ICONS = {
    phone: svg('<path d="M6.6 3h3l1.5 4.5-2 1.3a11 11 0 0 0 6.1 6.1l1.3-2L21 14.400v3a3 3 0 0 1-3.300 3C9.8 19.8 4.2 14.2 3.600 6.300A3 3 0 0 1 6.600 3z"/>'),
    whatsapp: document.querySelector('.fab svg').outerHTML,
    facebook: svg('<path class="fill" d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.900V12h2.540V9.800c0-2.510 1.490-3.890 3.780-3.890 1.090 0 2.240.2 2.240.2v2.460h-1.260c-1.240 0-1.630.77-1.630 1.560V12h2.770l-.44 2.890h-2.330v6.990A10 10 0 0 0 22 12z"/>'),
    instagram: svg('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle class="fill" cx="17.3" cy="6.7" r="1.1"/>'),
    location: svg('<path d="M12 21.500s7-6.100 7-11.700a7 7 0 1 0-14 0c0 5.600 7 11.700 7 11.700z"/><circle cx="12" cy="9.800" r="2.500"/>'),
    email: svg('<path d="M3 6h18v12H3zM3 7l9 6 9-6"/>'),
  };
  const form = document.querySelector('#contactForm');
  const result = document.querySelector('#formResult');
  const toast = document.querySelector('#toast');
  const fields = ['name', 'phone', 'service', 'details'].map((id) => form.elements[id]);
  let lang = 'ar';
  let prepared = null; // { values } once a valid form has been submitted
  let toastTimer;

  const t = (key) => TRANSLATIONS[lang][key] ?? key;
  const number = () => WHATSAPP_NUMBER.replace(/\D/g, '');
  const waUrl = (message) => `https://wa.me/${number()}?text=${encodeURIComponent(message)}`;
  const toLatinDigits = (value) => value.replace(/[٠-٩۰-۹]/g, (d) => d.charCodeAt(0) % 16);

  const notify = (text) => {
    toast.textContent = text;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 4000);
  };

  const isValid = (field) => {
    const value = field.value.trim();
    if (field.name === 'name') return value.length >= 2;
    if (field.name === 'phone') {
      const phone = toLatinDigits(value);
      const digits = phone.replace(/\D/g, '').length;
      return /^\+?[\d\s()-]+$/.test(phone) && digits >= 8 && digits <= 15;
    }
    return value !== '';
  };

  const check = (field) => {
    const ok = isValid(field);
    field.setAttribute('aria-invalid', String(!ok));
    document.getElementById(`${field.id}-error`).textContent = ok ? '' : t(`form.err.${field.name}`);
    return ok;
  };

  const buildMessage = ({ name, phone, service, details }) => {
    const serviceName = t(`services.${service}.title`);
    return lang === 'ar'
      ? `مرحبًا CASTLE Co.‎،\n\nاسمي ${name}.\n\nأنا مهتم بـ: ${serviceName}\n\nتفاصيل المشروع: ${details}\n\nرقم هاتفي: ${phone}`
      : `Hello CASTLE Co.,\n\nMy name is ${name}.\n\nI'm interested in: ${serviceName}\n\nProject details: ${details}\n\nMy phone number: ${phone}`;
  };

  const showResult = () => {
    const message = buildMessage(prepared);
    const open = document.querySelector('#resultOpen');
    document.querySelector('#resultText').textContent = t(number() ? 'form.ready' : 'form.readyNoNumber');
    document.querySelector('#resultMessage').textContent = message;
    open.hidden = !number();
    if (number()) open.href = waUrl(message);
    result.hidden = false;
    return message;
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const invalid = fields.filter((field) => !check(field));
    if (invalid.length) {
      result.hidden = true;
      prepared = null;
      invalid[0].focus();
      return;
    }
    prepared = Object.fromEntries(fields.map((f) => [f.name, f.value.trim()]));
    const message = showResult();
    // If a popup blocker stops this, the "Open WhatsApp" link remains available.
    if (number()) window.open(waUrl(message), '_blank', 'noopener');
    result.scrollIntoView({ block: 'nearest' });
  });

  fields.forEach((field) => field.addEventListener('input', () => {
    if (field.getAttribute('aria-invalid') === 'true') check(field);
    result.hidden = true;
    prepared = null;
  }));

  document.querySelector('#resultCopy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(document.querySelector('#resultMessage').textContent);
      notify(t('form.copied'));
    } catch {
      notify(t('form.copyFail'));
    }
  });

  document.querySelectorAll('[data-whatsapp]').forEach((button) => button.addEventListener('click', () => {
    if (number()) window.open(waUrl(t('contact.hello')), '_blank', 'noopener');
    else notify(t('contact.noNumber'));
  }));

  document.querySelectorAll('[data-service]').forEach((link) => link.addEventListener('click', () => {
    form.elements.service.value = link.dataset.service;
    form.elements.service.dispatchEvent(new Event('input'));
  }));

  /* Verified details only: anything left empty is not rendered. */
  const contactLink = ({ icon, label, value, url, external, ltr }) => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.className = 'contact-link';
    a.href = url;
    if (external) { a.target = '_blank'; a.rel = 'noopener'; }
    a.innerHTML = `<span class="contact-link__icon">${ICONS[icon] ?? ''}</span><span class="contact-link__text"><small></small><bdi></bdi></span>`;
    a.querySelector('small').textContent = label;
    const bdi = a.querySelector('bdi');
    bdi.textContent = value;
    if (ltr) bdi.dir = 'ltr';
    li.append(a);
    return li;
  };

  const renderDetails = () => {
    const items = [];
    const { phone, phoneDisplay, email, social, directionsUrl } = SITE_CONFIG;
    const shown = phoneDisplay || phone;
    if (phone) items.push({ icon: 'phone', label: t('contact.call'), value: shown, url: `tel:${phone.replace(/[^+\d]/g, '')}`, ltr: true });
    if (number()) items.push({ icon: 'whatsapp', label: t('contact.waLabel'), value: shown || `+${number()}`, url: waUrl(t('contact.hello')), external: true, ltr: true });
    social.filter((s) => s.url).forEach((s) => items.push({ icon: s.name.toLowerCase(), label: t('contact.follow'), value: s.name, url: s.url, external: true }));
    if (directionsUrl) items.push({ icon: 'location', label: t('location.title'), value: t('location.open'), url: directionsUrl, external: true });
    if (email) items.push({ icon: 'email', label: t('contact.email'), value: email, url: `mailto:${email}`, ltr: true });

    document.querySelectorAll('[data-details]').forEach((list) => list.replaceChildren(...items.map(contactLink)));
  };

  const renderLocation = () => {
    const address = lang === 'ar' ? SITE_CONFIG.addressAr : SITE_CONFIG.addressEn;
    if (address) document.querySelector('#addressText').textContent = address;

    [['#directions', SITE_CONFIG.directionsUrl], ['#mapsProfile', SITE_CONFIG.mapsProfileUrl]].forEach(([sel, url]) => {
      const link = document.querySelector(sel);
      link.hidden = !url;
      if (url) link.href = url;
    });

    const map = document.querySelector('#map');
    map.hidden = !SITE_CONFIG.mapEmbedUrl;
    map.parentElement.classList.toggle('location__grid--solo', map.hidden);
    if (!SITE_CONFIG.mapEmbedUrl) return;
    let frame = map.querySelector('iframe');
    if (!frame) {
      frame = document.createElement('iframe');
      frame.src = SITE_CONFIG.mapEmbedUrl;
      frame.loading = 'lazy';
      frame.referrerPolicy = 'no-referrer-when-downgrade';
      map.replaceChildren(frame);
    }
    frame.title = t('location.mapTitle');
  };

  /* Called by main.js whenever the language changes. */
  const setLanguage = (next) => {
    lang = next;
    renderDetails();
    renderLocation();
    fields.filter((f) => f.getAttribute('aria-invalid') === 'true').forEach(check);
    if (prepared) showResult();
    toast.classList.remove('is-visible');
  };

  return { setLanguage };
})();
