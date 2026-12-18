import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { audioCredits, gallery, listing, motionVersion, photos } from "@/content/listing";
import { useLang } from "@/lib/i18n";
import { Seo } from "@/components/Seo";
import { Img, Gallery } from "@/components/Gallery";
import { Narrative } from "@/components/Narrative";
import { MotionVideo } from "@/components/MotionVideo";
import { WaveEdge } from "@/components/WaveEdge";
import { HandNote, Painted } from "@/components/Painted";
import { BookButton } from "@/components/BookButton";
import { WaveReveal } from "@/components/WaveReveal";

export default function Home() {
  const { t, pick, lang } = useLang();
  const { hash } = useLocation();
  const { area, rooms } = listing;
  const totalReviews = rooms.reduce((n, r) => n + r.reviews, 0);
  const minRating = Math.min(...rooms.map((r) => r.rating));
  const fmt = (n: number) => n.toLocaleString(lang === "es" ? "es-MX" : "en-US", { minimumFractionDigits: 2 });

  // Al llegar con #habitaciones desde otra página, baja a la sección.
  useEffect(() => {
    if (!hash) return;
    document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  const floor = (Math.floor(minRating * 10) / 10).toFixed(1);
  const proof =
    lang === "es"
      ? `Más de ${totalReviews} reseñas en Airbnb. Las cuatro habitaciones tienen ${floor} o más.`
      : `Over ${totalReviews} reviews on Airbnb. All four rooms are rated ${floor} or higher.`;

  return (
    <div className="relative isolate">
      <Seo
        title={`${listing.name} | Habitaciones con alberca en ${area.neighborhood}, ${area.city}`}
        description={pick(listing.tagline)}
        path="/"
      />

      {/* Dibujos tenues en los costados, alternando izquierda y derecha (solo en pantallas anchas) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 hidden h-full overflow-hidden md:block">
        <Painted name="carpintero" reveal={false} className="absolute -left-6 top-[14%] w-24 opacity-[0.16] lg:w-28" />
        <Painted name="palmera" reveal={false} className="absolute -right-16 top-[30%] w-48 opacity-[0.12]" />
        <Painted name="carpintero" reveal={false} className="absolute -right-4 top-[50%] w-24 -scale-x-100 opacity-[0.16] lg:w-28" />
        <Painted name="bienteveo" reveal={false} className="absolute -left-24 top-[66%] w-60 opacity-[0.13]" />
        <Painted name="carpintero" reveal={false} className="absolute -left-6 top-[82%] w-24 opacity-[0.14] lg:w-28" />
      </div>

      {/* Portada */}
      <section className="container grid gap-8 pt-8 md:grid-cols-12 md:items-end md:pt-14">
        <div className="relative md:col-span-7 md:pb-6">
          <Painted name="pajaros" className="absolute -top-2 right-2 w-28 opacity-80 md:right-16 md:top-0 md:w-44" />
          <h1 className="display text-[17vw] text-foreground md:text-[7.4vw] xl:text-[7rem]">
            {listing.heroTitle[lang].map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed">{pick(listing.tagline)}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <BookButton />
            <p className="max-w-xs text-sm text-muted-foreground">{proof}</p>
          </div>
        </div>
        <div className="relative md:col-span-5">
          <Painted name="sol" className="absolute -right-6 -top-10 w-32 md:-right-14 md:-top-14 md:w-44" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-xl bg-muted">
            <Img photo={photos.alberca} priority sizes="(min-width: 768px) 42vw, 100vw" />
            {/* La foto termina en oleaje: arena, durazno y el color de la página */}
            <WaveEdge
              className="absolute inset-x-0 bottom-0"
              height={34}
              layers={[
                { fill: "fill-arena", y: 10, amp: 3.5 },
                { fill: "fill-durazno", y: 17, amp: 3, phase: 60 },
                { fill: "fill-background", y: 25, amp: 2.6, phase: 140 },
              ]}
            />
          </div>
        </div>
      </section>

      {/* Motion graphic */}
      <section className="container mt-20 md:mt-28">
        <div className="grid items-center gap-10 md:grid-cols-12">
          <div className="md:col-span-5 md:col-start-2">
            <h2 className="heading text-3xl md:text-5xl">{t("videoTitle")}</h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-muted-foreground">{t("videoText")}</p>
            <figure className="mt-8 max-w-sm" aria-hidden="true">
              <Painted name="bienteveo" className="w-64 md:w-80" />
              <HandNote className="mt-1 text-2xl text-foreground">{lang === "es" ? "Luis bienteveo" : "Great kiskadee"}</HandNote>
              <HandNote className="text-lg text-primary">Pitangus sulphuratus</HandNote>
            </figure>
          </div>
          <div className="mx-auto w-full max-w-[360px] md:col-span-4 md:col-start-8">
            <div className="aspect-[9/16] overflow-hidden rounded-[28px] bg-muted shadow-[0_24px_60px_-30px_hsl(var(--foreground)/0.45)]">
              <MotionVideo />
            </div>
            {motionVersion === "acuarela" && <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{pick(audioCredits)}</p>}
          </div>
        </div>
      </section>

      <Narrative />

      {/* Habitaciones */}
      <section id="habitaciones" className="container mt-24 scroll-mt-20 md:mt-32">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="heading text-4xl md:text-5xl">{t("roomsTitle")}</h2>
            <p className="mt-4 text-lg text-muted-foreground">{t("roomsIntro")}</p>
            <div className="mt-8 aspect-[4/3] overflow-hidden rounded-xl bg-muted">
              <WaveReveal className="h-full w-full"><Img photo={photos.camaTv} /></WaveReveal>
            </div>
            <h3 className="mt-8 text-sm font-semibold">{t("everyRoom")}</h3>
            <ul className="mt-3 grid gap-x-6 gap-y-2 text-muted-foreground sm:grid-cols-2">
              {listing.roomFeatures.map((f) => (
                <li key={f.es}>{pick(f)}</li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <ul className="border-t border-foreground">
              {rooms.map((r) => (
                <li key={r.number} className="flex flex-wrap items-center justify-between gap-4 border-b border-border py-6">
                  <div className="flex items-baseline gap-5">
                    <span className="display w-12 text-6xl text-coral" aria-hidden="true">
                      {r.number}
                    </span>
                    <div>
                      <p className="heading text-xl">
                        {t("room")} {r.number}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {fmt(r.rating)} {lang === "es" ? "en" : "from"} {r.reviews} {t("reviewsCount")}
                      </p>
                    </div>
                  </div>
                  <a
                    href={r.airbnbUrl}
                    target="_blank"
                    rel="noopener"
                    aria-label={`${t("book")}: ${t("room")} ${r.number}`}
                    className="rounded-full border border-foreground px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-foreground hover:text-background"
                  >
                    {t("book")}
                  </a>
                </li>
              ))}
            </ul>

            <div className="relative mt-10 rounded-xl bg-durazno p-8 text-foreground">
              <Painted name="ramita2" className="absolute -top-10 right-6 w-16 rotate-12" />
              <h3 className="heading text-2xl">{t("groupTitle")}</h3>
              <p className="mt-3 max-w-md leading-relaxed">{t("groupText")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Espacios compartidos */}
      <section className="container mt-24 md:mt-32">
        <div className="grid gap-10 md:grid-cols-12 md:items-center">
          <div className="aspect-[4/3] overflow-hidden rounded-xl bg-muted md:col-span-7">
            <WaveReveal className="h-full w-full"><Img photo={photos.cocina} /></WaveReveal>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <h2 className="heading text-3xl md:text-4xl">{t("commonTitle")}</h2>
            <div className="mt-6 flex items-start gap-6">
              <ul className="flex-1 space-y-3 text-lg leading-snug">
                {listing.common.map((c) => (
                  <li key={c.es} className="border-l-2 border-coral pl-4">
                    {pick(c)}
                  </li>
                ))}
              </ul>
              <figure className="w-16 shrink-0 md:w-20" aria-hidden="true">
                <Painted name="carpintero" className="w-full" />
              </figure>
            </div>
            <HandNote className="mt-2 text-right text-lg text-primary">{lang === "es" ? "carpintero cariamarillo" : "golden-cheeked woodpecker"}</HandNote>
          </div>
        </div>
      </section>

      {listing.experiences.length > 0 && (
        <section className="container mt-24 md:mt-32">
          <h2 className="heading mb-8 text-3xl md:text-4xl">{t("experiencesTitle")}</h2>
          <ul className="grid gap-x-10 border-t border-foreground md:grid-cols-2">
            {listing.experiences.map((e) => (
              <li key={e.title.es} className="border-b border-border py-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="heading text-xl">{pick(e.title)}</h3>
                  <span className="text-sm text-muted-foreground">{t(e.kind === "incluido" ? "included" : "extra")}</span>
                </div>
                <p className="mt-2 leading-relaxed text-muted-foreground">{pick(e.text)}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Más fotos */}
      <section className="container mt-24 md:mt-32">
        <div className="relative">
          <h2 className="heading mb-8 text-3xl md:text-4xl">{t("galleryTitle")}</h2>
          <Painted name="ramita1" className="absolute -top-6 right-2 w-14 md:right-10 md:w-16" />
        </div>
        <Gallery photos={gallery} />
      </section>

      {listing.reviews.length > 0 && (
        <section className="container mt-24">
          <h2 className="heading text-3xl">{t("reviews")}</h2>
          <ul className="mt-8 grid gap-10 md:grid-cols-2">
            {listing.reviews.map((r) => (
              <li key={r.author + r.date}>
                <blockquote className="text-lg leading-relaxed">{r.text}</blockquote>
                <p className="mt-3 text-sm text-muted-foreground">
                  {r.author}, {new Date(r.date + "-01").toLocaleDateString(lang === "es" ? "es-MX" : "en-US", { month: "long", year: "numeric" })}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}
      {/* Cierre pintado: la bahía al amanecer, como abre el video */}
      <section className="container mt-24 md:mt-32">
        <div className="mx-auto max-w-xl text-center">
          <Painted name="bahia" className="fade-x mx-auto w-full" />
          <p className="heading -mt-4 text-3xl md:text-4xl">{listing.name}</p>
          <HandNote className="mt-1 text-2xl text-primary">La Crucecita, Huatulco</HandNote>
          <div className="mt-6 flex justify-center">
            <BookButton />
          </div>
        </div>
      </section>
    </div>
  );
}
