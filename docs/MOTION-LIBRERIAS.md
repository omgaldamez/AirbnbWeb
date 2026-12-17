# Librerías para motion graphics y mapas

Última actualización: 2026-12-17

## Qué hay hoy en el sitio

- **Video de un minuto** (`public/media/casa-angelica-motion.mp4`, 10 escenas): animación hecha en HTML con una línea de tiempo cuadro por cuadro, filmada con Playwright y codificada con ffmpeg. La fuente vive en `_local/motion/` (`motion60.html`, `render60.py`).
- **Recorrido narrativo** con transición hexagonal: SVG, CSS e IntersectionObserver, sin librería.
- **Mapa de Huatulco** (`src/components/HuatulcoMap.tsx`): costa real de OpenStreetMap vía `@geo-maps/earth-coastlines-250m` (datos ODbL, crédito en la página), suavizada y animada con CSS.

Funciona, pero el resultado se siente básico porque todo está hecho a mano. Las librerías de abajo dan más movimiento, mejores curvas y herramientas de edición.

## Candidatas

### Para producir el video (motion graphics programáticos)

| Librería | Licencia | Cómo trabaja | A favor | En contra |
|---|---|---|---|---|
| **Remotion** | Gratis para personas y equipos de hasta 3; licencia de empresa arriba de eso | Video con componentes de React | Mismo stack que el sitio, render por línea de comandos, muy maduro | La licencia cambia si el equipo crece |
| **Motion Canvas** | MIT | TypeScript con generadores, dibuja en un `<canvas>`, editor con vista previa | Abierta, curvas y secuencias muy cuidadas, ideal para gráficos animados | Proyecto con poca actividad reciente |
| **Revideo** | MIT | Fork de Motion Canvas con audio y render por API | Alternativa abierta a Remotion, buen render a MP4 | Comunidad más chica |
| **Theatre.js** | Núcleo Apache 2.0; editor (studio) AGPL, solo se usa al diseñar | Editor visual de keyframes sobre DOM, SVG o Three.js | Se ajusta la animación a mano con curvas, como en After Effects | Desarrollo pausado mientras preparan la versión 1.0 |

### Para animar dentro de la página

| Librería | Licencia | Uso sugerido |
|---|---|---|
| **GSAP** (con ScrollTrigger, DrawSVG, MorphSVG, SplitText) | Licencia propia sin costo, uso comercial permitido | Escenas ligadas al scroll, trazos que se dibujan, texto por letras |
| **Motion** (antes Framer Motion) | MIT | Animaciones de interfaz en React, ligeras |
| **Rive** | Runtimes MIT; editor en rive.app | Ilustraciones animadas e interactivas (por ejemplo, la alberca con luces que se encienden), archivos muy ligeros |
| **Lottie / dotLottie** | Formato y reproductores abiertos | Animaciones hechas en After Effects o Lottie Creator |

### Para el mapa

| Librería | Licencia | Uso sugerido |
|---|---|---|
| **MapLibre GL JS** | BSD-3 | Mapa vectorial real con rutas animadas; necesita un servidor de mosaicos (tiles) |
| **D3-geo** | ISC | Proyectar el GeoJSON de la costa a SVG con más control; ya hacemos algo parecido a mano |
| **@geo-maps/earth-coastlines-250m** | Código MIT, datos ODbL (OpenStreetMap) | Es la fuente actual de la costa |

## Recomendación inicial

1. **Video:** probar **Remotion** primero (React, mismo stack; la licencia gratuita aplica a Omar como persona). Si se busca algo totalmente abierto, **Revideo**.
2. **Página:** **GSAP** para la portada y el mapa (DrawSVG para la costa y las rutas, ScrollTrigger para el recorrido).
3. **Ilustración:** **Rive** para una animación de la alberca de día a noche que reaccione al scroll.

Pendiente: comparar con las librerías del video que Omar va a compartir.
