"use client";

import { IMAGES } from "@/config/images";
import { PROJECTS } from "@/data/projects";
import { ArrowRight, CheckCircle2, Building2, Factory } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: "easeOut" as const }
};

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.1 } },
  viewport: { once: true }
};

export default function Home() {
  const { t } = useLanguage();
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 3);

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.3 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 z-0"
        >
          <Image
            src={IMAGES.HERO_BG}
            alt="AECON Hero Background"
            fill
            className="object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-aecon-bg via-aecon-bg/80 to-transparent" />
        </motion.div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white mb-6"
          >
            {t.hero.title} <span className="text-aecon-accent">MEP</span> ENGINEERING
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg sm:text-xl md:text-2xl text-aecon-text-muted max-w-3xl mx-auto mb-10 font-light tracking-wide uppercase"
          >
            {t.hero.desc}
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 w-full sm:w-auto"
          >
            <Link
              href="/projects"
              className="px-8 py-4 bg-aecon-accent text-aecon-bg font-bold uppercase tracking-widest text-sm hover:bg-aecon-accent-hover transition-all flex items-center justify-center gap-2 rounded-full w-full sm:w-auto"
            >
              {t.hero.viewProjects} <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#contact"
              className="px-8 py-4 border border-aecon-accent text-aecon-accent font-bold uppercase tracking-widest text-sm hover:bg-aecon-accent/10 transition-all rounded-full w-full sm:w-auto text-center"
            >
              {t.hero.contactUs}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ABOUT US SECTION */}
      <section id="about" className="py-16 md:py-24 bg-aecon-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/3] w-full"
            >
              <div className="absolute -inset-4 border border-aecon-border z-0 translate-x-4 translate-y-4 rounded-2xl" />
              <Image
                src={IMAGES.ABOUT_US}
                alt="About AECON"
                fill
                className="relative z-10 object-cover grayscale hover:grayscale-0 transition-all duration-700 rounded-2xl"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 uppercase tracking-tight">{t.about.title}</h2>
              <div className="w-20 h-1 bg-aecon-accent mb-8" />
              
              <div className="space-y-6 text-aecon-text-muted leading-relaxed">
                <p>{t.about.p1}</p>
                <p>{t.about.p2}</p>
                <p>{t.about.p3}</p>
                <p>{t.about.p4}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-16 md:py-24 bg-aecon-card border-y border-aecon-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            {...fadeInUp}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 uppercase tracking-tight">{t.services.title}</h2>
            <div className="w-20 h-1 bg-aecon-accent mx-auto mb-6" />
            <p className="text-aecon-text-muted max-w-2xl mx-auto uppercase tracking-wider text-sm">
              {t.services.subtitle}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Building Mechanical Installations */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-aecon-bg border border-aecon-border p-8 hover:border-aecon-accent/50 transition-colors group rounded-2xl"
            >
              <div className="flex items-center gap-4 mb-8 pb-6 border-b border-aecon-border">
                <div className="p-4 bg-aecon-accent/10 text-aecon-accent rounded-xl">
                  <Building2 className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-white uppercase tracking-wider">
                  {t.services.bldg}
                </h3>
              </div>
              <div className="relative w-full h-48 mb-8 overflow-hidden rounded-xl">
                <Image 
                  src={IMAGES.SERVICE_BUILDING} 
                  alt="Building Mechanical Installations" 
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <ul className="space-y-3">
                {[
                  "Sanitary Installation",
                  "Heating System",
                  "Ventilation and Air Conditioning System",
                  "Cooling System",
                  "Fire Extinguishing System",
                  "Steam and Condensate System",
                  "Irrigation System",
                  "Swimming Pool Installation",
                  "Medical Gas and Hygienic Air Conditioning System",
                  "Automatic Control System"
                ].map((item, i) => (
                  <motion.li 
                    key={i} 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-start gap-3 text-aecon-text-muted text-sm"
                  >
                    <CheckCircle2 className="h-5 w-5 text-aecon-accent shrink-0" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Industrial Applications */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-aecon-bg border border-aecon-border p-8 hover:border-aecon-accent/50 transition-colors group rounded-2xl"
            >
              <div className="flex items-center gap-4 mb-8 pb-6 border-b border-aecon-border">
                <div className="p-4 bg-aecon-accent/10 text-aecon-accent rounded-xl">
                  <Factory className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-white uppercase tracking-wider">
                  {t.services.ind}
                </h3>
              </div>
              <div className="relative w-full h-48 mb-8 overflow-hidden rounded-xl">
                <Image 
                  src={IMAGES.SERVICE_INDUSTRIAL} 
                  alt="Industrial Applications" 
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <ul className="space-y-3">
                {[
                  "Process Piping Lines",
                  "Compressed Air Installations",
                  "Gas Installations (LPG, Carbon Dioxide, Nitrogen, Oxygen)",
                  "Waste and Domestic Wastewater Treatment Systems",
                  "Seawater Treatment Systems",
                  "Steam and Condensate Systems",
                  "High-Temperature Oil Piping Applications",
                  "Chimney and Dust Collection Systems",
                  "Mechanical Assembly Applications"
                ].map((item, i) => (
                  <motion.li 
                    key={i} 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-start gap-3 text-aecon-text-muted text-sm"
                  >
                    <CheckCircle2 className="h-5 w-5 text-aecon-accent shrink-0" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>

          <motion.div 
            {...fadeInUp}
            className="mt-16 text-center"
          >
            <Link 
              href="/services"
              className="inline-flex items-center gap-2 bg-aecon-accent text-aecon-bg px-8 py-4 font-bold uppercase tracking-widest hover:bg-white transition-colors group rounded-full"
            >
              {t.servicesPage.viewDetails}
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-16 md:py-24 bg-aecon-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            {...fadeInUp}
            className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-6"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 uppercase tracking-tight">{t.projects.title}</h2>
              <div className="w-20 h-1 bg-aecon-accent" />
            </div>
            <p className="text-aecon-text-muted max-w-md text-sm">
              {t.projects.subtitle}
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {featuredProjects.map((project) => (
              <motion.div 
                key={project.id} 
                variants={fadeInUp}
                className="group relative bg-aecon-card border border-aecon-border overflow-hidden flex flex-col h-full rounded-2xl"
              >
                <div className="aspect-[4/3] overflow-hidden relative shrink-0">
                  <div className="absolute inset-0 bg-aecon-bg/20 group-hover:bg-transparent transition-colors z-10" />
                  <Image
                    src={IMAGES[project.imageKey as keyof typeof IMAGES] || IMAGES.HERO_BG}
                    alt={project.name}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold text-white mb-4 line-clamp-2 uppercase tracking-wide">
                    {project.name}
                  </h3>
                  <div className="space-y-3 mt-auto">
                    <div className="flex justify-between items-start border-b border-aecon-border/50 pb-2">
                      <span className="text-xs uppercase tracking-wider text-aecon-text-muted opacity-70 w-1/3">{t.projects.investor}</span>
                      <span className="text-xs text-white font-medium text-right w-2/3">{project.investor}</span>
                    </div>
                    <div className="flex justify-between items-start border-b border-aecon-border/50 pb-2">
                      <span className="text-xs uppercase tracking-wider text-aecon-text-muted opacity-70 w-1/3">{t.projects.location}</span>
                      <span className="text-xs text-white font-medium text-right w-2/3">{project.location}</span>
                    </div>
                    <div className="flex justify-between items-start pb-2">
                      <span className="text-xs uppercase tracking-wider text-aecon-text-muted opacity-70 w-1/3">{t.projects.capacity}</span>
                      <span className="text-xs text-white font-medium text-right w-2/3 whitespace-pre-line" title={project.capacity}>{project.capacity}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-16 text-center"
          >
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-8 py-4 border border-aecon-accent text-aecon-accent font-bold uppercase tracking-widest text-sm hover:bg-aecon-accent hover:text-aecon-bg transition-all rounded-full"
            >
              {t.projects.viewAll} <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
