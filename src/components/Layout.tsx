import { Outlet } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";

const base = import.meta.env.BASE_URL;

export function Layout() {
  return (
    // Textura de papel de acuarela muy suave sobre el color de fondo.
    <div className="flex min-h-screen flex-col" style={{ backgroundImage: `url(${base}images/acuarela/papel.webp)`, backgroundSize: "512px 512px" }}>
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
