# SEO y GEO del sitio

Basado en lo que ya funciona en el portafolio (`omargaldamezn8ndashboard`): meta completas en `index.html`, JSON-LD, pantalla de carga con contenido real para rastreadores, `robots.txt`, `sitemap.xml`, `llms.txt` y fallback `404.html` para GitHub Pages. Aquí se adapta a un alojamiento.

## Lo que ya está montado

| Pieza | Archivo | Estado |
|---|---|---|
| Title, description, canonical, OG, Twitter | `index.html` | Con pendientes `[[ ]]` |
| JSON-LD `VacationRental` + `WebSite` | `index.html` | Con pendientes |
| Contenido visible sin JavaScript (splash) | `index.html` | Con pendientes |
| Meta por ruta al navegar | `src/components/Seo.tsx` | Listo |
| robots.txt (permite buscadores y bots de IA) | `public/robots.txt` | Listo, revisar URL |
| sitemap.xml | `public/sitemap.xml` | 3 rutas |
| llms.txt para asistentes de IA | `public/llms.txt` | Con pendientes |
| 404.html para rutas profundas | `vite.config.ts` | Listo |
| `lang` dinámico ES/EN | `src/lib/i18n.tsx` | Listo |

## Checklist antes del primer despliegue

1. Llenar todos los `[[ ]]` en `index.html`, `public/llms.txt` y `src/content/listing.ts`. Buscar con `grep -rn "\[\[" index.html public src`.
2. Crear `public/og-image.png` de 1200 x 630 con la mejor foto del lugar (sin texto encima o con texto mínimo).
3. Coordenadas en JSON-LD y `listing.ts`: aproximadas, redondeadas a 3 decimales.
4. `sameAs` del JSON-LD apunta al anuncio de Airbnb.
5. Validar JSON-LD en validator.schema.org.
6. Probar la vista previa al compartir (WhatsApp, LinkedIn) con la URL publicada.

## Después del despliegue

1. Google Search Console: verificar la propiedad (archivo HTML de verificación en `public/`, como en el portafolio) y enviar el sitemap.
2. Bing Webmaster Tools: importar desde Search Console.
3. Perfil de Google Business: evaluar si aplica para renta vacacional en la zona; si se crea, enlazar al sitio.
4. Enlazar el sitio desde perfiles propios (Instagram del lugar, LinkedIn, firma de correo).

## Palabras clave a trabajar

Definir con datos reales. Punto de partida para investigar:

- "departamento en [colonia] [ciudad]", "renta por noche [colonia]"
- "airbnb [colonia] [ciudad]" (la gente busca así)
- Intención por tipo de huésped: trabajo remoto, familia, cerca de [hospital / universidad / estadio / centro]
- Versión en inglés: "apartment rental [neighborhood] [city]", "where to stay in [city]"

Cada página nueva (por ejemplo, una guía de la zona) apunta a una intención distinta y entra al sitemap.

## Ideas de contenido con valor SEO

- Guía pública de la zona: dónde comer, cómo llegar del aeropuerto o la central, transporte. Contenido útil, sin datos privados.
- Preguntas frecuentes con marcado `FAQPage` en JSON-LD.
- Página por tipo de estancia (trabajo remoto, estancias largas) si el lugar lo justifica.

## Limitación conocida

Es una SPA: el HTML inicial es el mismo para todas las rutas, y Google ejecuta JavaScript para ver el contenido de cada página. Si las páginas internas tardan en indexarse, el siguiente paso es prerender en el build (por ejemplo `vite-plugin-prerender` o migrar a un generador estático como Astro). Decidirlo junto con la UI.
