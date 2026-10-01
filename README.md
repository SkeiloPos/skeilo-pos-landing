# SkeiloPOS — landing

Sitio de marketing de SkeiloPOS (POS para heladerías, granizados y bebidas frías) construido con [Astro](https://astro.build).
Es el port 1:1 del diseño `SkeiloPOS Sitio.dc.html` (tema claro/oscuro, fotos, design system propio).

## Comandos

| Comando           | Acción                                   |
| :---------------- | :--------------------------------------- |
| `npm install`     | Instala dependencias                     |
| `npm run dev`     | Servidor de desarrollo en `localhost:4321` |
| `npm run build`   | Genera el sitio estático en `./dist/`    |
| `npm run preview` | Sirve el build localmente                |

## Rutas

| Ruta                | Contenido                                                                  |
| :------------------ | :------------------------------------------------------------------------- |
| `/`                 | Home + Soluciones + Precios + Nosotros + Contacto (una sola página con anclas `#soluciones`, `#precios`, `#nosotros`, `#contacto`) |
| `/docs`             | Documentación · introducción                                               |
| `/docs/inicio`      | Documentación · inicio rápido                                              |
| `/docs/[módulo]`    | Una página por módulo: `pos`, `pedidos`, `qr`, `inventario`, `promos`, `reportes`, `equipo`, `pagos` |
| `/privacidad`       | Política de privacidad                                                     |
| `/terminos`         | Términos y condiciones                                                     |

## Estructura

```
src/
├── assets/            Fotos y logos (se optimizan con <Image />: webp + srcset)
├── components/
│   ├── ui/            Design system: Button, Badge, StatusBadge, Icon, Input, Select, Checkbox,
│   │                  FeatureCard, PricingCard, MetricCard, ProductCard, OrderCard, Logo, ThemeToggle
│   ├── layout/        Header, Footer, WhatsAppButton
│   ├── home/ solutions/ pricing/ about/ contact/   Secciones de la página principal
│   ├── docs/          Layout, sidebar con buscador, vistas de documentación
│   └── legal/         Plantilla de páginas legales
├── data/              Contenido y datos tipados (textos, planes, FAQs, docs, legal…)
├── layouts/BaseLayout.astro   <html>, SEO, fuentes, tema, Header/Footer
├── pages/             Rutas
├── scripts/           JS de cliente (tema, reveal, header/scrollspy)
└── styles/global.css  Tokens del design system, base y utilidades
```

- **Estilos:** tokens CSS en `global.css` (dark por defecto; el tema light lo activa `html[data-theme="light"]`).
  Cada componente lleva su CSS acotado en su propio `<style>`.
- **Tema:** claro por defecto; la elección se guarda en `localStorage` (`skeilo-theme`) y se aplica con un script
  inline en `<head>` antes del primer pintado, sin parpadeo.
- **Iconos:** subconjunto de [Lucide](https://lucide.dev) v0.460 en `components/ui/icons.ts` (sin dependencia en runtime).
  Para añadir uno, copia sus nodos SVG a ese mapa.
- **JS de cliente:** solo lo necesario, con `<script>` de Astro: tema, reveal al scroll, barra de progreso y scrollspy,
  menú móvil, formulario de contacto, newsletter, buscador y voto de la documentación.

## Contenido pendiente (viene así del diseño)

Los textos entre corchetes son marcadores del diseño que deben completarse: logos y testimonio de clientes,
precios (`$XX.XXX`), datos de contacto del footer, razón social y textos legales, y respuestas de FAQ.
Los formularios de contacto y newsletter validan en el cliente pero **aún no envían datos a ningún backend**.
El botón de WhatsApp apunta a `https://wa.me/` sin número.

## Cambios respecto al diseño

La verificación contra el diseño original (capturas y geometría de texto en 1440/1280/1024/768/390 px, ambos temas)
da diferencias ≤ 0,1 px. Las únicas desviaciones intencionales:

- **Header a ≤ 480 px:** el original desbordaba 20 px a la derecha (el botón de menú quedaba fuera de pantalla);
  se reduce el `gap` en ese rango.
- **Formulario de contacto:** al enviarse, el original hacía `scrollTo(0, 0)` y dejaba la confirmación fuera de vista;
  aquí se desplaza hasta la confirmación y se le da foco.
- **Fotos:** se sirven en webp optimizado (≈ 1,6 MB → 30–140 KB por imagen).
- **Semántica:** un único `h1` por página (los títulos de sección de la home son `h2/h3`); los elementos que navegan
  son `<a>`, no `<button>`; checkboxes nativos accesibles; foco visible con teclado.
- **Extras:** títulos/descripciones por página y favicon (isotipo del logo).
