import { useId } from "react";
import type { Photo } from "@/content/listing";
import { small } from "@/content/listing";
import { useLang } from "@/lib/i18n";

const base = import.meta.env.BASE_URL;
const SIZE = 120;

// Una franja de oleaje: borde superior ondulado y cuerpo que baja hasta cubrir la foto.
// Se dibuja dos veces más ancha que el marco para que pueda desplazarse de lado sin dejar huecos.
function wavePath(height: number, amp: number, len: number, phase: number) {
  const top = 0;
  const pts: string[] = [];
  const start = -SIZE;
  const end = SIZE * 2;
  for (let x = start; x <= end; x += 2) {
    const y =
      top +
      amp * Math.sin(((x + phase) / len) * Math.PI * 2) +
      amp * 0.35 * Math.sin(((x * 1.7 + phase * 2) / len) * Math.PI * 2);
    pts.push(`${x},${y.toFixed(2)}`);
  }
  return `M${start},${height * 2} L${pts.join(" L")} L${end},${height * 2} Z`;
}

function crestPath(amp: number, len: number, phase: number) {
  const pts: string[] = [];
  for (let x = -SIZE; x <= SIZE * 2; x += 2) {
    const y =
      amp * Math.sin(((x + phase) / len) * Math.PI * 2) +
      amp * 0.35 * Math.sin(((x * 1.7 + phase * 2) / len) * Math.PI * 2);
    pts.push(`${x},${y.toFixed(2)}`);
  }
  return `M${pts.join(" L")}`;
}

interface WaveImageProps {
  photo: Photo;
  shown: boolean;
  /** Proporción del marco, ancho entre alto. 0.8 = 4:5 vertical. */
  ratio: number;
  large?: boolean;
  className?: string;
}

// La foto entra como sube la marea: una ola cruza el marco de abajo hacia arriba
// y deja una línea de espuma que se desvanece al terminar.
export function WaveImage({ photo, shown, ratio, large = false, className = "" }: WaveImageProps) {
  const { pick } = useLang();
  const id = useId().replace(/:/g, "");
  const href = base + (large ? photo.src : small(photo.src));
  const height = Math.round((SIZE / ratio) * 100) / 100;
  const amp = 3.2;
  const len = 46;

  return (
    <svg
      role="img"
      aria-label={pick(photo.alt)}
      data-shown={shown}
      className={`wave-image block h-full w-full ${className}`}
      viewBox={`0 0 ${SIZE} ${height}`}
      preserveAspectRatio="xMidYMid slice"
      style={{ ["--wave-h" as string]: `${height + amp * 3}px` }}
    >
      <defs>
        <mask id={`w${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width={SIZE} height={height}>
          <g className="wave-rise">
            <g className="wave-drift">
              <path d={wavePath(height, amp, len, 0)} fill="white" />
            </g>
          </g>
        </mask>
      </defs>
      <image
        href={href}
        x="0"
        y="0"
        width={SIZE}
        height={height}
        preserveAspectRatio="xMidYMid slice"
        mask={`url(#w${id})`}
      />
      <g className="wave-rise wave-foam" aria-hidden="true">
        <g className="wave-drift">
          <path d={crestPath(amp, len, 0)} fill="none" stroke="hsl(var(--background))" strokeWidth="1.6" strokeLinecap="round" />
          <path
            d={crestPath(amp * 0.8, len * 0.8, 9)}
            transform="translate(0 4.5)"
            fill="none"
            stroke="hsl(var(--background))"
            strokeOpacity="0.45"
            strokeWidth="0.8"
          />
        </g>
      </g>
    </svg>
  );
}
