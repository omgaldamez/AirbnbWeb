import { useEffect } from "react";

// URL pública del sitio. Cambiar aquí si se usa dominio propio.
export const SITE_URL = "https://omgaldamez.github.io/AirbnbWeb";

interface SeoProps {
  title: string;
  description: string;
  path: string; // "/", "/reglas"
}

function setMeta(selector: string, attr: "content" | "href", value: string) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

// Actualiza título, descripción, canónica y OG al navegar entre rutas.
// El contenido inicial para buscadores vive en index.html.
export function Seo({ title, description, path }: SeoProps) {
  useEffect(() => {
    const url = SITE_URL + (path === "/" ? "/" : path);
    document.title = title;
    setMeta('meta[name="description"]', "content", description);
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);
  }, [title, description, path]);

  return null;
}
