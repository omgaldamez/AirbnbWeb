import { BrowserRouter, Route, Routes } from "react-router-dom";
import { LanguageProvider } from "@/lib/i18n";
import { Layout } from "@/components/Layout";
import Home from "@/pages/Home";
import Rules from "@/pages/Rules";
import Location from "@/pages/Location";
import NotFound from "@/pages/NotFound";

// basename respeta BASE_PATH (GitHub Pages en subruta o dominio propio).
const basename = import.meta.env.BASE_URL.replace(/\/$/, "");

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter basename={basename}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/reglas" element={<Rules />} />
            <Route path="/ubicacion" element={<Location />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
