import { useEffect, useRef, useState, type ReactNode } from "react";

// Envuelve una foto: al entrar en pantalla, una cortina con borde de ola sube y la descubre.
// La foto real sigue siendo un <img> con srcset; la ola es una capa encima.
const W = 240;

function curtain(amp: number, len: number) {
  const pts: string[] = [];
  for (let x = 0; x <= W; x += 3) {
    const y = 100 + amp * Math.sin((x / len) * Math.PI * 2) + amp * 0.35 * Math.sin(((x * 1.8 + 11) / len) * Math.PI * 2);
    pts.push(`${x},${y.toFixed(2)}`);
  }
  return { fill: `M0,-2 L${pts.join(" L")} L${W},-2 Z`, crest: `M${pts.join(" L")}` };
}

const { fill, crest } = curtain(3.4, 62);

export function WaveReveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} data-shown={shown} className={`wave-reveal relative ${className}`}>
      {children}
      <svg aria-hidden="true" className="wave-curtain pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 200 104" preserveAspectRatio="none">
        <g className="wave-curtain-move">
          <path d={fill} className="fill-muted" />
          <path d={crest} fill="none" className="stroke-background" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
        </g>
      </svg>
    </div>
  );
}
