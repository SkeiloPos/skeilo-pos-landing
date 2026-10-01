/** Header: barra de progreso de scroll, scrollspy de la home y menú móvil. */
const progress = document.querySelector<HTMLElement>('[data-scroll-progress]');
const navLinks = document.querySelectorAll<HTMLAnchorElement>('[data-nav]');
const spyIds = ['soluciones', 'precios', 'nosotros', 'contacto'];
// Solo hay scrollspy en la página que contiene las secciones ancladas (la home)
const hasSpy = spyIds.some((id) => document.getElementById(id));

function setCurrent(id: string) {
  navLinks.forEach((a) => {
    if (a.dataset.nav === id) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
}

function onScroll() {
  if (progress) {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
  }
  if (!hasSpy) return;
  let current = 'home';
  spyIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= 120) current = id;
  });
  setCurrent(current);
}

addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Menú móvil: panel superpuesto con animación (el estado vive en data-open)
const menuBtn = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const menu = document.getElementById('mobile-menu');
const scrim = document.querySelector<HTMLElement>('[data-menu-scrim]');

function setMenu(open: boolean) {
  if (!menuBtn || !menu) return;
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  menu.toggleAttribute('data-open', open);
  menu.toggleAttribute('inert', !open);
  scrim?.toggleAttribute('data-open', open);
}

const isOpen = () => menuBtn?.getAttribute('aria-expanded') === 'true';

menuBtn?.addEventListener('click', () => setMenu(!isOpen()));
scrim?.addEventListener('click', () => setMenu(false));
menu?.addEventListener('click', (e) => {
  if ((e.target as Element).closest('a')) setMenu(false);
});
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && isOpen()) {
    setMenu(false);
    menuBtn?.focus();
  }
});
// Al pasar al layout ancho el menú móvil deja de existir: se cierra para no reaparecer al volver
matchMedia('(min-width: 1040px)').addEventListener('change', (e) => {
  if (e.matches) setMenu(false);
});
