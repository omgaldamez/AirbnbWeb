import { listing, photos } from "@/content/listing";
import { useLang } from "@/lib/i18n";
import { Seo } from "@/components/Seo";
import { Img } from "@/components/Gallery";

export default function Location() {
  const { t, pick, lang } = useLang();
  const { area } = listing;
  const title = `${t("location")} | ${listing.name}`;
  const description =
    lang === "es"
      ? `${listing.name} está en ${area.neighborhood}, ${area.city}. Qué hay cerca y cómo moverte.`
      : `${listing.name} is in ${area.neighborhood}, ${area.city}. What is nearby and how to get around.`;

  // Mapa de zona con OpenStreetMap (sin API key). Coordenadas aproximadas, nunca las exactas.
  const d = 0.01;
  const bbox = [area.approxLng - d, area.approxLat - d, area.approxLng + d, area.approxLat + d].join(",");
  const hasCoords = area.approxLat !== 0 || area.approxLng !== 0;

  return (
    <section className="container max-w-4xl pt-12">
      <Seo title={title} description={description} path="/ubicacion" />
      <h1 className="heading text-4xl md:text-5xl">{t("location")}</h1>
      <p className="mt-3 text-lg">
        {area.neighborhood}, {area.city}, {area.state}
      </p>
      <p className="mt-1 text-sm text-muted-foreground">{t("approxLocation")}</p>

      {hasCoords && (
        <iframe
          title={t("location")}
          className="mt-8 aspect-video w-full border border-border"
          loading="lazy"
          src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik`}
        />
      )}

      <div className="mt-10 grid gap-3 md:grid-cols-2">
        <figure className="aspect-[4/3] overflow-hidden rounded-xl bg-muted">
          <Img photo={photos.kiosko} />
        </figure>
        <figure className="aspect-[4/3] overflow-hidden rounded-xl bg-muted">
          <Img photo={photos.playa} />
        </figure>
      </div>

      <h2 className="heading mt-12 text-3xl">{t("nearby")}</h2>
      <ul className="mt-6 space-y-3 text-lg">
        {listing.nearby.map((n, i) => (
          <li key={i} className="border-l-2 border-coral pl-4">{pick(n)}</li>
        ))}
      </ul>
    </section>
  );
}
