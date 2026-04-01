"use client";

import { IMAGES } from "@/config/images";
import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone, Code } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "motion/react";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-aecon-card border-t border-aecon-border pt-20 pb-10" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="sm:col-span-2 lg:col-span-1"
          >
            <div className="flex flex-col items-center gap-2 mb-8">
              <div className="relative h-20 w-56 flex items-center justify-center">
                <Image
                  src={IMAGES.LOGO}
                  alt="AECON Logo"
                  fill
                  className="object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-sans font-bold text-white uppercase tracking-widest text-sm mt-2 text-center">
                MEP Mühendislik A.Ş.
              </span>
            </div>
            <p className="text-aecon-text-muted text-sm leading-relaxed max-w-xs text-center mx-auto">
              {t.footer.desc}
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="sm:col-span-1"
          >
            <h3 className="text-white font-bold uppercase tracking-[0.2em] mb-8 text-xs border-l-2 border-aecon-accent pl-4">Ankara Merkez Ofis</h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-aecon-text-muted text-sm group">
                <div className="h-10 w-10 rounded-full bg-aecon-bg border border-aecon-border flex items-center justify-center shrink-0 group-hover:border-aecon-accent transition-colors">
                  <MapPin className="h-5 w-5 text-aecon-accent" />
                </div>
                <span className="pt-2">Alacaatlı mah. 4846 2/57 Cankaya Ankara</span>
              </li>
              <li className="flex items-center gap-4 text-aecon-text-muted text-sm group">
                <div className="h-10 w-10 rounded-full bg-aecon-bg border border-aecon-border flex items-center justify-center shrink-0 group-hover:border-aecon-accent transition-colors">
                  <Phone className="h-5 w-5 text-aecon-accent" />
                </div>
                <a href="tel:+905320690024" className="hover:text-aecon-accent transition-colors">+90 532 069 00 24</a>
              </li>
              <li className="flex items-center gap-4 text-aecon-text-muted text-sm group">
                <div className="h-10 w-10 rounded-full bg-aecon-bg border border-aecon-border flex items-center justify-center shrink-0 group-hover:border-aecon-accent transition-colors">
                  <Mail className="h-5 w-5 text-aecon-accent" />
                </div>
                <a href="mailto:info@aeconmep.com" className="hover:text-aecon-accent transition-colors">info@aeconmep.com</a>
              </li>
              <li className="flex items-center gap-4 text-aecon-text-muted text-sm group">
                <div className="h-10 w-10 rounded-full bg-aecon-bg border border-aecon-border flex items-center justify-center shrink-0 group-hover:border-aecon-accent transition-colors">
                  <svg className="h-5 w-5 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
                <a href="https://wa.me/905320690024" target="_blank" rel="noopener noreferrer" className="hover:text-aecon-accent transition-colors">
                  {t.contact.whatsapp}
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="sm:col-span-1"
          >
            <h3 className="text-white font-bold uppercase tracking-[0.2em] mb-8 text-xs border-l-2 border-aecon-accent pl-4">Antalya Ofis</h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-aecon-text-muted text-sm group">
                <div className="h-10 w-10 rounded-full bg-aecon-bg border border-aecon-border flex items-center justify-center shrink-0 group-hover:border-aecon-accent transition-colors">
                  <MapPin className="h-5 w-5 text-aecon-accent" />
                </div>
                <span className="pt-2">ŞİRİNYALI MAH. 1524 SOK. YEŞİLPARK APARTMANI NO:3 DAİRE:2 MURATPAŞA ANTALYA TÜRKİYE</span>
              </li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="sm:col-span-1"
          >
            <h3 className="text-white font-bold uppercase tracking-[0.2em] mb-8 text-xs border-l-2 border-aecon-accent pl-4">{t.footer.quickLinks}</h3>
            <ul className="space-y-4">
              {[
                { href: "/#about", label: t.nav.about },
                { href: "/services", label: t.nav.services },
                { href: "/projects", label: t.nav.projects },
                { href: "/applications", label: t.nav.applications },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-aecon-text-muted hover:text-aecon-accent transition-colors text-sm font-medium flex items-center gap-2 group">
                    <span className="h-px w-0 bg-aecon-accent transition-all duration-300 group-hover:w-4" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="sm:col-span-2 lg:col-span-1"
          >
            <h3 className="text-white font-bold uppercase tracking-[0.2em] mb-8 text-xs border-l-2 border-aecon-accent pl-4">Harita</h3>
            <div className="w-full h-48 bg-aecon-bg border border-aecon-border overflow-hidden rounded-2xl shadow-inner">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3062.245084931346!2d32.6681723153723!3d39.86872597943265!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14d3381015111111%3A0x1111111111111111!2sAlacaatl%C4%B1%2C%204846.%20Cd.%202%2F57%2C%2006810%20%C3%87ankaya%2FAnkara!5e0!3m2!1str!2str!4v1620000000000!5m2!1str!2str" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </motion.div>
        </div>
        
        <div className="border-t border-aecon-border pt-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-wrap justify-center md:justify-start gap-6 text-aecon-text-muted text-[10px] font-bold uppercase tracking-[0.2em]">
            <Link href="/kvkk" className="hover:text-aecon-accent transition-colors">
              {t.footer.kvkk}
            </Link>
            <Link href="/privacy" className="hover:text-aecon-accent transition-colors">
              {t.footer.privacy}
            </Link>
            <Link href="/cookies" className="hover:text-aecon-accent transition-colors">
              {t.footer.cookies}
            </Link>
          </div>

          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <a 
              href="https://tiginsoftware.com/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#0B0F19] border border-[#1E293B] hover:border-slate-700 transition-colors"
            >
              <Code className="h-4 w-4 text-[#64748B]" />
              <span className="text-[#64748B] text-[11px] font-medium tracking-[0.2em]">POWERED BY</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#60A5FA] to-[#A855F7] text-[11px] font-bold tracking-[0.2em]">TİGİN SOFTWARE</span>
            </a>
          </motion.div>

          <p className="text-aecon-text-muted text-[10px] font-bold uppercase tracking-[0.2em]">
            &copy; {new Date().getFullYear()} MEP Mühendislik A.Ş. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
