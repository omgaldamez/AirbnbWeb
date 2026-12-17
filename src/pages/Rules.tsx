import { listing } from "@/content/listing";
import { useLang } from "@/lib/i18n";
import { Seo } from "@/components/Seo";
import { BookButton } from "@/components/BookButton";

export default function Rules() {
  const { t, pick, lang } = useLang();
  const title = `${t("rules")} | ${listing.name}`;
  const description =
    lang === "es"
      ? `Reglas, desayuno y horarios de check-in y check-out de ${listing.name} en ${listing.area.neighborhood}, ${listing.area.city}.`
      : `House rules, breakfast and check-in and check-out times at ${listing.name} in ${listing.area.neighborhood}, ${listing.area.city}.`;

  return (
    <section className="container max-w-3xl pt-12">
      <Seo title={title} description={description} path="/reglas" />
      <h1 className="heading text-4xl md:text-5xl">{t("rules")}</h1>
      <ul className="mt-10 border-t border-foreground">
        {listing.rules.map((r, i) => (
          <li key={i} className="border-b border-border py-4 text-lg leading-snug">
            {pick(r)}
          </li>
        ))}
      </ul>
      <BookButton className="mt-10" />
    </section>
  );
}
