import { Link, useLocation } from "wouter";
import { Search, Menu, X, LogIn } from "lucide-react";
import { useState, useEffect } from "react";
import { clsx } from "clsx";
import { motion, AnimatePresence } from "framer-motion";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useLanguage } from "@/context/LanguageContext";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();
  const { language } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const prefix = language === "en" ? "/en" : "";
  const navLinks = [
    { href: `${prefix}/`, label: language === "en" ? "Home" : "ගෙදර" },
    { href: `${prefix}/sermons`, label: language === "en" ? "Sermons" : "දේශන" },
    { href: `${prefix}/articles`, label: language === "en" ? "Articles" : "ලිපි" },
  ];

  return (
    <>
      <header 
        className={clsx(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
          scrolled 
            ? "bg-white/80 dark:bg-black/80 backdrop-blur-md border-border/40 py-3 shadow-sm" 
            : "bg-transparent border-transparent py-5"
        )}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href={language === "en" ? "/en" : "/"} className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              {/* Abstract Dhamma Wheel or Lotus icon */}
              <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
              </svg>
            </div>
            <div>
              <h1 className="font-display font-bold text-xl leading-none tracking-tight">Noble Path</h1>
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold mt-0.5">Dhamma Teachings</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={clsx(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
                  location === link.href 
                    ? "bg-secondary text-secondary-foreground" 
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button className="p-2 text-muted-foreground hover:text-primary transition-colors rounded-full hover:bg-secondary/50">
              <Search className="w-5 h-5" />
            </button>
            <LanguageSwitcher />
            
            {/* Admin Link (Subtle) */}
            <Link href="/admin/login" className="p-2 text-muted-foreground/50 hover:text-primary transition-colors rounded-full hover:bg-secondary/50 hidden md:block">
               <LogIn className="w-4 h-4" />
            </Link>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-foreground"
              onClick={() => setIsOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50"
              onClick={() => setIsOpen(false)}
            />
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 20 }}
              className="fixed top-0 right-0 h-full w-[280px] bg-background border-l border-border shadow-2xl z-50 p-6"
            >
              <div className="flex justify-end mb-8">
                <button onClick={() => setIsOpen(false)} className="p-2 text-muted-foreground hover:text-foreground">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link 
                    key={link.href} 
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={clsx(
                      "px-4 py-3 rounded-xl text-lg font-medium transition-colors",
                      location === link.href 
                        ? "bg-secondary text-secondary-foreground" 
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/30"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
                
                <div className="h-px bg-border my-4" />
                
                <Link href="/admin/login" className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:text-primary transition-colors">
                  <LogIn className="w-5 h-5" />
                  Admin Login
                </Link>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
