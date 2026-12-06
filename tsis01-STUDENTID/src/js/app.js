// Multilingual engine: content lives in i18n/*.json, this file only applies it.
const LANGS = ['kk', 'ru', 'en'];
const DEFAULT = 'en';
const cache = {};

function safeGet(k) { try { return localStorage.getItem(k); } catch { return null; } }
function safeSet(k, v) { try { localStorage.setItem(k, v); } catch { /* storage may be blocked */ } }

function pickLang() {
  const q = new URLSearchParams(location.search).get('lang');
  if (LANGS.includes(q)) return q;
  const s = safeGet('lang');
  if (LANGS.includes(s)) return s;
  const n = (navigator.language || '').slice(0, 2);
  return LANGS.includes(n) ? n : DEFAULT;
}

async function load(lang) {
  if (cache[lang]) return cache[lang];
  try {
    const r = await fetch(`i18n/${lang}.json`);
    if (!r.ok) throw new Error(r.status);
    return (cache[lang] = await r.json());
  } catch (e) {
    console.error('Translation load failed', lang, e);
    return lang === DEFAULT ? {} : load(DEFAULT); // graceful fallback
  }
}

let dict = {};
async function setLang(lang) {
  dict = await load(lang);
  document.documentElement.lang = lang;
  document.title = dict.title || document.title;
  document.querySelector('meta[name="description"]').content = dict.desc || '';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    if (dict[el.dataset.i18n] !== undefined) el.textContent = dict[el.dataset.i18n];
  });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => { el.alt = dict[el.dataset.i18nAlt] || el.alt; });
  document.querySelectorAll('[data-i18n-list]').forEach(ul => {
    ul.replaceChildren(...(dict[ul.dataset.i18nList] || '').split('|').filter(Boolean).map(t => {
      const li = document.createElement('li'); li.textContent = t.trim(); return li;
    }));
  });
  document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  safeSet('lang', lang);
  const url = new URL(location); url.searchParams.set('lang', lang);
  history.replaceState(null, '', url);
}

// Contact form: validate, then open the visitor's mail app (no backend, no stored data).
const TO = ['your.public.email', 'example.com'].join('@'); // replace with a PUBLIC address
function bindForm() {
  const f = document.getElementById('contact-form');
  f.addEventListener('submit', e => {
    e.preventDefault();
    const v = { name: f.name.value.trim(), email: f.email.value.trim(), msg: f.msg.value.trim() };
    const bad = {
      name: v.name.length < 2,
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email),
      msg: v.msg.length < 10
    };
    for (const k of ['name', 'email', 'msg']) {
      document.getElementById('e-' + k).textContent = bad[k] ? (dict['err_' + k] || '') : '';
    }
    if (Object.values(bad).some(Boolean)) return;
    const body = encodeURIComponent(`${v.msg}\n\n— ${v.name} (${v.email})`);
    location.href = `mailto:${TO}?subject=${encodeURIComponent('Website message')}&body=${body}`;
  });
}

document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
bindForm();
setLang(pickLang());
