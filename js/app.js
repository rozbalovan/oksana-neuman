// ===== Perfume Data =====
const perfumes = {
  line1: [
    { id: "1-01", series: 1, nameEn: "White Iris", notes: "Iris, Bergamot, Amber, Musk" },
    { id: "1-02", series: 1, nameEn: "Midnight Rose", notes: "Rose Noir, Oud, Saffron, Cedar" },
    { id: "1-03", series: 1, nameEn: "Sandalwood Dream", notes: "Mysore Sandalwood, Vanilla, Cashmeran" },
    { id: "1-04", series: 2, nameEn: "Citrus Breeze", notes: "Sicilian Lemon, Petitgrain, White Musk" },
    { id: "1-05", series: 2, nameEn: "Amber Nights", notes: "Amber, Benzoin, Tonka, Labdanum" },
    { id: "1-06", series: 2, nameEn: "Fig & Vetiver", notes: "Fig Leaf, Vetiver Haiti, Black Pepper" },
  ],
  line2: [
    { id: "2-01", series: 3, nameEn: "Black Oud", notes: "Assam Oud, Leather, Tobacco, Castoreum" },
    { id: "2-02", series: 3, nameEn: "Mystic Incense", notes: "Frankincense, Myrrh, Labdanum, Cade" },
    { id: "2-03", series: 3, nameEn: "Silver Musk", notes: "White Musk, Aldehydes, Iris, Ambroxan" },
    { id: "2-04", series: 4, nameEn: "Velvet Tuberose", notes: "Tuberose, Jasmine Sambac, Coconut, Benzoin" },
    { id: "2-05", series: 4, nameEn: "Smoky Vetiver", notes: "Haitian Vetiver, Birch Tar, Cypriol, Patchouli" },
    { id: "2-06", series: 4, nameEn: "Crimson Leather", notes: "Leather, Raspberry, Saffron, Suede" },
  ]
};

// Series mapping: series number -> image index (1-6), but we use 1 placeholder image
const TOTAL_SERIES = 6;

// ===== Render Perfume Cards =====
function renderPerfumeGrid(line, containerId) {
  const container = document.getElementById(containerId);
  const items = perfumes[line];
  container.innerHTML = items.map((p, i) => {
    const imgIdx = ((p.series - 1) % TOTAL_SERIES) + 1;
    return `
      <div class="perfume__card reveal">
        <img class="perfume__card-image" src="images/perfume-placeholder.jpg" alt="${p.id}" loading="lazy">
        <div class="perfume__card-body">
          <div class="perfume__card-number" data-i18n-id="${p.id}">${p.id}</div>
          <div class="perfume__card-series" data-i18n-series="${line}" data-i18n-series-num="${p.series}">—</div>
          <div class="perfume__card-name">${p.nameEn}</div>
          <div class="perfume__card-desc">${p.notes}</div>
          <a href="#" class="perfume__card-order order-link" data-perfume="${p.id}">
            <i class="fa-solid fa-cart-plus"></i> <span data-i18n="p_card_order">Anfragen</span>
          </a>
        </div>
      </div>
    `;
  }).join('');
}

// ===== Footer Links =====
function renderFooterLinks() {
  for (const line of ['line1', 'line2']) {
    const ul = document.getElementById(`footer${line.charAt(0).toUpperCase() + line.slice(1)}`);
    ul.innerHTML = perfumes[line].map(p => `<li><a href="#order" class="footer-perfume-link" data-perfume="${p.id}">${p.id}</a></li>`).join('');
  }
}

// ===== Current Language =====
let currentLang = 'de';
const WA_NUMBER = ''; // will be filled by user

function getTranslations() { return i18n[currentLang] || i18n.de; }

// ===== Apply i18n =====
function applyTranslations() {
  const t = getTranslations();
  // data-i18n attributes
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) el.innerHTML = t[key];
  });
  // Perfume series labels
  document.querySelectorAll('[data-i18n-series]').forEach(el => {
    const line = el.getAttribute('data-i18n-series');
    const seriesNum = el.getAttribute('data-i18n-series-num');
    const prefix = line === 'line1' ? t.p_series_one : t.p_series_two;
    el.textContent = `${prefix} ${seriesNum}`;
  });
  // Perfume order buttons
  document.querySelectorAll('[data-i18n="p_card_order"]').forEach(el => {
    el.textContent = t.p_card_order;
  });
  // Footer
  document.querySelectorAll('[data-i18n-id]').forEach(el => {
    // IDs stay as-is
  });
  // Update order button & WA link
  const orderBtn = document.getElementById('orderBtn');
  if (orderBtn) {
    if (WA_NUMBER) orderBtn.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t.order_cta_btn)}`;
    orderBtn.innerHTML = t.order_cta_btn;
  }
  const waBtn = document.getElementById('waBtn');
  if (waBtn) {
    if (WA_NUMBER) waBtn.href = `https://wa.me/${WA_NUMBER}`;
    waBtn.innerHTML = `<i class="fa-brands fa-whatsapp"></i> ${t.order_btn_w}`;
  }
  // Footer WA
  const footerWa = document.getElementById('footerWa');
  if (footerWa && WA_NUMBER) footerWa.href = `https://wa.me/${WA_NUMBER}`;
  // Email
  const emailBtn = document.getElementById('emailBtn');
  if (emailBtn) emailBtn.href = `mailto:info@oksananeuman.com`;

  // Update lang attribute
  document.documentElement.lang = currentLang;
  document.documentElement.setAttribute('data-lang', currentLang);
}

// ===== Switch Language =====
function setLanguage(lang) {
  currentLang = lang;
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });
  applyTranslations();
}

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
  renderPerfumeGrid('line1', 'line1Grid');
  renderPerfumeGrid('line2', 'line2Grid');
  renderFooterLinks();
  applyTranslations();

  // Lang switcher
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-lang')));
  });

  // Hamburger
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    nav.classList.toggle('open');
  });
  document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      nav.classList.remove('open');
    });
  });

  // Scroll header effect
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('header--scrolled', window.scrollY > 40);
  });

  // Reveal on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Order links
  document.querySelectorAll('.order-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const perfume = link.getAttribute('data-perfume');
      if (WA_NUMBER) {
        const t = getTranslations();
        const msg = encodeURIComponent(`Hello! I would like to order ${perfume}.`);
        window.open(`https://wa.me/${WA_NUMBER}?text=${msg}`, '_blank');
      } else {
        document.getElementById('order').scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});
