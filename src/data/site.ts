export const SITE_NAME = 'SkeiloPOS';
export const DEFAULT_TITLE = 'SkeiloPOS — POS para heladerías, granizados y bebidas frías';
export const DEFAULT_DESCRIPTION =
  'Sistema POS y de pedidos para heladerías, granizados, bubble tea y bebidas frías. Cobra más rápido, recibe pedidos claros y controla tu inventario.';

/** Enlaces principales del header (las 4 primeras son anclas de la home). */
export const NAV_LINKS = [
  { id: 'soluciones', label: 'Soluciones', href: '/#soluciones' },
  { id: 'precios', label: 'Precios', href: '/#precios' },
  { id: 'nosotros', label: 'Nosotros', href: '/#nosotros' },
  { id: 'docs', label: 'Documentación', href: '/docs' },
] as const;

export const FOOTER_LINKS = [
  { label: 'Inicio', href: '/' },
  { label: 'Soluciones', href: '/#soluciones' },
  { label: 'Precios', href: '/#precios' },
  { label: 'Nosotros', href: '/#nosotros' },
  { label: 'Documentación', href: '/docs' },
  { label: 'Contacto', href: '/#contacto' },
] as const;

export const SOCIAL_LINKS = ['Instagram', 'Facebook', 'TikTok', 'LinkedIn'] as const;
