"use client";

import Link from "next/link";
import Image from "next/image";
import { IMAGES } from "@/config/images";
import { Menu, Globe, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Language } from "@/lib/dictionaries";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

export function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [langOpen, setLangOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const languages: { code: Language; label: string }[] = [
    { code: 'tr', label: 'TR' },
    { code: 'en', label: 'EN' },
    { code: 'az', label: 'AZ' },
    { code: 'ar', label: 'AR' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-aecon-bg/95 backdrop-blur-md py-2 border-b border-aecon-border shadow-2xl' : 'bg-aecon-bg py-3 border-b border-aecon-border/50 shadow-lg'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-shrink-0"
          >
            <Link href="/" className="flex flex-col items-center group">
              <div className={`relative transition-all duration-500 flex items-center justify-center ${scrolled ? 'h-8 w-32 md:h-10 md:w-36' : 'h-10 w-40 md:h-14 md:w-48'}`}>
                <Image
                  src={IMAGES.LOGO}
                  alt="AECON Logo"
                  fill
                  className="object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className={`font-sans font-bold text-white uppercase tracking-widest transition-all duration-500 text-center ${scrolled ? 'text-[8px] md:text-[9px] mt-0.5' : 'text-[9px] md:text-[11px] mt-1'}`}>
                MEP Mühendislik A.Ş.
              </span>
            </Link>
          </motion.div>

          <div className="hidden md:flex space-x-10 items-center">
            {[
              { href: "/#about", label: t.nav.about },
              { href: "/services", label: t.nav.services },
              { href: "/projects", label: t.nav.projects },
              { href: "/applications", label: t.nav.applications },
              { href: "#contact", label: t.nav.contact },
            ].map((item, idx) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * idx }}
              >
                <Link 
                  href={item.href} 
                  className="relative text-aecon-text-muted hover:text-white transition-colors text-xs font-bold uppercase tracking-widest group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-aecon-accent transition-all duration-300 group-hover:w-full" />
                </Link>
              </motion.div>
            ))}
            
            {/* Language Switcher */}
            <div className="relative">
              <button 
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-2 text-aecon-text-muted hover:text-aecon-accent transition-colors text-xs font-bold uppercase tracking-widest bg-aecon-card/50 px-3 py-1.5 rounded-full border border-aecon-border"
              >
                <Globe className="h-3.5 w-3.5" />
                {language.toUpperCase()}
              </button>
              <AnimatePresence>
                {langOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-3 w-28 bg-aecon-card/95 border border-aecon-border shadow-2xl py-2 rounded-2xl overflow-hidden backdrop-blur-2xl z-50"
                  >
                    {languages.map((l) => (
                      <button
                        key={l.code}
                        onClick={() => {
                          setLanguage(l.code);
                          setLangOpen(false);
                        }}
                        className={`block w-full text-left px-5 py-2.5 text-xs font-bold tracking-widest transition-colors ${language === l.code ? 'text-aecon-accent bg-aecon-bg/50' : 'text-aecon-text-muted hover:bg-aecon-bg/50 hover:text-white'}`}
                      >
                        {l.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-aecon-text-muted hover:text-white p-2"
            >
              {mobileMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-aecon-bg/95 backdrop-blur-xl border-b border-aecon-border overflow-hidden"
          >
            <div className="px-4 pt-4 pb-8 space-y-2">
              {[
                { href: "/#about", label: t.nav.about },
                { href: "/services", label: t.nav.services },
                { href: "/projects", label: t.nav.projects },
                { href: "/applications", label: t.nav.applications },
                { href: "#contact", label: t.nav.contact },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-aecon-text-muted hover:text-aecon-accent text-lg font-bold uppercase tracking-widest py-3 px-2 rounded-lg hover:bg-aecon-card/50 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <div className="flex flex-wrap gap-3 pt-6 mt-4 border-t border-aecon-border px-2">
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      setLanguage(l.code);
                      setMobileMenuOpen(false);
                    }}
                    className={`text-sm font-bold tracking-widest px-4 py-2 rounded-full border transition-colors ${language === l.code ? 'text-aecon-accent border-aecon-accent bg-aecon-accent/10' : 'text-aecon-text-muted border-aecon-border hover:border-aecon-text-muted'}`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
