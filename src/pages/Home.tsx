import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { listing, photos, gallery } from "@/content/listing";
import { useLang } from "@/lib/i18n";
import { Seo } from "@/components/Seo";
import { Img, Gallery } from "@/components/Gallery";
import { Narrative } from "@/components/Narrative";
import { MotionVideo } from "@/components/MotionVideo";
import { BookButton } from "@/components/BookButton";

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
    <>
      <Seo
        title={`${listing.name} | Habitaciones con alberca en ${area.neighborhood}, ${area.city}`}
        description={pick(listing.tagline)}
        path="/"
      />

      {/* Portada */}
      <section className="container grid gap-8 pt-8 md:grid-cols-12 md:items-end md:pt-14">
        <div className="md:col-span-7 md:pb-6">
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
        <div className="md:col-span-5">
          <div className="aspect-[4/5] overflow-hidden rounded-t-xl bg-muted">
            <Img photo={photos.alberca} priority sizes="(min-width: 768px) 42vw, 100vw" />
          </div>
          {/* Franjas de amanecer bajo la foto */}
          <div className="h-1 bg-arena" aria-hidden="true" />
          <div className="h-1 bg-durazno" aria-hidden="true" />
        </div>
      </section>

      {/* Motion graphic */}
      <section className="container mt-20 md:mt-28">
        <div className="grid items-center gap-10 md:grid-cols-12">
          <div className="md:col-span-5 md:col-start-2">
            <h2 className="heading text-3xl md:text-5xl">{t("videoTitle")}</h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-muted-foreground">{t("videoText")}</p>
          </div>
          <div className="mx-auto w-full max-w-[360px] md:col-span-4 md:col-start-8">
            <div className="aspect-[9/16] overflow-hidden rounded-[28px] bg-muted shadow-[0_24px_60px_-30px_hsl(var(--foreground)/0.45)]">
              <MotionVideo />
            </div>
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
              <Img photo={photos.camaTv} />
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

            <div className="mt-10 rounded-xl bg-durazno p-8 text-foreground">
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
            <Img photo={photos.cocina} />
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <h2 className="heading text-3xl md:text-4xl">{t("commonTitle")}</h2>
            <ul className="mt-6 space-y-3 text-lg leading-snug">
              {listing.common.map((c) => (
                <li key={c.es} className="border-l-2 border-coral pl-4">
                  {pick(c)}
                </li>
              ))}
            </ul>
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
        <h2 className="heading mb-8 text-3xl md:text-4xl">{t("galleryTitle")}</h2>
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
    </>
  );
}
