import type { Photo } from "@/content/listing";
import { small } from "@/content/listing";
import { useLang } from "@/lib/i18n";
import { WaveReveal } from "./WaveReveal";

const base = import.meta.env.BASE_URL;

interface ImgProps {
  photo: Photo;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

// Foto con versiones de 960 y 1920 px. La principal carga primero; el resto, al acercarse.
export function Img({ photo, className = "", priority = false, sizes = "(min-width: 768px) 50vw, 100vw" }: ImgProps) {
  const { pick } = useLang();
  return (
    <img
      src={base + small(photo.src)}
      srcSet={`${base + small(photo.src)} 960w, ${base + photo.src} 1920w`}
      sizes={sizes}
      alt={pick(photo.alt)}
      width={photo.width}
      height={photo.height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

// Mosaico de fotos: alterna anchos para que no se lea como una cuadrícula de tarjetas.
export function Gallery({ photos }: { photos: Photo[] }) {
  const spans = ["md:col-span-7", "md:col-span-5", "md:col-span-4", "md:col-span-8"];
  return (
    <div className="grid gap-3 md:grid-cols-12">
      {photos.map((p, i) => (
        <figure key={p.src} className={`aspect-[4/3] overflow-hidden rounded-xl bg-muted ${spans[i % spans.length]}`}>
          <WaveReveal className="h-full w-full"><Img photo={p} /></WaveReveal>
        </figure>
      ))}
    </div>
  );
}
