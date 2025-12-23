import { createContext, useContext, useEffect, useState } from "react";

type Language = "si" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("si");

  useEffect(() => {
    // Get language from cookie or path
    const pathLang = window.location.pathname.startsWith("/en") ? "en" : "si";
    const cookieLang = (document.cookie.match(/lang=(\w+)/) || [])[1] as Language | undefined;
    setLanguageState(cookieLang || pathLang || "si");
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    document.cookie = `lang=${lang}; path=/; max-age=${365 * 24 * 60 * 60}`;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
