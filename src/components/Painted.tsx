import { useEffect, useRef, useState } from "react";

const base = import.meta.env.BASE_URL;

// Elementos pintados en acuarela (los mismos del video). Son decorativos: sin texto alternativo.
// Al entrar en pantalla se descubren con un trazo de pincel de izquierda a derecha.
const SIZES: Record<string, [number, number]> = {
  bienteveo: [870, 562], carpintero: [390, 1140], sol: [288, 284], pajaros: [350, 132], palmera: [432, 762],
  mar: [1080, 110], ramita1: [114, 134], ramita2: [110, 132], bahia: [1080, 1180],
};

export function Painted({ name, className = "", reveal = true }: { name: keyof typeof SIZES | string; className?: string; reveal?: boolean }) {
  const ref = useRef<HTMLImageElement>(null);
  const [shown, setShown] = useState(!reveal);
  useEffect(() => {
    if (!reveal) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { rootMargin: "0px 0px -10% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [reveal]);
  const [w, h] = SIZES[name] || [400, 400];
  return (
    <img
      ref={ref}
      src={`${base}images/acuarela/${name}.webp`}
      alt=""
      aria-hidden="true"
      width={w}
      height={h}
      loading="lazy"
      decoding="async"
      draggable={false}
      data-shown={shown}
      className={`painted pointer-events-none select-none ${className}`}
    />
  );
}

// Nota escrita a mano, como en el video.
export function HandNote({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`hand ${className}`}>{children}</p>;
}
