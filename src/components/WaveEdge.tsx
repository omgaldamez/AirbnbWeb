// Borde de ola reutilizable. Cada capa es una franja con borde superior ondulado,
// dibujada más ancha que el contenedor para que pueda desplazarse despacio.
const W = 520;

function band(y: number, amp: number, len: number, phase: number, h: number) {
  const pts: string[] = [];
  for (let x = 0; x <= W; x += 4) {
    const v = y + amp * Math.sin(((x + phase) / len) * Math.PI * 2) + amp * 0.3 * Math.sin(((x * 2.1 + phase) / len) * Math.PI * 2);
    pts.push(`${x},${v.toFixed(2)}`);
  }
  return `M0,${h} L${pts.join(" L")} L${W},${h} Z`;
}

interface Layer {
  /** Clase de Tailwind para el relleno, por ejemplo "fill-durazno". */
  fill: string;
  y: number;
  amp?: number;
  len?: number;
  phase?: number;
}

export function WaveEdge({ layers, height = 28, className = "" }: { layers: Layer[]; height?: number; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`wave-edge block w-full ${className}`}
      style={{ height }}
      viewBox={`0 0 400 ${height}`}
      preserveAspectRatio="none"
    >
      {layers.map((l, i) => (
        <path key={i} className={l.fill} d={band(l.y, l.amp ?? 3, l.len ?? 130, l.phase ?? i * 37, height)} />
      ))}
    </svg>
  );
}
