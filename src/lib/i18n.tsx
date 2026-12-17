import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Bilingual, Lang } from "@/content/listing";
import { ui } from "@/content/listing";

const STORAGE_KEY = "preferred_language";

interface LangContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: keyof typeof ui) => string;
  pick: (b: Bilingual) => string;
}

const LangContext = createContext<LangContextValue | null>(null);

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "es" || saved === "en") return saved;
  } catch {
    // localStorage puede no estar disponible
  }
  return navigator.language?.toLowerCase().startsWith("es") ? "es" : "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // sin persistencia, se ignora
    }
  }, [lang]);

  const value: LangContextValue = {
    lang,
    setLang,
    t: (key) => ui[key]?.[lang] ?? String(key),
    pick: (b) => b[lang],
  };

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang debe usarse dentro de LanguageProvider");
  return ctx;
}
