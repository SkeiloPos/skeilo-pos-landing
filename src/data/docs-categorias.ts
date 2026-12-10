/**
 * Contenido de /docs/categorias: el flujo completo del módulo de Categorías, en el orden en que se usa.
 * Cada regla de aquí está verificada contra el backend (`pos-backend/app/api/v1/categories`, `menu` y
 * `cart`) y el módulo `categories` del POS; si esas reglas cambian, este archivo es el único que se toca.
 */
import type { DocConcept, DocPhase } from './docs';
import listaVacia from '../assets/docs/categorias/lista-vacia.webp';
import formulario from '../assets/docs/categorias/formulario.webp';
import lista from '../assets/docs/categorias/lista.webp';
import filtroOcultas from '../assets/docs/categorias/filtro-ocultas.webp';
import ocultarQr from '../assets/docs/categorias/ocultar-qr.webp';
import desactivar from '../assets/docs/categorias/desactivar.webp';

/** Vocabulario del módulo, para quien llega sin saber qué es el orden o la visibilidad en QR. */
export const CATEGORIAS_CONCEPTS: readonly DocConcept[] = [
  {
    term: 'Categoría',
    text: 'Un grupo de tu menú, por ejemplo «Bebidas frías» o «Postres». Cada producto pertenece a una categoría, así que créalas antes de cargar tus productos.',
  },
  {
    term: 'Orden',
    text: 'Un número que decide en qué posición aparece la categoría en el filtro del menú QR: a mayor número, aparece primero.',
  },
  {
    term: 'Activa o inactiva',
    text: 'Desactivar una categoría no la borra. Deja de mostrarse en el menú y de poder elegirse en los productos nuevos, pero se conserva y puedes volver a activarla.',
  },
  {
    term: 'Visible en el menú QR',
    text: 'Un interruptor aparte que decide si el cliente ve la categoría al pedir por QR. Ocultarla no la desactiva: tu equipo la sigue viendo en el POS.',
  },
  {
    term: 'Presentaciones',
    text: 'Las formas de vender un producto, por ejemplo «Vaso 12 oz». Si las asocias a una categoría, cada producto nuevo que crees en ella nace con una variante por cada presentación activa, con el precio en cero para que lo completes.',
  },
  {
    term: 'Quién la usa',
    text: 'Solo los administradores. Cajeros, meseros y cocina no ven este módulo.',
  },
];

export const CATEGORIAS_PHASES: DocPhase[] = [
  {
    id: 'crear-categoria',
    title: 'Crea tu primera categoría',
    intro:
      'Lo hace un administrador desde Catálogo → Categorías. Tu plan no limita cuántas puedes crear. Hazlo antes de cargar productos: cada producto se asigna a una categoría.',
    steps: [
      {
        title: 'Abre Categorías',
        body: [
          'En el menú lateral, dentro de «Catálogo», entra a «Categorías». Mientras no tengas ninguna, la pantalla te lo avisa: «Aún no hay categorías. Crea la primera categoría para comenzar.»',
          'Toca «Crear categoría», o «+ Nueva Categoría» arriba a la derecha.',
        ],
        figure: {
          src: listaVacia,
          alt: 'Pantalla Categorías sin categorías, con el mensaje «Aún no hay categorías», el botón «Crear categoría» y el botón «+ Nueva Categoría»',
          size: 'wide',
        },
      },
      {
        title: 'Completa el formulario',
        body: [
          'Se abre «Nueva categoría». «Nombre» es lo único obligatorio, por ejemplo «Bebidas frías». «Descripción» es una nota para ti y tu equipo: no se muestra al cliente en el menú QR.',
          '«Orden» es opcional. Si lo dejas en «Automático», la categoría toma el siguiente número y queda primera en el filtro del menú QR. Si escribes uno, a mayor número aparece antes.',
          '«Presentaciones» también es opcional: marca las que quieras que traiga cada producto nuevo de esta categoría. Si todavía no creaste ninguna, el formulario te avisa y las creas desde «Presentaciones».',
        ],
        notes: [
          'El nombre no se puede repetir: si ya existe una categoría con ese nombre, el formulario te lo avisa.',
          'Las presentaciones solo afectan a los productos que crees después; los que ya existen no cambian.',
        ],
        figure: {
          src: formulario,
          alt: 'Formulario Nueva categoría con el nombre «Bebidas frías» y la descripción «Jugos, limonadas y gaseosas», el orden en Automático y el aviso de que aún no hay presentaciones en el catálogo',
          size: 'narrow',
        },
      },
      {
        title: 'Guarda y revisa la lista',
        body: [
          'Toca «Guardar». La categoría aparece en la lista con su nombre, descripción, orden y el estado «Activa», y con el interruptor de «Menú QR» encendido: queda visible para quien pide por QR.',
          'En «Acciones» tienes el lápiz para editarla y el círculo para desactivarla.',
        ],
        notes: [
          'Cada categoría nueva recibe el siguiente número de orden, así que la última que creas queda primera en el filtro del menú QR. Si no te sirve, edítala y cambia el número.',
        ],
        figure: {
          src: lista,
          alt: 'Lista con dos categorías activas, «Bebidas frías» con orden 1 y «Postres» con orden 2, ambas visibles en el menú QR y con las acciones Editar y Desactivar',
          size: 'wide',
        },
      },
    ],
  },
  {
    id: 'buscar-editar',
    title: 'Encuentra y edita tus categorías',
    intro: 'Cuando tengas varias, la lista te ayuda a ubicarlas y corregirlas sin crear nada de nuevo.',
    steps: [
      {
        title: 'Busca y filtra',
        body: [
          'Escribe parte del nombre en «Buscar por nombre…» para filtrar la lista. El selector de la derecha cambia la vista: «Todas», «Activas», «Inactivas» u «Ocultas en QR».',
          'Abajo eliges cuántas filas ver por página: 10, 20, 50 o 100.',
        ],
        figure: {
          src: filtroOcultas,
          alt: 'Lista filtrada con la opción «Ocultas en QR», que muestra solo la categoría «Postres» con el interruptor de Menú QR apagado',
          size: 'wide',
        },
      },
      {
        title: 'Edita una categoría',
        body: [
          'Toca el lápiz de la fila. Se abre el mismo formulario con los datos actuales: cambia el nombre, la descripción, el orden o las presentaciones, y toca «Guardar».',
        ],
      },
    ],
  },
  {
    id: 'menu-qr',
    title: 'Decide qué categorías ve el cliente en el QR',
    intro:
      'Quien pide desde su celular ve solo las categorías que están activas y visibles. Lo controlas con el interruptor de la columna «Menú QR».',
    steps: [
      {
        title: 'Oculta o muestra una categoría',
        body: [
          'Toca el interruptor de la fila. El cambio es inmediato, no pide confirmación y aparece un aviso, por ejemplo «Postres oculta del menú QR». La fila pasa a decir «Oculta en QR»; vuelve a tocarlo para mostrarla otra vez.',
          'Los clientes que ya tienen el menú abierto lo ven actualizarse solo, sin recargar la página.',
        ],
        notes: [
          'Solo un administrador puede cambiar la visibilidad en el menú QR.',
          'Ocultar una categoría no la desactiva: en el POS tu equipo la sigue viendo y vendiendo.',
          'Si un cliente ya había agregado productos de esa categoría a su carrito, al enviar el pedido el sistema los quita del carrito y le avisa que algunos productos ya no están disponibles. No se crea ningún pedido hasta que lo revise.',
        ],
        link: { href: '/docs/qr', label: 'Cómo funcionan los pedidos por QR' },
        figure: {
          src: ocultarQr,
          alt: 'Lista con «Bebidas frías» visible en el menú QR y «Postres» con el interruptor apagado y la etiqueta «Oculta en QR»',
          size: 'wide',
        },
      },
    ],
  },
  {
    id: 'desactivar',
    title: 'Desactiva lo que ya no uses',
    intro: 'Desactivar es la forma de «borrar» una categoría: no se elimina nada, solo deja de usarse.',
    steps: [
      {
        title: 'Desactiva la categoría',
        body: [
          'Toca el círculo rojo de la fila («Desactivar»). Se aplica al instante y sin confirmación: el estado pasa a «Inactiva» y la fila se ve atenuada.',
          'Mientras esté inactiva, la categoría deja de aparecer en el menú, tanto en el POS como en el QR, y no se puede elegir al crear productos. Sus productos no se borran.',
        ],
        notes: [
          'El interruptor de «Menú QR» queda bloqueado mientras la categoría esté inactiva: «Activa la categoría para controlar su visibilidad en QR».',
          'Si un cliente tenía productos de esa categoría en el carrito, pasa lo mismo que al ocultarla: se quitan al enviar el pedido.',
          'A diferencia del interruptor de «Menú QR», desactivar no actualiza en vivo los menús que ya están abiertos: los clientes lo verán al volver a cargar el menú.',
        ],
        figure: {
          src: desactivar,
          alt: 'Lista con «Postres» en estado «Inactiva», la fila atenuada, el interruptor de Menú QR bloqueado con el aviso «Activa la categoría para controlar su visibilidad en QR» y el círculo verde para activarla',
          size: 'wide',
        },
      },
      {
        title: 'Vuelve a activarla cuando la necesites',
        body: [
          'Las categorías inactivas siguen en la lista: filtra por «Inactivas» para encontrarlas. Toca el círculo verde («Activar») y la categoría vuelve al menú.',
          'Recupera la visibilidad en el QR que tenía antes: si estaba oculta, sigue oculta hasta que la muestres con el interruptor.',
        ],
      },
    ],
  },
];
