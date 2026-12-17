import { NavLink, Link } from "react-router-dom";
import { listing } from "@/content/listing";
import { useLang } from "@/lib/i18n";
import { BookButton } from "./BookButton";

export function Header() {
  const { t, lang, setLang } = useLang();
  const link = ({ isActive }: { isActive: boolean }) =>
    `text-sm transition-colors hover:text-foreground ${isActive ? "text-foreground font-semibold" : "text-muted-foreground"}`;

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link to="/" className="heading text-lg">
          {listing.name}
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          <NavLink to="/" end className={link}>{t("home")}</NavLink>
          <NavLink to="/reglas" className={link}>{t("rules")}</NavLink>
          <NavLink to="/ubicacion" className={link}>{t("location")}</NavLink>
        </nav>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setLang(lang === "es" ? "en" : "es")}
            className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground"
            aria-label={lang === "es" ? "Switch to English" : "Cambiar a español"}
          >
            {lang === "es" ? "English" : "Español"}
          </button>
          <BookButton className="hidden sm:inline-flex" />
        </div>
      </div>
    </header>
  );
}
