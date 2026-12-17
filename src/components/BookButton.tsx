import { Link } from "react-router-dom";
import { useLang } from "@/lib/i18n";

// Lleva a la lista de habitaciones de la portada. Cada habitación tiene su propio enlace a Airbnb.
export function BookButton({ className = "" }: { className?: string }) {
  const { t } = useLang();
  return (
    <Link
      to="/#habitaciones"
      className={`inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-foreground ${className}`}
    >
      {t("chooseRoom")}
    </Link>
  );
}
