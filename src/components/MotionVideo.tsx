import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";

const base = import.meta.env.BASE_URL;

// Motion graphic de un minuto (docs/MOTION-NARRATIVA.md). Se reproduce en bucle y sin sonido.
// Con "reducir movimiento" activado no arranca solo: se muestra la imagen fija con controles.
export function MotionVideo() {
  const { lang } = useLang();
  const ref = useRef<HTMLVideoElement>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      setReduced(mq.matches);
      const v = ref.current;
      if (!v) return;
      if (mq.matches) v.pause();
      else v.play().catch(() => undefined);
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  const label =
    lang === "es"
      ? "Video de un minuto: Casa de Angélica en La Crucecita, Huatulco. Cuatro habitaciones con entrada propia, desayuno de lunes a viernes, palapa y alberca, bahías cercanas, taxis bajo llamada y opciones de tours."
      : "One-minute video: Casa de Angélica in La Crucecita, Huatulco. Four rooms with private entrances, weekday breakfast, palapa and pool, nearby bays, taxis on call and tour options.";

  return (
    <video
      ref={ref}
      className="h-full w-full object-cover"
      src={`${base}media/casa-angelica-motion.mp4`}
      poster={`${base}media/casa-angelica-motion-poster.jpg`}
      muted
      loop
      playsInline
      preload="metadata"
      controls={reduced}
      aria-label={label}
      width={720}
      height={1280}
    />
  );
}
