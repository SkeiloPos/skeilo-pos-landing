/**
 * Tema claro/oscuro. El atributo data-theme lo fija un script inline en <head>
 * (para evitar el parpadeo); aquí solo se gestiona el botón y la persistencia.
 */
const STORAGE_KEY = 'skeilo-theme';

const isLight = () => document.documentElement.getAttribute('data-theme') !== 'dark';

function syncToggles() {
  const light = isLight();
  document.querySelectorAll<HTMLElement>('[data-theme-toggle]:not([data-has-label])').forEach((btn) => {
    // Solo los botones de icono necesitan estado accesible; los que llevan texto ya lo describen
    btn.setAttribute('aria-pressed', String(!light));
    btn.setAttribute('aria-label', light ? 'Cambiar a tema oscuro' : 'Cambiar a tema claro');
  });
}

function toggleTheme() {
  const next = isLight() ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* almacenamiento no disponible: el cambio aplica solo a esta visita */
  }
  syncToggles();
}

document.addEventListener('click', (e) => {
  if ((e.target as Element).closest('[data-theme-toggle]')) toggleTheme();
});
syncToggles();
