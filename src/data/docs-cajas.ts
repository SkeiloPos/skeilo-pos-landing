/**
 * Contenido de /docs/cajas: el flujo completo del módulo de Caja, en el orden en que se usa.
 * Cada regla de aquí está verificada contra el backend (`pos-backend/app/api/v1/cash`) y el
 * módulo `cash-register` del POS; si esas reglas cambian, este archivo es el único que se toca.
 */
import type { DocPhase } from './docs';
import crearCaja from '../assets/docs/cajas/crear-caja.webp';
import cajaCreada from '../assets/docs/cajas/caja-creada.webp';
import abrirTurno from '../assets/docs/cajas/abrir-turno.webp';
import turnoAbierto from '../assets/docs/cajas/turno-abierto.webp';
import registrarIngreso from '../assets/docs/cajas/registrar-ingreso.webp';
import registrarEgreso from '../assets/docs/cajas/registrar-egreso.webp';
import registrarRetiro from '../assets/docs/cajas/registrar-retiro.webp';
import arqueoConteo from '../assets/docs/cajas/arqueo-conteo.webp';
import arqueoObservacion from '../assets/docs/cajas/arqueo-observacion.webp';
import reporteCierre from '../assets/docs/cajas/reporte-cierre.webp';
import estadoCajas from '../assets/docs/cajas/estado-cajas.webp';
import historialCierres from '../assets/docs/cajas/historial-cierres.webp';

/** Vocabulario del módulo, para quien llega sin saber qué es un turno o un arqueo. */
export const CAJAS_CONCEPTS = [
  {
    term: 'Caja',
    text: 'El puesto de cobro de tu local, por ejemplo «Caja principal». Cuántas puedes crear depende de tu plan.',
  },
  {
    term: 'Turno',
    text: 'El periodo entre que abres la caja con un fondo inicial y la cierras contando el efectivo. Cada caja tiene un solo turno abierto a la vez, y sin turno abierto no se puede cobrar en el POS.',
  },
  {
    term: 'Efectivo esperado',
    text: 'Lo que el sistema calcula que debería haber en el cajón. Solo cuenta el efectivo, no las transferencias ni las tarjetas.',
  },
  {
    term: 'Arqueo',
    text: 'El conteo de billetes y monedas al cerrar el turno. Se compara con el efectivo esperado y la diferencia queda registrada.',
  },
  {
    term: 'Quién la usa',
    text: 'Administradores y cajeros. El administrador, además, crea las cajas, ve el estado de todas y consulta el historial de cierres. Meseros y cocina no ven este módulo.',
  },
] as const;

export const CAJAS_PHASES: DocPhase[] = [
  {
    id: 'crear-caja',
    title: 'Crea tu caja',
    intro: 'Lo hace un administrador, una vez por cada caja. Si eres cajero y no ves ninguna, pídele que cree una.',
    steps: [
      {
        title: 'Crea la caja',
        body: [
          'Desde el menú, entra a «Caja». Escribe el nombre en el campo «Nueva caja» y toca «+ Crear caja». Mientras no exista ninguna, la lista te lo avisa: «No hay cajas registradas. Crea la primera para comenzar.»',
        ],
        notes: ['El nombre no se puede repetir, y el número de cajas que puedes crear depende de tu plan.'],
        figure: {
          src: crearCaja,
          alt: 'Pantalla Cajas sin cajas registradas, con el nombre «Caja Principal» escrito en el campo Nueva caja y el botón «+ Crear caja»',
          size: 'wide',
        },
      },
      {
        title: 'La caja queda lista, sin turno',
        body: [
          'La caja aparece en la lista con el estado «Sin turno». Las columnas Cajero, Apertura y Efectivo esperado se llenan cuando la caja tiene un turno abierto. Para empezar a trabajar, toca «Abrir turno».',
        ],
        figure: {
          src: cajaCreada,
          alt: 'Lista de cajas con Caja Principal en estado «Sin turno» y el botón «Abrir turno»',
          size: 'wide',
        },
      },
    ],
  },
  {
    id: 'abrir-turno',
    title: 'Abre el turno',
    intro: 'Un turno es una jornada de trabajo de la caja. Se abre con el efectivo que hay en el cajón al empezar.',
    steps: [
      {
        title: 'Elige la caja y escribe el fondo inicial',
        body: [
          'Selecciona la caja. El cajero es tu usuario y no se puede cambiar. En «Fondo inicial» escribe el efectivo con el que arranca el cajón y toca «Abrir caja y comenzar turno».',
        ],
        notes: [
          'El fondo inicial es obligatorio y tiene que ser mayor a cero.',
          'Una caja no puede tener dos turnos abiertos a la vez.',
          'La apertura queda auditada con fecha, hora, caja y cajero.',
        ],
        figure: {
          src: abrirTurno,
          alt: 'Formulario Abrir caja con la caja seleccionada, el cajero y el fondo inicial escrito',
          size: 'narrow',
        },
      },
      {
        title: 'Ya estás en turno',
        body: [
          'Se abre el Resumen de caja. Arriba ves la caja, el estado «Abierta» y cuánto tiempo llevas en turno. El banner morado muestra el efectivo esperado en caja; al empezar es igual al fondo inicial.',
          'Debajo están las tarjetas del turno (fondo inicial, ventas por método de pago, ingresos, egresos y retiros) y, más abajo, la línea de tiempo de movimientos. Desde este momento, todo lo que cobres en el POS se suma a este turno.',
        ],
        notes: [
          'Efectivo esperado = fondo inicial + ventas en efectivo + ingresos − egresos − retiros.',
          'Solo cuenta el efectivo. Lo cobrado por transferencia o tarjeta aparece en su tarjeta de ventas, pero no cambia lo que debe haber en el cajón. El cambio que entregas ya está descontado de las ventas en efectivo.',
          'Las cifras se recalculan cuando abres el Resumen de caja y cada vez que registras un movimiento.',
        ],
        link: { href: '/docs/pos/checkout-cocina', label: 'Cómo se cobra un pedido' },
        figure: {
          src: turnoAbierto,
          alt: 'Resumen de caja de un turno recién abierto, con las acciones Ingreso, Egreso, Retiro y Cerrar turno, el efectivo esperado y las tarjetas de fondo inicial, ingresos, egresos y retiros',
          size: 'wide',
        },
      },
    ],
  },
  {
    id: 'movimientos',
    title: 'Registra el efectivo que entra y sale',
    intro:
      'Las ventas se registran solas al cobrar. Lo que no es una venta (un aporte de dinero, un gasto, una consignación) lo registras tú con «+ Ingreso», «− Egreso» y «↓ Retiro», en el Resumen de caja. Los tres piden una categoría, un valor y una observación opcional.',
    steps: [
      {
        title: 'Ingreso: dinero que entra al cajón',
        body: [
          'Úsalo para sumar dinero que no viene de una venta: cambio inicial, préstamo de caja, un ajuste u otro. Elige la categoría y el método de pago, escribe el valor y, si quieres, una observación.',
          'Para repartir un mismo ingreso entre dos métodos (por ejemplo, una parte en efectivo y otra en Nequi), toca «Agregar otro método». Aparece cuando tu negocio tiene al menos dos métodos de pago activos.',
        ],
        notes: [
          'Solo el ingreso en efectivo suma al efectivo esperado. Un ingreso por otro método queda registrado como «Ingresos digitales» y no cambia lo que debe haber en el cajón.',
        ],
        figure: {
          src: registrarIngreso,
          alt: 'Ventana Registrar ingreso con categoría Cambio inicial, método de pago Efectivo, valor y el botón Agregar otro método',
          size: 'narrow',
        },
      },
      {
        title: 'Egreso: dinero que sale para pagar algo',
        body: [
          'Úsalo cuando pagas algo con efectivo del cajón: gastos menores, un pago a domiciliario u otro. Elige la categoría y escribe el valor.',
          'Los egresos siempre salen en efectivo, por eso no piden método de pago. Restan del efectivo esperado.',
        ],
        figure: {
          src: registrarEgreso,
          alt: 'Ventana Registrar egreso con la categoría Pago a domiciliario y el valor escrito',
          size: 'narrow',
        },
      },
      {
        title: 'Retiro: sacar efectivo de la caja',
        body: [
          'Úsalo para sacar efectivo del cajón sin que sea un gasto, por ejemplo para consignarlo en el banco o guardarlo por seguridad. También es siempre en efectivo y resta del efectivo esperado.',
          'La diferencia con el egreso es de control: el egreso es plata que se gastó; el retiro es plata que sigue siendo del negocio pero ya no está en el cajón.',
        ],
        figure: {
          src: registrarRetiro,
          alt: 'Ventana Registrar retiro de efectivo con la categoría Consignación bancaria y el valor escrito',
          size: 'narrow',
        },
      },
      {
        title: 'Todo queda en la línea de tiempo',
        body: [
          'Cada movimiento aparece en «Línea de tiempo de movimientos» con la hora, el tipo, el valor, el método, quién lo registró y la observación. Cambia entre «Tabla» y «Línea de tiempo» según cómo prefieras verlo.',
          'Un movimiento registrado no se edita ni se elimina, así que revisa el valor antes de tocar «Registrar».',
        ],
      },
    ],
  },
  {
    id: 'cerrar-turno',
    title: 'Cierra el turno',
    intro:
      'Cierra cuando termine la jornada. Antes, cobra y entrega los pedidos que sigan abiertos: con pedidos pendientes el sistema no deja cerrar.',
    steps: [
      {
        title: 'Toca «Cerrar turno» y cuenta el efectivo',
        body: [
          'Se abre el Arqueo de caja. Cuenta el efectivo que hay en el cajón, denominación por denominación: escribe la cantidad de cada billete y moneda, o usa − y +. Arriba ves el total contado y, abajo, la diferencia contra el efectivo esperado; ambos se actualizan mientras cuentas.',
          'Las denominaciones son las de tu negocio. Por defecto: billetes de $100.000 a $2.000 y monedas de $1.000 a $50.',
        ],
        notes: ['Estas cifras son una estimación. El total contado y la diferencia oficiales los calcula el servidor al cerrar.'],
        figure: {
          src: arqueoConteo,
          alt: 'Arqueo de caja con dos billetes de $100.000 contados: total contado estimado de $200.000 y diferencia de -$882.222 faltante',
          size: 'medium',
        },
      },
      {
        title: 'Explica cualquier diferencia',
        body: [
          'Si lo contado no coincide con lo esperado, el sistema lo marca: «Faltante» en rojo cuando hay menos efectivo del esperado, «Sobrante» en verde cuando hay más, y «Cuadre perfecto» cuando coincide.',
          'Cualquier diferencia, por pequeña que sea, exige una observación que la explique. Mientras falte, el botón «Confirmar arqueo y cerrar caja» sigue deshabilitado.',
        ],
        figure: {
          src: arqueoObservacion,
          alt: 'Arqueo de caja completo con total contado de $1.082.300, diferencia de $78 sobrante, la observación escrita y el botón Confirmar arqueo y cerrar caja habilitado',
          size: 'medium',
        },
      },
      {
        title: 'Confirma el cierre',
        body: [
          'Toca «Confirmar arqueo y cerrar caja». El turno se cierra y no se puede reabrir ni modificar.',
          'Si todavía hay pedidos sin cobrar, o ya cobrados pero sin marcar como entregados, el cierre se detiene y el sistema te muestra la lista de pedidos pendientes. Resuélvelos y vuelve a confirmar.',
        ],
        notes: [
          'Esta revisión es de todo el negocio, no solo de la caja que cierras: un pedido pendiente en cualquier caja bloquea el cierre. Los pedidos cancelados no cuentan.',
        ],
      },
      {
        title: 'Revisa el reporte de cierre',
        body: [
          'Al cerrar aparece el Reporte de cierre del turno: el resumen financiero, el arqueo (efectivo contado, diferencia y observación), el desglose del conteo por denominación con quién contó, y la lista de movimientos del turno.',
          '«Imprimir / Exportar reporte» abre el diálogo de impresión del navegador, donde puedes imprimirlo o guardarlo en PDF. «Iniciar nuevo turno» te devuelve al inicio para abrir otro.',
        ],
        notes: [
          'Así se leen los números de este ejemplo: $1.222.222 de fondo + $0 en ventas + $10.000 de ingresos − $50.000 de egresos − $100.000 de retiros = $1.082.222 esperados. Se contaron $1.082.300, así que hay $78 de sobrante.',
        ],
        figure: {
          src: reporteCierre,
          alt: 'Reporte de cierre de Caja principal con resumen financiero, arqueo con $78 de sobrante, desglose del conteo por denominación y movimientos del turno',
          size: 'wide',
        },
      },
    ],
  },
  {
    id: 'supervisar',
    title: 'Supervisa tus cajas',
    intro: 'Estas dos vistas son solo para administradores.',
    steps: [
      {
        title: 'Estado de cada caja',
        body: [
          'La lista de Cajas muestra qué cajas tienen un turno abierto, quién es el cajero, a qué hora abrió y cuánto efectivo se espera en cada una. Con «Operar» entras al Resumen de caja de un turno abierto; con «Abrir turno» empiezas uno nuevo en una caja libre.',
        ],
        figure: {
          src: estadoCajas,
          alt: 'Lista de cajas con Caja principal en estado «Turno abierto», el cajero, la hora de apertura, el efectivo esperado y el botón Operar',
          size: 'wide',
        },
      },
      {
        title: 'Consulta el historial de cierres',
        body: [
          'Desde «Historial de cierres» ves cada turno cerrado: caja, cajero, fecha de cierre, base (el fondo inicial), efectivo contado y diferencia. Puedes filtrar por caja.',
          '«Ver reporte» abre el reporte de cierre completo de ese turno.',
        ],
        figure: {
          src: historialCierres,
          alt: 'Historial de cierres con el turno de cada caja, su base, el efectivo contado, la diferencia (sobrante o cuadre perfecto) y el botón Ver reporte',
          size: 'wide',
        },
      },
    ],
  },
];
