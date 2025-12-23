import { useLanguage } from "@/context/LanguageContext";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import { Globe } from "lucide-react";

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  const [location] = useLocation();

  const toggleLanguage = () => {
    const newLang = language === "si" ? "en" : "si";
    setLanguage(newLang);

    // Update URL
    let newPath = location;
    if (newLang === "en") {
      if (!newPath.startsWith("/en")) {
        newPath = "/en" + newPath;
      }
    } else {
      if (newPath.startsWith("/en")) {
        newPath = newPath.slice(3) || "/";
      }
    }

    window.location.href = newPath;
  };

  return (
    <button
      onClick={toggleLanguage}
      className="p-2 text-muted-foreground hover:text-primary transition-colors rounded-full hover:bg-secondary/50 flex items-center gap-1"
      title={language === "si" ? "Switch to English" : "Switch to Sinhala"}
    >
      <Globe className="w-5 h-5" />
      <span className="text-xs font-bold">{language === "si" ? "සි" : "EN"}</span>
    </button>
  );
}
