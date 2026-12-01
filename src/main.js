import './styles.css';
import { initFlaps } from './flap.js';
import { initContact } from './contact.js';

function initClock() {
  const el = document.getElementById('relogio');
  if (!el) return;
  const fmt = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' });
  const tick = () => {
    const now = new Date();
    el.textContent = fmt.format(now);
    el.dateTime = now.toISOString();
  };
  tick();
  setInterval(tick, 15000);
}

function initGallery() {
  const img = document.getElementById('galeria-img');
  const link = document.getElementById('galeria-link');
  const caption = document.getElementById('galeria-legenda');
  const thumbs = [...document.querySelectorAll('.thumb')];
  if (!img) return;
  thumbs.forEach((t) => t.addEventListener('click', () => {
    if (t.getAttribute('aria-pressed') === 'true') return;
    thumbs.forEach((o) => o.setAttribute('aria-pressed', String(o === t)));
    img.classList.add('is-swapping');
    const next = new Image();
    next.src = t.dataset.src;
    next.decode().catch(() => {}).finally(() => {
      img.src = t.dataset.src;
      img.alt = t.dataset.alt;
      img.width = Number(t.dataset.w);
      img.height = Number(t.dataset.h);
      link.href = t.dataset.src;
      caption.textContent = t.dataset.caption;
      img.classList.remove('is-swapping');
    });
  }));
}

function initNavHighlight() {
  const links = new Map([...document.querySelectorAll('.nav a')].map((a) => [a.getAttribute('href').slice(1), a]));
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      links.forEach((a, id) => a.setAttribute('aria-current', String(id === e.target.id)));
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  links.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
}

initFlaps();
initClock();
initGallery();
initNavHighlight();
initContact();
