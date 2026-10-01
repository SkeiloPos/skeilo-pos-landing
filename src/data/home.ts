export const HERO_HEADLINES = [
  ['Menos filas.', 'Más ventas.'],
  ['Tu heladería,', 'a otro ritmo.'],
  ['Del caos', 'a la velocidad.'],
] as const;

export const CLIENT_LOGO_SLOTS = Array.from({ length: 5 }, () => '[LOGO CLIENTE]');

/** Pedidos de ejemplo que se muestran en las tarjetas de la home. */
export const ORDER_ITEMS_MANGO = [{ qty: 2, name: 'Granizado de mango', note: 'gomitas' }];
export const ORDER_ITEMS_TARO = [{ qty: 1, name: 'Bubble tea de taro', note: 'sin hielo' }];

export const ABOUT_CHIPS = [
  { x: 4, y: 10, icon: 'bell-ring', text: 'Pedido #1043 listo', color: 'var(--color-primary-text)' },
  { x: 52, y: 6, icon: 'arrow-left-right', text: 'Transferencia validada', color: 'var(--color-secondary-text)' },
  { x: 6, y: 82, icon: 'triangle-alert', text: 'Stock bajo: pulpa de mango', color: 'var(--color-warning)' },
  { x: 56, y: 86, icon: 'circle-check', text: 'Caja cuadrada', color: 'var(--color-primary-text)' },
] as const;

export const WHY_TILES = [
  { icon: 'timer', eyebrow: 'Menos filas', title: 'Cobra en tres toques, aunque el local esté lleno.' },
  { icon: 'receipt', eyebrow: 'Pedidos claros', title: 'Sin papelitos ni letras que nadie entiende.' },
  { icon: 'package', eyebrow: 'Inventario', title: 'Te avisa antes de quedarte sin mango.' },
  { icon: 'chart-column', eyebrow: 'Control', title: 'Sabes qué vendes, en tiempo real.' },
] as const;

export const STEPS = [
  { n: 'Paso 1', title: 'Carga tu menú', text: 'Productos, precios, sabores y toppings. Lo hacemos contigo en la configuración.' },
  { n: 'Paso 2', title: 'Vende y cobra', text: 'Toca, agrega y cobra. El pedido llega directo a preparación.' },
  { n: 'Paso 3', title: 'Mira y controla', text: 'Ventas, inventario y caja del día, en tiempo real desde cualquier equipo.' },
] as const;

export const STOCK_SHORT = [
  { name: 'Pulpa de mango', status: 'stock_low' },
  { name: 'Perlas de tapioca', status: 'stock_ok' },
  { name: 'Leche de coco', status: 'stock_out' },
] as const;

export const PAYMENTS = [
  { name: 'Efectivo', amount: '$26.000', status: 'paid' },
  { name: 'Transferencia', amount: '$14.000', status: 'transfer_pending' },
  { name: 'Tarjeta', amount: '$19.000', status: 'paid' },
] as const;

export const SALES_SERIES = [12, 18, 15, 22, 30, 28, 41, 52, 48, 60];

export const ORBIT = [
  { x: 9, y: 220, icon: 'store', label: 'Caja', color: 'var(--color-primary-text)' },
  { x: 20, y: 140, icon: 'qr-code', label: 'Mesas QR', color: 'var(--color-secondary-text)' },
  { x: 34, y: 84, icon: 'flame', label: 'Preparación', color: 'var(--color-warning)' },
  { x: 66, y: 84, icon: 'package', label: 'Inventario', color: 'var(--color-text-secondary)' },
  { x: 80, y: 140, icon: 'credit-card', label: 'Pagos', color: 'var(--color-primary-text)' },
  { x: 91, y: 220, icon: 'chart-column', label: 'Reportes', color: 'var(--color-secondary-text)' },
] as const;
