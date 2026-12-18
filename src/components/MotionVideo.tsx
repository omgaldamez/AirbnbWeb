import { useEffect, useRef, useState } from "react";
import { motionVersion } from "@/content/listing";
import { useLang } from "@/lib/i18n";

const base = import.meta.env.BASE_URL;

// Cada versión tiene su archivo en español y en inglés (la de fotos solo existe en español).
const VERSIONS = {
  fotos: { src: { es: "media/casa-angelica-motion.mp4", en: "media/casa-angelica-motion.mp4" }, poster: { es: "media/casa-angelica-motion-poster.jpg", en: "media/casa-angelica-motion-poster.jpg" }, sound: false },
  acuarela: { src: { es: "media/casa-angelica-acuarela.mp4", en: "media/casa-angelica-acuarela-en.mp4" }, poster: { es: "media/casa-angelica-acuarela-poster.jpg", en: "media/casa-angelica-acuarela-en-poster.jpg" }, sound: true },
} as const;

// Motion graphic de un minuto (docs/MOTION-NARRATIVA.md). Se reproduce en bucle y sin sonido.
// La versión en acuarela trae paisaje sonoro: el botón lo activa, porque el navegador no permite empezar con sonido.
// Con "reducir movimiento" activado no arranca solo: se muestra la imagen fija con controles.
export function MotionVideo() {
  const { lang } = useLang();
  const ref = useRef<HTMLVideoElement>(null);
  const [reduced, setReduced] = useState(false);
  const [muted, setMuted] = useState(true);
  const v = VERSIONS[motionVersion];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      setReduced(mq.matches);
      const el = ref.current;
      if (!el) return;
      if (mq.matches) el.pause();
      else el.play().catch(() => undefined);
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  const toggleSound = () => {
    const el = ref.current;
    if (!el) return;
    const next = !muted;
    el.muted = next;
    if (!next) {
      el.currentTime = 0;
      el.play().catch(() => undefined);
    }
    setMuted(next);
  };

  const label =
    lang === "es"
      ? "Video de un minuto pintado en acuarela: Casa de Angélica en La Crucecita, Huatulco. El bienteveo, la alberca, el desayuno, las cuatro habitaciones, la palapa con un carpintero, las bahías cercanas, taxis y tours."
      : "One-minute watercolor video: Casa de Angélica in La Crucecita, Huatulco. The great kiskadee, the pool, breakfast, the four rooms, the palapa with a woodpecker, nearby bays, taxis and tours.";
  const soundLabel = muted
    ? lang === "es" ? "Escuchar el mar y los pájaros" : "Hear the sea and the birds"
    : lang === "es" ? "Silenciar" : "Mute";

  return (
    <div className="relative h-full w-full">
      <video
        ref={ref}
        className="h-full w-full object-cover"
        key={lang}
        src={base + v.src[lang]}
        poster={base + v.poster[lang]}
        muted
        loop
        playsInline
        preload="metadata"
        controls={reduced}
        aria-label={label}
        width={720}
        height={1280}
      />
      {v.sound && !reduced && (
        <button
          type="button"
          onClick={toggleSound}
          aria-pressed={!muted}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-background/90 px-4 py-2 text-sm font-semibold text-foreground shadow-sm backdrop-blur transition-colors hover:bg-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {soundLabel}
        </button>
      )}
    </div>
  );
}
