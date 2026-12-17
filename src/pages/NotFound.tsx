import { Link } from "react-router-dom";
import { useLang } from "@/lib/i18n";

export default function NotFound() {
  const { t } = useLang();
  return (
    <section className="container flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center">
      <p className="text-muted-foreground">{t("notFound")}</p>
      <Link to="/" className="underline">{t("backHome")}</Link>
    </section>
  );
}
