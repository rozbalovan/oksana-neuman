// ===== Perfume Data =====
// 6 series, 2 perfumes per series (a pair)
const WA_NUMBER = '380504427591';

const seriesData = [
  { id: 1, line: 1, code: 'One', fragrances: ['1-01', '1-02'] },
  { id: 2, line: 1, code: 'Due', fragrances: ['1-03', '1-04'] },
  { id: 3, line: 1, code: 'Tre', fragrances: ['1-05', '1-06'] },
  { id: 4, line: 2, code: 'Quattro', fragrances: ['2-01', '2-02'] },
  { id: 5, line: 2, code: 'Cinque', fragrances: ['2-03', '2-04'] },
  { id: 6, line: 2, code: 'Sei', fragrances: ['2-05', '2-06'] },
];

const perfumes = {
  '1-01': { nameEn: 'First Kiss', notes: 'Bergamot, White Iris, Pink Pepper, Amber' },
  '1-02': { nameEn: 'Eternal Embrace', notes: 'Rose Noir, Vanilla, Sandalwood, Musk' },
  '1-03': { nameEn: 'Inner Fire', notes: 'Saffron, Cinnamon, Oud, Labdanum' },
  '1-04': { nameEn: 'Wild Heart', notes: 'Black Currant, Patchouli, Leather, Incense' },
  '1-05': { nameEn: 'Twilight Garden', notes: 'Lavender, Fig Leaf, Vetiver, Cashmeran' },
  '1-06': { nameEn: 'Silver Lining', notes: 'Aldehydes, Iris, White Musk, Ambroxan' },
  '2-01': { nameEn: 'Dark Allure', notes: 'Assam Oud, Tobacco, Saffron, Castoreum' },
  '2-02': { nameEn: 'Forbidden Ritual', notes: 'Frankincense, Myrrh, Birch Tar, Cypriol' },
  '2-03': { nameEn: 'Ocean Soul', notes: 'Sea Salt, Marine Notes, White Musk, Driftwood' },
  '2-04': { nameEn: 'Morning Light', notes: 'Neroli, Bergamot, Petitgrain, White Amber' },
  '2-05': { nameEn: 'Golden Chamber', notes: 'Tuberose, Jasmine, Coconut, Benzoin' },
  '2-06': { nameEn: 'Crimson Night', notes: 'Raspberry, Leather, Suede, Black Musk' },
};

// ===== Render All Series =====
function renderAllSeries() {
  for (const line of ['line1', 'line2']) {
    const container = document.getElementById(line + 'Content');
    if (!container) continue;
    const lineSeries = seriesData.filter(s => s.line === (line === 'line1' ? 1 : 2));
    container.innerHTML = lineSeries.map((s, idx) => {
      const f1 = perfumes[s.fragrances[0]];
      const f2 = perfumes[s.fragrances[1]];
      return `
        <div class="series-block reveal">
          <div class="series-story">
            <div class="series-story__label" data-i18n="series_label" data-series="${s.id}">Serie</div>
            <h3 class="series-story__title">${s.code}</h3>
            <div class="series-story__text" data-i18n="s${s.id}_story"></div>
          </div>
          <div class="series-pair">
            <div class="perfume__card">
              <img class="perfume__card-image" src="images/perfume-placeholder.jpg" alt="${s.fragrances[0]}" loading="lazy">
              <div class="perfume__card-body">
                <div class="perfume__card-number">${s.fragrances[0]}</div>
                <div class="perfume__card-name">${f1.nameEn}</div>
                <div class="perfume__card-desc">${f1.notes}</div>
                <a href="#" class="perfume__card-order order-link" data-perfume="${s.fragrances[0]}">
                  <i class="fa-solid fa-cart-plus"></i> <span data-i18n="p_card_order"></span>
                </a>
              </div>
            </div>
            <div class="perfume__card">
              <img class="perfume__card-image" src="images/perfume-placeholder.jpg" alt="${s.fragrances[1]}" loading="lazy">
              <div class="perfume__card-body">
                <div class="perfume__card-number">${s.fragrances[1]}</div>
                <div class="perfume__card-name">${f2.nameEn}</div>
                <div class="perfume__card-desc">${f2.notes}</div>
                <a href="#" class="perfume__card-order order-link" data-perfume="${s.fragrances[1]}">
                  <i class="fa-solid fa-cart-plus"></i> <span data-i18n="p_card_order"></span>
                </a>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }
}

// ===== Footer Links =====
function renderFooterLinks() {
  const allIds = seriesData.flatMap(s => s.fragrances);
  const line1Ids = allIds.filter(id => id.startsWith('1-'));
  const line2Ids = allIds.filter(id => id.startsWith('2-'));
  document.getElementById('footerLine1').innerHTML = line1Ids.map(id =>
    `<li><a href="#order" class="footer-perfume-link" data-perfume="${id}">${id}</a></li>`
  ).join('');
  document.getElementById('footerLine2').innerHTML = line2Ids.map(id =>
    `<li><a href="#order" class="footer-perfume-link" data-perfume="${id}">${id}</a></li>`
  ).join('');
}

// ===== Current Language =====
let currentLang = 'de';

function getTranslations() { return i18n[currentLang] || i18n.de; }

// ===== Apply i18n =====
function applyTranslations() {
  const t = getTranslations();
  // data-i18n attributes
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) el.innerHTML = t[key];
  });
  // Series stories (data-i18n="s1_story" etc.)
  document.querySelectorAll('[data-i18n^="s"][data-i18n$="_story"]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) el.textContent = t[key];
  });
  // Series labels
  document.querySelectorAll('[data-i18n="series_label"]').forEach(el => {
    const num = el.getAttribute('data-series');
    el.textContent = `${t.series_label} ${num}`;
  });
  // Order button & WA links
  const orderBtn = document.getElementById('orderBtn');
  if (orderBtn) {
    if (WA_NUMBER) orderBtn.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t.order_cta_btn)}`;
  }
  const waBtn = document.getElementById('waBtn');
  if (waBtn && WA_NUMBER) waBtn.href = `https://wa.me/${WA_NUMBER}`;
  const footerWa = document.getElementById('footerWa');
  if (footerWa && WA_NUMBER) footerWa.href = `https://wa.me/${WA_NUMBER}`;
  const emailBtn = document.getElementById('emailBtn');
  if (emailBtn) emailBtn.href = 'mailto:info@oksananeuman.com';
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
  renderAllSeries();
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

  // Scroll header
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
  document.addEventListener('click', (e) => {
    const link = e.target.closest('.order-link');
    if (!link) return;
    e.preventDefault();
    const perfume = link.getAttribute('data-perfume');
    if (WA_NUMBER) {
      const t = getTranslations();
      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Hello! I want to order ' + perfume + '.')}`, '_blank');
    } else {
      document.getElementById('order').scrollIntoView({ behavior: 'smooth' });
    }
  });
});
