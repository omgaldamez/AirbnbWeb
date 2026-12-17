import { useId, useMemo } from "react";
import type { Photo } from "@/content/listing";
import { small } from "@/content/listing";
import { useLang } from "@/lib/i18n";

const base = import.meta.env.BASE_URL;

// Rejilla de hexágonos "pointy-top". El viewBox mide 120 de ancho y su alto sigue la proporción
// del marco, así los hexágonos se mantienen regulares y la foto se recorta una sola vez.
const SIZE = 120;
const R = 7.5;
const W = Math.sqrt(3) * R;
const ROW = 1.5 * R;

function hexPoints(cx: number, cy: number, r: number) {
  const pts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 180) * (60 * i - 30);
    pts.push(`${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(" ");
}

interface Cell {
  points: string;
  delay: number;
}

function buildCells(height: number): Cell[] {
  const cells: Cell[] = [];
  const rows = Math.ceil(height / ROW) + 1;
  const cols = Math.ceil(SIZE / W) + 1;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cx = c * W + (r % 2 ? W / 2 : 0);
      const cy = r * ROW;
      // El piso se arma desde la esquina inferior izquierda, con una variación fija por celda.
      const dist = Math.hypot(cx, height - cy);
      const jitter = ((r * 7 + c * 13) % 9) * 14;
      // El radio un poco mayor cierra las juntas cuando la foto ya está completa.
      cells.push({ points: hexPoints(cx, cy, R * 1.02), delay: Math.round(dist * 4.2 + jitter) });
    }
  }
  return cells;
}


interface HexImageProps {
  photo: Photo;
  shown: boolean;
  /** Proporción del marco, ancho entre alto. 0.8 = 4:5 vertical. */
  ratio: number;
  large?: boolean;
  className?: string;
}

export function HexImage({ photo, shown, ratio, large = false, className = "" }: HexImageProps) {
  const { pick } = useLang();
  const id = useId().replace(/:/g, "");
  const href = base + (large ? photo.src : small(photo.src));
  const height = Math.round((SIZE / ratio) * 100) / 100;
  const cells = useMemo(() => buildCells(height), [height]);

  return (
    <svg
      role="img"
      aria-label={pick(photo.alt)}
      data-shown={shown}
      className={`block h-full w-full ${className}`}
      viewBox={`0 0 ${SIZE} ${height}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <mask id={`m${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width={SIZE} height={height}>
          {cells.map((cell, i) => (
            <polygon
              key={i}
              className="hex-mask-cell"
              points={cell.points}
              fill="white"
              style={{ transitionDelay: shown ? `${cell.delay}ms` : "0ms" }}
            />
          ))}
        </mask>
      </defs>
      <image
        href={href}
        x="0"
        y="0"
        width={SIZE}
        height={height}
        preserveAspectRatio="xMidYMid slice"
        mask={`url(#m${id})`}
      />
    </svg>
  );
}
