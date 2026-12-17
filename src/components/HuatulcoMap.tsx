import { useEffect, useRef, useState } from "react";
import { huatulcoMap } from "@/content/huatulcoMap";
import { listing, type Nearby } from "@/content/listing";
import { useLang } from "@/lib/i18n";

// Colores por tipo de lugar. La casa va en coral; el transporte en durazno para distinguirlo de las bahías.
const KIND: Record<Nearby["kind"], { fill: string; text: string; key: string }> = {
  bahia: { fill: "hsl(var(--foreground))", text: "#fff", key: "kindBahia" },
  lugar: { fill: "hsl(var(--primary))", text: "#fff", key: "kindLugar" },
  transporte: { fill: "hsl(var(--durazno))", text: "hsl(var(--foreground))", key: "kindTransporte" },
};

// Mapa minimalista y animado: la costa se dibuja, aparecen los lugares y las rutas punteadas desde la casa.
// Con "reducir movimiento" se muestra completo sin animación.
export function HuatulcoMap() {
  const { pick, t } = useLang();
  const ref = useRef<SVGSVGElement>(null);
  const [on, setOn] = useState(false);
  const { crop, points } = huatulcoMap;
  const casa = points.casa;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOn(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Ruta curva suave desde la casa; la curva alterna de lado para que las rutas no se encimen.
  const route = (x: number, y: number, i: number) => {
    const dx = x - casa.x, dy = y - casa.y, len = Math.hypot(dx, dy) || 1;
    const bend = (i % 2 ? 1 : -1) * Math.min(28, 8 + len * 0.12);
    const cx = (casa.x + x) / 2 - (dy / len) * bend, cy = (casa.y + y) / 2 + (dx / len) * bend;
    return `M${casa.x} ${casa.y} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x} ${y}`;
  };

  // El aeropuerto queda fuera del recorte: se marca en el borde izquierdo, a su misma altura.
  const placeOf = (id: Nearby["id"]) => {
    const pt = points[id];
    return pt.x < crop.x ? { x: crop.x + 14, y: pt.y, edge: true } : { ...pt, edge: false };
  };

  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:items-start">
      <figure className="m-0">
        <svg
          ref={ref}
          viewBox={`${crop.x} ${crop.y} ${crop.w} ${crop.h}`}
          className={`map-anim block h-auto w-full rounded-xl bg-[hsl(194_45%_90%)] ${on ? "is-on" : ""}`}
          role="img"
          aria-label={t("nearby")}
        >
          <path d={huatulcoMap.land} fill="hsl(var(--background))" />
          <path className="map-coast" d={huatulcoMap.coast} fill="none" stroke="hsl(var(--primary))" strokeWidth="1.6" pathLength={1} />
          {listing.nearby.map((n, i) => {
            const pt = placeOf(n.id);
            const c = KIND[n.kind];
            return (
              <g key={n.id} className="map-pin" style={{ transitionDelay: `${1.1 + i * 0.18}s` }}>
                <path d={route(pt.x, pt.y, i)} fill="none" stroke="hsl(var(--coral))" strokeWidth="1.2" strokeDasharray="2.5 4" strokeLinecap="round" />
                {pt.edge && <path d={`M${pt.x - 4} ${pt.y} l 6 -5 m -6 5 l 6 5`} stroke={c.fill} strokeWidth="1.6" fill="none" transform={`translate(-12 0)`} />}
                <circle cx={pt.x} cy={pt.y} r="9" fill={c.fill} />
                <text x={pt.x} y={pt.y + 3.6} textAnchor="middle" fontSize="10" fontWeight="600" fill={c.text}>
                  {i + 1}
                </text>
              </g>
            );
          })}
          <g className="map-pin" style={{ transitionDelay: "0.8s" }}>
            <circle cx={casa.x} cy={casa.y} r="15" fill="none" stroke="hsl(var(--coral))" strokeWidth="1.5" />
            <circle cx={casa.x} cy={casa.y} r="6.5" fill="hsl(var(--coral))" />
            <text x={casa.x} y={casa.y - 22} textAnchor="middle" fontSize="13" fontFamily="var(--font-display)" fill="hsl(var(--foreground))">
              {listing.name}
            </text>
          </g>
        </svg>
        <figcaption className="mt-3 text-sm text-muted-foreground">{t("mapCredit")}</figcaption>
      </figure>

      <div>
        <ul className="mb-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
          {(["bahia", "lugar", "transporte"] as const).map((k) => (
            <li key={k} className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full" style={{ background: KIND[k].fill }} aria-hidden="true" />
              {t(KIND[k].key)}
            </li>
          ))}
        </ul>
        <ol className="grid gap-2.5">
          {listing.nearby.map((n, i) => (
            <li key={n.id} className="flex items-center gap-4 rounded-xl bg-card px-4 py-3">
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold"
                style={{ background: KIND[n.kind].fill, color: KIND[n.kind].text }}
              >
                {i + 1}
              </span>
              <span className="flex-1">{pick(n.label)}</span>
              <span className="heading text-2xl text-primary">
                {n.minutes} <span className="font-sans text-sm text-muted-foreground">{t("minutes")}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-sm text-muted-foreground">{t("approxTimes")}</p>
      </div>
    </div>
  );
}
