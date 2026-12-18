import { WaveEdge } from "./WaveEdge";
import { Link } from "react-router-dom";
import { listing } from "@/content/listing";
import { useLang } from "@/lib/i18n";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="relative mt-24 bg-foreground text-primary-foreground">
      <WaveEdge className="absolute inset-x-0 -top-[23px]" height={24} layers={[{ fill: "fill-foreground", y: 9, amp: 3.2 }]} />
      <div className="container flex flex-col gap-6 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="heading text-2xl">{listing.name}</p>
          <p className="mt-1 text-sm opacity-80">
            {listing.area.neighborhood}, {listing.area.city}, {listing.area.state}
          </p>
        </div>
        <nav className="flex flex-wrap gap-5 text-sm">
          <Link to="/#habitaciones" className="underline-offset-4 hover:underline">{t("chooseRoom")}</Link>
          <Link to="/reglas" className="underline-offset-4 hover:underline">{t("rules")}</Link>
          <Link to="/ubicacion" className="underline-offset-4 hover:underline">{t("location")}</Link>
        </nav>
      </div>
    </footer>
  );
}
