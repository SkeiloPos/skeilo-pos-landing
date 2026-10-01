export const BUSINESS_TYPES = ['Heladerías', 'Granizados', 'Bubble tea', 'Bebidas frías', 'Frappés y cafés'];

export interface Problem {
  n: string;
  quote: string;
  solution: string;
  icon: string;
  lead: string;
  points: string[];
}

export const PROBLEMS: Problem[] = [
  {
    n: '01',
    quote: 'Mi local se llena y las filas crecen.',
    solution: 'POS rápido + pedidos por QR',
    icon: 'shopping-cart',
    lead: 'Cobra en segundos y deja que parte de tus clientes pida desde la mesa.',
    points: [
      'Catálogo táctil con los productos que más vendes al frente.',
      'Pedidos QR que entran ya pagados.',
      'Caja y preparación trabajando al mismo tiempo.',
    ],
  },
  {
    n: '02',
    quote: 'Los pedidos llegan con errores.',
    solution: 'Pedidos digitales estructurados',
    icon: 'receipt',
    lead: 'Lo que se cobra es exactamente lo que se prepara. Sin papel de por medio.',
    points: [
      'Sabores, toppings y notas dentro del pedido.',
      'Pantalla de preparación en orden de llegada.',
      'Estados claros: nuevo, preparando, listo.',
    ],
  },
  {
    n: '03',
    quote: 'No sé exactamente qué estoy vendiendo.',
    solution: 'Reportes',
    icon: 'chart-column',
    lead: 'Ventas, productos y horas pico, en una pantalla que entiendes sin ser contador.',
    points: ['Ventas del día en tiempo real.', 'Productos más y menos vendidos.', 'Cierre de caja por método de pago.'],
  },
  {
    n: '04',
    quote: 'Pierdo tiempo controlando inventario.',
    solution: 'Inventario digital',
    icon: 'package',
    lead: 'Cada venta descuenta lo que usa. Tú solo revisas las alertas.',
    points: [
      'Descuento automático de insumos por receta.',
      'Alertas de stock bajo antes de agotarse.',
      'Registro de compras a proveedores.',
    ],
  },
  {
    n: '05',
    quote: 'Quiero que mi negocio se vea más moderno.',
    solution: 'Experiencia digital premium',
    icon: 'sparkles',
    lead: 'Tu mostrador se ve y se siente como el de una cadena. Tus clientes lo notan.',
    points: ['Interfaz limpia en tablet frente al cliente.', 'Menú QR con tu marca.', 'Pedidos sin gritos ni papelitos.'],
  },
];
