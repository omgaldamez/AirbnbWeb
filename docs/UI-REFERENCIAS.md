# Referencias de UI: Casa de Angélica

Última actualización: 2026-12-16 (segunda ronda)

## Brief

- **Sujeto:** Casa de Angélica, cuatro habitaciones independientes en La Crucecita, Huatulco. Cada una con baño propio, terraza, dos camas individuales que se unen en king, aire acondicionado. Alberca de 12 x 3 m con jets de hidromasaje e iluminación nocturna, palapa, jardín, vista a la sierra y desayuno de lunes a viernes.
- **Público:** parejas y viajeros solos que buscan descanso; grupos de hasta 8 que rentan las cuatro; viajeros de trabajo.
- **Trabajo principal de la página:** que en diez segundos se entienda qué es, dónde está y cómo se reserva, y que el botón lleve a la habitación correcta en Airbnb.

## Qué hace que un sitio se vea generado por IA

Resumen de lo que repiten las guías de diseño revisadas:

- La estructura de siempre: hero centrado, tres tarjetas con ícono, testimonios, CTA. Sale de los ejemplos de shadcn/ui, Tailwind UI y las plantillas de Vercel, y los modelos la copian por patrón.
- Tipografías por defecto (Inter, Roboto), degradados morados y tarjetas idénticas con la misma sombra.
- El "lujo editorial" automático: fondo crema, serif de alto contraste y acento terracota. Para un alojamiento es la trampa más probable.
- Animación de entrada en cada sección y hover en cada tarjeta.
- Textos de relleno que venden sin decir nada.

La corrección más rápida es mostrar el lugar real: una foto o un loop corto del sitio verdadero se ve propio porque el lugar es único. Para Casa de Angélica eso significa que la alberca, la sierra y las terrazas hacen el trabajo de diseño, y la UI decide cómo presentarlas.

## Repos y referencias revisados (segunda ronda)

| Referencia | Licencia | Stack | Lo que se toma | Lo que se deja |
|---|---|---|---|---|
| Aurea Residences (Dean Hope) | Sin verificar, gratis en GitHub | Astro 5, GSAP, Lenis | Narrativa por secciones y la idea de que el scroll se sienta como un solo movimiento | Torre de lujo, tono frío |
| ayhamdev/maison-noir | Sin verificar | Tailwind 3, Framer Motion, Lenis | Mismo Tailwind que nosotros; manejo de fotos grandes a pantalla completa | Estética negra de galería de arte |
| abshar777/studio-ivory | Sin verificar | HTML, GSAP, ScrollTrigger, Lenis | Sitio estático publicado en GitHub Pages, igual que el nuestro | Contenido de arquitectura |
| AURELIA (Asror Aliqulov) | Sin verificar, proyecto de portafolio | Vite, GitHub Actions, GitHub Pages | Mismo despliegue; motion editorial en hotel de costa | Flujo de reserva propio que no necesitamos |
| Ostrelle (Sanity) | De pago | Next.js, GSAP, Lenis | Idea: una sección que pasa del día a la noche | Precio y stack |
| greensock/GSAP | Licencia estándar sin costo (gratis para uso comercial, incluidos SplitText y DrawSVG; sin licencia MIT) | JS | Dibujar trazos SVG, secuencias de una sola animación | Nada |
| darkroomengineering/lenis | MIT (confirmar) | JS | Scroll suave en escritorio | En móvil se desactiva |

Las librerías de la primera ronda siguen vigentes: yet-another-react-lightbox, react-photo-album y Embla (todas MIT).

Nota: confirmar las licencias "sin verificar" antes de copiar código. Por ahora solo se toman como referencia visual.

## Tres direcciones visuales

Las tres usan el stack actual (Vite + React + Tailwind). Lo que cambia es la paleta, la tipografía, la composición y el momento de motion. Tipografías y colores son propuestas iniciales que se prueban en maqueta.

### Dirección 1. Cal y alberca

La casa tal como se ve en las fotos: muros blancos de cal, agua turquesa, sierra verde y el piso de petatillo. El color sale del lugar.

- **Paleta:** blanco cal `#F6F7F4`, turquesa alberca `#0B8BB3`, verde sierra `#2E5A3C`, tinta azul `#16313A`, petatillo `#B0653E` (solo en detalles pequeños, como la línea del piso).
- **Tipo:** Archivo en dos anchos. Expandida y pesada para títulos grandes que cruzan la foto; normal para el texto.
- **Composición:**

```
+----------------------------------------------+
| Casa de Angélica                ES | EN      |
|                                              |
|   [ loop de la alberca, ancho completo ]     |
|   Casa de Angélica (tipo enorme sobre agua)  |
|   La Crucecita, Huatulco                     |
|   [Elegir habitación]                        |
+----------------------------------------------+
| Cuatro habitaciones iguales, cada una con    |
| entrada propia.  [foto] [foto] [foto] [foto] |
| 1 | 2 | 3 | 4  -> enlace a su anuncio        |
+----------------------------------------------+
| La alberca de día / de noche (dos fotos)     |
| Desayuno, palapa y terraza (texto corrido)   |
+----------------------------------------------+
| Mapa aproximado | Reglas | Reseñas reales    |
+----------------------------------------------+
```

- **Lo memorable:** el nombre a gran escala sobre el agua en movimiento.
- **Pros:** la más honesta y rápida; depende de buenas fotos y un buen clip.
- **Contras:** si el video sale mal, todo el diseño pierde fuerza.

### Dirección 2. Del día a la noche

La alberca se ilumina de noche, y es lo que más distingue a la casa. La página sigue la hora real de Huatulco: de día se ve con luz de mañana y a partir del atardecer los tonos bajan y la alberca se enciende.

- **Paleta día:** cielo `#DCEFF3`, agua `#1BA3C6`, sierra `#3D6B47`, tinta `#1E2A30`.
- **Paleta noche:** cielo `#14233A`, agua iluminada `#3FD4E8`, sierra `#1F3328`, texto `#EEF3F1`.
- **Tipo:** Familjen Grotesk para títulos, Literata para el texto largo (reglas, descripción).
- **Composición:** igual a la Dirección 1, con una ilustración en el hero en lugar del video: silueta de la sierra, la casa y la alberca, con un arco de sol o luna que marca la hora.
- **Lo memorable:** visitar el sitio de noche y encontrar la alberca encendida.
- **Pros:** muy propia y difícil de confundir con otra; no depende del video.
- **Contras:** requiere ilustrar bien la silueta; es la opción con más trabajo de diseño.

### Dirección 3. Cuaderno de La Crucecita

Un sitio que se siente como una guía local impresa: el valor está en cómo se llega y qué hay cerca. Fotos con tratamiento de impresión a dos tintas (azul y verde) y un mapa dibujado de la zona.

- **Paleta:** papel `#FAFAF6`, tinta azul `#1F4E8C`, tinta verde `#3E7D4F`, gris lápiz `#5B6168`.
- **Tipo:** Bricolage Grotesque en títulos, Source Serif 4 en texto.
- **Composición:** portada con el mapa como imagen principal; habitaciones en formato de postal; una sección de "qué hay cerca" con tiempos aproximados a las bahías.
- **Lo memorable:** el mapa que se dibuja solo.
- **Pros:** fuerte para SEO local y para la página de ubicación; muy distinta a otros alojamientos.
- **Contras:** la alberca y las habitaciones quedan en segundo plano y son lo que vende.

## Opciones de motion graphic

Una sola animación principal por página. Todas respetan `prefers-reduced-motion` y se mantienen ligeras en móvil.

| Opción | Qué es | Herramienta | Peso aproximado | Va con |
|---|---|---|---|---|
| M1. Loop real | Clip de 6 a 10 s de la alberca con los jets, sin audio, en WebM y MP4 con imagen de respaldo | `<video>` nativo | 1 a 2 MB | Dirección 1 |
| M2. Reloj de luz | Ilustración SVG cuyo cielo, sol o luna y alberca cambian con la hora de Huatulco | SVG + CSS, o GSAP | Menos de 50 KB | Dirección 2 |
| M3. Mapa que se dibuja | Trazo desde La Crucecita hacia Chahué, Santa Cruz y Tangolunda, con minutos aproximados; zona general sin dirección exacta | SVG + GSAP DrawSVG | Menos de 60 KB | Dirección 3, o página de Ubicación en cualquiera |

M1 se graba con un celular: toma fija desde una esquina de la alberca, al atardecer con las luces encendidas. Es lo que más rinde por el esfuerzo.

## Recomendación

Dirección 1 con M1 en la portada y M3 en la página de Ubicación. Si quieren arriesgar más, la Dirección 2 es la que más destaca. Siguiente paso sugerido: hacer una maqueta del hero de las direcciones 1 y 2 con fotos reales para comparar en pantalla.

## Dirección visual elegida

MVP con la Dirección 1, Cal y alberca (2026-12-16).

- Paleta en `src/index.css`: cal `#F6F7F4`, tinta azul `#16313A`, agua `#0B8BB3`, sierra `#2E5A3C`, parota `#8A4B2A` (solo líneas finas).
- Tipografía: Archivo variable con eje de ancho, vía `@fontsource-variable/archivo` (SIL Open Font License, Omnibus-Type). Títulos al 118 a 125 % de ancho.
- Motion: recorrido narrativo con transición por celdas hexagonales, hecho con SVG, CSS e IntersectionObserver, sin librería. Respeta `prefers-reduced-motion`.
- Pendiente para la siguiente iteración: loop de la alberca en portada y mapa animado en Ubicación.

## Recordatorios

- Sin logo de Airbnb ni imitación de su interfaz.
- Las fotos y el clip del lugar son los protagonistas.
- Mobile first.
- Sin dirección exacta ni fotos donde se lean placas o números.
