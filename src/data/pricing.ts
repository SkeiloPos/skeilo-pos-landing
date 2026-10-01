export interface Plan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  recommended: boolean;
}

export const PLANS: Plan[] = [
  {
    name: 'Local',
    price: '$XX.XXX',
    period: '/mes',
    description: 'Para un punto de venta que quiere dejar el papel.',
    features: ['POS y cobro', 'Pedidos digitales', 'Pantalla de preparación', 'Inventario básico', 'Reportes del día'],
    cta: 'Solicitar demo',
    recommended: false,
  },
  {
    name: 'Crecimiento',
    price: '$XX.XXX',
    period: '/mes',
    description: 'Para locales con mucho movimiento o mesas.',
    features: ['Todo lo de Local', 'Pedidos por QR', 'Promociones', 'Inventario con alertas', 'Reportes completos'],
    cta: 'Solicitar demo',
    recommended: true,
  },
  {
    name: 'Cadena',
    price: 'A medida',
    period: '',
    description: 'Para varios puntos de venta.',
    features: ['Todo lo de Crecimiento', 'Varios locales en un panel', 'Roles y permisos por local', 'Acompañamiento en el arranque'],
    cta: 'Hablar con ventas',
    recommended: false,
  },
];

export const BILLING = [
  { term: 'Frecuencia', detail: 'Pago mensual por punto de venta.' },
  { term: 'Qué incluye', detail: 'Software, actualizaciones y soporte. [Detalle por confirmar]' },
  { term: 'Permanencia', detail: '[Condiciones por confirmar]' },
  { term: 'Equipos', detail: 'Funciona en tablet, computador o celular. [Opciones de hardware por confirmar]' },
];

export const ONBOARDING = [
  { n: '1', title: 'Demo con tu menú', text: 'Vemos tu operación y te mostramos cómo se vería con SkeiloPOS.' },
  { n: '2', title: 'Configuración', text: 'Cargamos productos, precios, toppings y usuarios.' },
  { n: '3', title: 'Capacitación corta', text: 'Tu equipo aprende a vender en una sesión. Si necesita un manual, no es SkeiloPOS.' },
  { n: '4', title: 'Primera hora pico', text: 'Empiezas a vender y te acompañamos en los primeros días.' },
];

export const FAQS = [
  { q: '¿Necesito saber de tecnología?', a: 'No. Si sabes usar un celular, sabes usar SkeiloPOS.' },
  { q: '¿Puedo usar la tablet que ya tengo?', a: '[Requisitos de equipo por confirmar]' },
  { q: '¿Qué pasa si se cae el internet?', a: '[Comportamiento sin conexión por confirmar]' },
  { q: '¿Puedo cambiar de plan?', a: '[Política de cambio de plan por confirmar]' },
];
