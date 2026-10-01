/**
 * Reveal al hacer scroll: cada bloque directo de una <section> de <main> entra con
 * fade + translateY, y los elementos de sus rejillas/listas entran en cascada.
 * Sin JS (o con prefers-reduced-motion) todo queda visible.
 */
const root = document.documentElement;
const MAX_STAGGER = 6;
const CHILD_ANIMATION_MS = 700 + 150 + MAX_STAGGER * 110;

/** Hijos que se animan en cascada: rejillas y listas con varios elementos en flujo normal. */
function staggerChildren(block: Element): HTMLElement[] {
  const groups = [block, ...block.querySelectorAll('*')].filter((el) => {
    const display = getComputedStyle(el).display;
    return display === 'grid' || el.tagName === 'OL' || el.tagName === 'UL';
  });
  const items: HTMLElement[] = [];
  groups.forEach((group) => {
    const kids = [...group.children].filter(
      (kid): kid is HTMLElement => kid instanceof HTMLElement && getComputedStyle(kid).position === 'static',
    );
    if (kids.length < 2 || kids.length > 12) return;
    kids.forEach((kid, i) => {
      kid.style.setProperty('--rv-i', String(Math.min(i, MAX_STAGGER)));
      items.push(kid);
    });
  });
  return items;
}

function reveal(block: Element) {
  block.classList.add('in');
  io.unobserve(block);
  // Terminada la cascada se retira la marca para no pisar las transiciones propias (hover, etc.)
  const kids = block.querySelectorAll('[data-rv-child]');
  setTimeout(() => kids.forEach((kid) => kid.removeAttribute('data-rv-child')), CHILD_ANIMATION_MS + 200);
}

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) reveal(entry.target);
    });
  },
  // Se dispara cuando el bloque ya asoma ~18% por encima del borde inferior: da tiempo a ver la animación
  { threshold: 0, rootMargin: '0px 0px -18% 0px' },
);

const blocks = [...document.querySelectorAll('main section > div, main section > img')];
blocks.forEach((block) => {
  staggerChildren(block).forEach((kid) => kid.setAttribute('data-rv-child', ''));
  block.setAttribute('data-rv', '');
});

// El estado oculto ya está pintado (script inline del <head>); se espera un instante para que
// los bloques visibles al cargar (hero) se vean entrar en lugar de aparecer ya terminados.
(window as unknown as { __rvReady: boolean }).__rvReady = true;
requestAnimationFrame(() =>
  setTimeout(() => {
    blocks.forEach((block) => io.observe(block));
  }, 200),
);

// Red de seguridad: un bloque corto al final de la página podría no llegar nunca a la zona de disparo
const footer = document.querySelector('footer');
if (footer) {
  const footerIo = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    document.querySelectorAll('[data-rv]:not(.in)').forEach(reveal);
    footerIo.disconnect();
  });
  footerIo.observe(footer);
}

root.classList.add('rv-on');
