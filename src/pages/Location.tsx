import { listing, photos } from "@/content/listing";
import { useLang } from "@/lib/i18n";
import { Seo } from "@/components/Seo";
import { Img } from "@/components/Gallery";
import { HuatulcoMap } from "@/components/HuatulcoMap";
import { WaveReveal } from "@/components/WaveReveal";
import { Painted } from "@/components/Painted";

export default function Location() {
  const { t, pick, lang } = useLang();
  const { area } = listing;
  const title = `${t("location")} | ${listing.name}`;
  const description =
    lang === "es"
      ? `${listing.name} está en ${area.neighborhood}, ${area.city}. Tiempos en auto a las bahías y al aeropuerto, taxis y tours.`
      : `${listing.name} is in ${area.neighborhood}, ${area.city}. Driving times to the bays and the airport, taxis and tours.`;

  return (
    <section className="container max-w-5xl pt-12">
      <Seo title={title} description={description} path="/ubicacion" />
      <h1 className="heading text-4xl md:text-5xl">{t("location")}</h1>
      {/* Solo la zona: la dirección exacta se comparte al confirmar la reserva (CLAUDE.md, privacidad). */}
      <p className="mt-3 text-lg">
        {area.neighborhood}, Santa María {area.city}, {area.state}
      </p>
      <p className="mt-1 text-sm text-muted-foreground">{t("approxLocation")}</p>

      <Painted name="mar" className="fade-x mt-8 w-full opacity-90" />
      <div className="relative">
        <h2 className="heading mt-8 text-3xl">{t("nearby")}</h2>
        <Painted name="pajaros" className="absolute -top-2 right-0 w-28 opacity-80 md:w-36" />
      </div>
      <div className="mt-6">
        <HuatulcoMap />
      </div>

      <div className="relative mt-14">
        <h2 className="heading text-3xl">{t("gettingAround")}</h2>
        <Painted name="sol" className="absolute -top-10 right-4 w-20 md:w-24" />
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {listing.transport.map((tr) => (
          <div key={tr.title.es} className="rounded-xl bg-card p-6">
            <h3 className="heading text-2xl">{pick(tr.title)}</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{pick(tr.text)}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 grid gap-3 md:grid-cols-2">
        <figure className="aspect-[4/3] overflow-hidden rounded-xl bg-muted">
          <WaveReveal className="h-full w-full"><Img photo={photos.kiosko} /></WaveReveal>
        </figure>
        <figure className="aspect-[4/3] overflow-hidden rounded-xl bg-muted">
          <WaveReveal className="h-full w-full"><Img photo={photos.playa} /></WaveReveal>
        </figure>
      </div>
    </section>
  );
}
