// ენის გადამრთველის ლოგიკა — მუშაობს SITE_TRANSLATIONS ლექსიკონთან ერთად
// Language-switcher logic — works together with the SITE_TRANSLATIONS dictionary
(function () {
  const STORAGE_KEY = 'siteLang';
  const DEFAULT_LANG = 'ka';

  let sessionLang;
  function getLang() {
    if(sessionLang)return sessionLang;
    try{
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === 'en' || stored === 'ka' ? stored : DEFAULT_LANG;}catch{return DEFAULT_LANG;}
  }

  function setLang(lang) {
    sessionLang=lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      // localStorage შეიძლება მიუწვდომელი იყოს (მაგ. პრივატულ რეჟიმში) — უბრალოდ გავაგრძელოთ
      // localStorage may be unavailable (e.g. private browsing) — just continue
    }
  }

  // "ცხრილი.გასაღები" ფორმატის სტრიქონის მიხედვით პოულობს მნიშვნელობას SITE_TRANSLATIONS-ში
  // Resolves a "table.key" style string to a value inside SITE_TRANSLATIONS
  function resolve(key) {
    if (!window.SITE_TRANSLATIONS) return null;
    const parts = key.split('.');
    let node = window.SITE_TRANSLATIONS;
    for (const part of parts) {
      if (node && Object.prototype.hasOwnProperty.call(node, part)) {
        node = node[part];
      } else {
        return null;
      }
    }
    return node;
  }

  function applyLang(lang) {
    document.documentElement.setAttribute('lang', lang === 'en' ? 'en' : 'ka');

    // ტექსტური/HTML შემცველობის თარგმნა
    // Translate text/HTML content
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const entry = resolve(el.getAttribute('data-i18n'));
      if (entry && (entry.ka !== undefined || entry.en !== undefined)) {
        const value = lang === 'en' ? entry.en : entry.ka;
        if (value !== undefined) el.innerHTML = value;
      }
    });

    // ატრიბუტების თარგმნა, მაგ: data-i18n-attr="alt:england.figure1Alt;title:common.logoAlt"
    // Translate attributes, e.g. data-i18n-attr="alt:england.figure1Alt;title:common.logoAlt"
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      const pairs = el.getAttribute('data-i18n-attr').split(';');
      pairs.forEach(function (pair) {
        const idx = pair.indexOf(':');
        if (idx === -1) return;
        const attrName = pair.slice(0, idx).trim();
        const key = pair.slice(idx + 1).trim();
        const entry = resolve(key);
        if (entry && (entry.ka !== undefined || entry.en !== undefined)) {
          const value = lang === 'en' ? entry.en : entry.ka;
          if (value !== undefined) el.setAttribute(attrName, value);
        }
      });
    });

    // ღილაკების აქტიური მდგომარეობის განახლება
    // Update the active state of the switcher buttons
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      const isActive = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    // სხვა სკრიპტებისთვის (მაგ. game.js) ცვლილების შესახებ შეტყობინება
    // Notify other scripts (e.g. game.js) that the language changed
    document.dispatchEvent(new CustomEvent('sitelangchange', { detail: { lang: lang } }));
  }

  function init() {
    applyLang(getLang());
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const newLang = btn.getAttribute('data-lang') === 'en' ? 'en' : 'ka';
        setLang(newLang);
        applyLang(newLang);
      });
    });
  }

  // გლობალური დამხმარე ფუნქცია სხვა სკრიპტებისთვის (მაგ. game.js-ისთვის)
  // Global helper for other scripts (e.g. for game.js) to read the current language
  window.getSiteLang = getLang;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
