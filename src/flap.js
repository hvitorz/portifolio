// Split-flap board: turns each [data-flap] text into flap cells and spins them
// through the board's alphabet until they land on the real characters.
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZÁÂÃÉÊÍÓÔÕÚÇ0123456789';
const STEP_MS = 55;

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function build(el) {
  const text = el.textContent.trim();
  el.textContent = '';
  const cells = [];
  for (const word of text.split(' ')) {
    const w = document.createElement('span');
    w.className = 'word';
    for (const char of word) {
      const cell = document.createElement('span');
      cell.className = 'cell' + (char === '|' ? ' is-sep' : '');
      const ch = document.createElement('span');
      ch.className = 'ch';
      ch.textContent = char;
      cell.append(ch);
      w.append(cell);
      cells.push({ cell, ch, final: char });
    }
    el.append(w);
  }
  return cells;
}

function spin(cells) {
  if (reduceMotion()) return;
  cells.forEach(({ cell, ch, final }, i) => {
    if (!/[A-ZÁÂÃÉÊÍÓÔÕÚÇ0-9]/.test(final)) return;
    let steps = 5 + ((i * 7) % 9) + Math.floor(i / 3);
    const tick = () => {
      cell.classList.remove('tick');
      void cell.offsetWidth; // restart the leaf animation
      cell.classList.add('tick');
      if (steps <= 0) { ch.textContent = final; return; }
      ch.textContent = ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
      steps -= 1;
      setTimeout(tick, STEP_MS);
    };
    setTimeout(tick, i * 18);
  });
}

export function initFlaps() {
  const boards = [...document.querySelectorAll('[data-flap]')].map((el) => ({ el, cells: build(el) }));
  const hero = boards.filter((b) => b.el.closest('.hero'));
  const rest = boards.filter((b) => !b.el.closest('.hero') && !b.el.hasAttribute('data-flap-static'));

  hero.forEach((b, i) => setTimeout(() => spin(b.cells), 150 + i * 260));

  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const b = rest.find((r) => r.el === e.target);
      if (b) spin(b.cells);
      io.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -15% 0px' });
  rest.forEach((b) => io.observe(b.el));
}
