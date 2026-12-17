import { useEffect, useRef, useState } from "react";
import { scenes } from "@/content/listing";
import { useLang } from "@/lib/i18n";
import { HexImage } from "./HexImage";

// Recorrido narrativo (docs/MOTION-NARRATIVA.md).
// Escritorio: la foto queda fija a la izquierda y cambia por celdas hexagonales al avanzar el texto.
// Móvil: cada escena muestra su foto al entrar en pantalla.
export function Narrative() {
  const { pick } = useLang();
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [seen, setSeen] = useState<Set<number>>(() => new Set([0]));
  const refs = useRef<(HTMLElement | null)[]>([]);
  const activeRef = useRef(0);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const i = Number((e.target as HTMLElement).dataset.index);
          if (i !== activeRef.current) {
            setPrev(activeRef.current);
            activeRef.current = i;
            setActive(i);
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    // En móvil la foto se arma en cuanto la escena entra a la pantalla.
    const seenIo = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const i = Number((e.target as HTMLElement).dataset.index);
          setSeen((s) => (s.has(i) ? s : new Set(s).add(i)));
          seenIo.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    refs.current.forEach((el) => {
      if (!el) return;
      io.observe(el);
      seenIo.observe(el);
    });
    return () => {
      io.disconnect();
      seenIo.disconnect();
    };
  }, []);

  // Cuando termina de armarse la foto nueva, la anterior deja de mostrarse debajo.
  useEffect(() => {
    if (prev === null) return;
    const t = window.setTimeout(() => setPrev(null), 1100);
    return () => window.clearTimeout(t);
  }, [prev, active]);

  return (
    <section aria-label="Casa de Angélica" className="container mt-24 md:mt-32">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="hidden md:col-span-6 md:block">
          <div className="sticky top-24 aspect-[4/5] w-full overflow-hidden rounded-xl bg-muted">
            {scenes.map((s, i) => {
              const isActive = i === active;
              const isPrev = i === prev;
              return (
                <div
                  key={s.id}
                  className="absolute inset-0"
                  style={{ zIndex: isActive ? 2 : isPrev ? 1 : 0, visibility: isActive || isPrev ? "visible" : "hidden" }}
                  aria-hidden={!isActive}
                >
                  <HexImage photo={s.photo} shown={isActive || isPrev} ratio={0.8} large />
                </div>
              );
            })}
          </div>
        </div>

        <ol className="md:col-span-5 md:col-start-8">
          {scenes.map((s, i) => (
            <li
              key={s.id}
              data-index={i}
              ref={(el) => (refs.current[i] = el)}
              className="flex flex-col justify-center py-10 md:min-h-[85vh] md:py-0"
            >
              <div className="mb-6 aspect-[4/3] w-full overflow-hidden rounded-xl bg-muted md:hidden">
                <HexImage photo={s.photo} shown={seen.has(i)} ratio={4 / 3} />
              </div>
              <h2 className="heading text-3xl md:text-4xl">{pick(s.title)}</h2>
              <p className="mt-4 max-w-prose text-lg leading-relaxed text-muted-foreground">{pick(s.text)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
