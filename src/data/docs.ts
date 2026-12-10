import type { ImageMetadata } from 'astro';

/** Módulos del producto: alimentan el sidebar, la grilla «Módulos» y las páginas /docs/[módulo]. */
export interface DocFeature {
  key: string;
  tag: string;
  icon: string;
  title: string;
  what: string;
  why: string;
  change: string;
}

export const DOC_FEATURES: DocFeature[] = [
  {
    key: "pos",
    tag: "POS y cobro",
    icon: "shopping-cart",
    title: "Cobra en tres toques. Aunque la fila llegue a la puerta.",
    what: "Catálogo táctil, modificadores y cobro en la misma pantalla.",
    why: "Cada segundo en caja es un cliente que espera o que se va.",
    change: "La fila avanza mientras tu equipo atiende, no mientras calcula.",
  },
  {
    key: "pedidos",
    tag: "Pedidos digitales",
    icon: "receipt",
    title: "Cada pedido llega claro. Sin descifrar letras. Sin repetir preguntas.",
    what: "El pedido pasa de caja a preparación con cada detalle: sabor, toppings, notas.",
    why: "Un pedido mal leído es un producto rehecho y un cliente molesto.",
    change: "Preparación sabe qué hacer y en qué orden. Sin gritar comandas.",
  },
  {
    key: "qr",
    tag: "Pedidos por QR",
    icon: "qr-code",
    title: "Tus clientes piden desde la mesa. Tú solo preparas.",
    what: "Un menú QR por mesa. El cliente elige, paga y el pedido entra solo.",
    why: "Más pedidos sin sumar gente en caja.",
    change: "La fila se acorta en las horas en que más se forma.",
  },
  {
    key: "inventario",
    tag: "Inventario",
    icon: "package",
    title: "No vuelvas a descubrir que te falta producto cuando ya tienes clientes esperando.",
    what: "Cada venta descuenta insumos: pulpa, leche, perlas, vasos.",
    why: "Quedarte sin mango un sábado es vender menos y perder confianza.",
    change: "Compras a tiempo, con alertas de stock bajo antes del problema.",
  },
  {
    key: "categorias",
    tag: "Categorías",
    icon: "tags",
    title: "Un menú ordenado se encuentra rápido, en caja y en la mesa.",
    what: "Agrupa tus productos en categorías, define en qué orden aparecen y decide cuáles puede ver el cliente en el menú QR.",
    why: "Un menú sin orden hace perder tiempo en caja y confunde a quien pide desde el celular.",
    change: "Cada producto tiene su lugar y tú controlas qué categorías se pueden pedir por QR.",
  },
  {
    key: "promos",
    tag: "Promociones",
    icon: "tag",
    title: "Lanza un 2x1 en un minuto. Sin llamar a nadie.",
    what: "Crea promociones por día, horario o producto, y se aplican solas en caja.",
    why: "Las promos mueven los días lentos, si son fáciles de ejecutar.",
    change: "Tu equipo no tiene que recordar reglas: el sistema las aplica.",
  },
  {
    key: "reportes",
    tag: "Reportes",
    icon: "chart-column",
    title: "Deja de adivinar cómo va el negocio. Mira qué estás vendiendo.",
    what: "Ventas del día, productos más vendidos y horas pico, en tiempo real.",
    why: "Decidir con intuición sale caro. Con datos, sale mejor.",
    change: "Sabes qué reponer, qué promocionar y cuándo reforzar el equipo.",
  },
  {
    key: "usuarios",
    tag: "Usuarios",
    icon: "users",
    title: "Cada persona ve lo que necesita. Nada más.",
    what: "Usuarios con roles: caja, preparación, administración.",
    why: "Menos errores y más control sobre descuentos y anulaciones.",
    change: "Sabes quién vendió qué y el equipo trabaja sin confusiones.",
  },
  {
    key: "cajas",
    tag: "Cajas",
    icon: "banknote",
    title: "Abre con un fondo. Cierra con la caja cuadrada.",
    what: "Abre y cierra turnos de caja, registra el efectivo que entra y sale, y cuenta billetes y monedas al cierre.",
    why: "Sin un turno abierto y un conteo al final, nadie sabe si el efectivo del día es el que debería ser.",
    change: "Ves cuánto efectivo debe haber en la caja y cada turno cerrado queda con su reporte.",
  },
  {
    key: "pagos",
    tag: "Pagos",
    icon: "credit-card",
    title: "Efectivo, transferencia o tarjeta. Todo cuadra al cierre.",
    what: "Registra el método de cada pago y valida transferencias pendientes.",
    why: "La caja que no cuadra es dinero perdido o tiempo buscándolo.",
    change: "Cierre de turno en minutos, no en una hora con calculadora.",
  },
];

export const DOC_CAPABILITIES = [
  'Cobrar en segundos desde tablet, computador o celular.',
  'Recibir pedidos claros, sin papel.',
  'Aceptar pedidos por QR desde la mesa.',
  'Saber qué tienes en inventario y qué se acaba.',
  'Crear promociones sin complicaciones.',
  'Ver ventas y productos más vendidos en tiempo real.',
  'Dar a cada persona del equipo el acceso que necesita.',
];

/** Captura de pantalla de un paso. `size` fija el ancho máximo en la página (wide = columna completa). */
export interface DocFigure {
  src: ImageMetadata;
  alt: string;
  size: 'wide' | 'medium' | 'narrow';
}

/** Término del glosario «Antes de empezar» de una guía de módulo. */
export interface DocConcept {
  term: string;
  text: string;
}

/** Un paso numerado de un flujo: texto plano, reglas destacadas, enlace opcional y captura opcional. */
export interface DocStep {
  title: string;
  body: string[];
  /** Reglas del sistema que conviene resaltar (se muestran en un recuadro). */
  notes?: string[];
  link?: { href: string; label: string };
  figure?: DocFigure;
}

/** Tramo de un flujo: agrupa pasos que responden a una misma pregunta («¿cómo abro el turno?»). */
export interface DocPhase {
  /** Ancla de la sección dentro de la página (p. ej. `/docs/cajas#abrir-turno`). */
  id: string;
  title: string;
  intro?: string;
  steps: DocStep[];
}

export interface DocNavItem {
  /** Segmento de URL bajo /docs ('' = introducción). */
  slug: string;
  label: string;
  icon: string;
  /** Se muestra como subpágina, indentada bajo su módulo. */
  indent?: boolean;
}

/** Subpáginas de un módulo: flujos concretos que no caben en la tabla qué/por qué/qué cambia. */
export interface DocSubpage {
  /** key del DocFeature al que pertenece. */
  parent: string;
  /** Slug completo bajo /docs, p. ej. 'pos/checkout-cocina'. */
  slug: string;
  label: string;
}

export const DOC_SUBPAGES: DocSubpage[] = [
  { parent: 'pos', slug: 'pos/checkout-cocina', label: 'Checkout → cocina' },
];

export const DOC_NAV_GROUPS: { label: string; items: DocNavItem[] }[] = [
  {
    label: 'Empezar',
    items: [
      { slug: '', label: 'Introducción', icon: 'book-open' },
      { slug: 'inicio', label: 'Inicio rápido', icon: 'rocket' },
    ],
  },
  {
    label: 'Producto',
    items: DOC_FEATURES.flatMap((f) => [
      { slug: f.key, label: f.tag, icon: f.icon },
      ...DOC_SUBPAGES.filter((s) => s.parent === f.key).map((s) => ({
        slug: s.slug,
        label: s.label,
        icon: 'arrow-right',
        indent: true,
      })),
    ]),
  },
];

export const docHref = (slug: string) => (slug ? `/docs/${slug}` : '/docs');
