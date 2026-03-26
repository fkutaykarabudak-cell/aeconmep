"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { IMAGES } from "@/config/images";
import Image from "next/image";
import { motion } from "motion/react";
import { Building2, Factory, CheckCircle2, Zap, Settings, Wrench, Leaf, Activity, ShieldCheck, PenTool } from "lucide-react";

export default function ServicesPage() {
  const { t } = useLanguage();

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const electricalServices = [
    { id: 'elec', icon: Zap },
    { id: 'panel', icon: Settings },
    { id: 'auto', icon: Activity },
    { id: 'renew', icon: Zap }
  ];

  const mechanicalServices = [
    { id: 'mech', icon: Wrench },
    { id: 'energy', icon: Leaf },
    { id: 'test', icon: ShieldCheck },
    { id: 'maint', icon: Activity },
    { id: 'eng', icon: PenTool }
  ];

  return (
    <div className="min-h-screen bg-aecon-bg pt-24 md:pt-32 pb-16 md:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 md:mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 uppercase tracking-tight">{t.servicesPage.title}</h1>
          <div className="w-20 h-1 bg-aecon-accent mb-8" />
          <p className="text-aecon-text-muted max-w-3xl text-lg">
            {t.servicesPage.subtitle}
          </p>
        </div>

        {/* Main Expertise Areas (from homepage) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 mb-16 md:mb-24">
          {/* Building Mechanical Installations */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-aecon-card border border-aecon-border p-6 md:p-8 rounded-2xl"
          >
            <div className="flex items-center gap-4 mb-6 md:mb-8 pb-6 border-b border-aecon-border">
              <div className="p-4 bg-aecon-accent/10 text-aecon-accent rounded-xl">
                <Building2 className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-white uppercase tracking-wider">
                {t.services.bldg}
              </h3>
            </div>
            <div className="relative w-full h-48 md:h-64 mb-8 overflow-hidden rounded-xl">
              <Image 
                src={IMAGES.SERVICE_BUILDING} 
                alt="Building Mechanical Installations" 
                fill
                className="object-cover"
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
                <li key={i} className="flex items-start gap-3 text-aecon-text-muted text-sm">
                  <CheckCircle2 className="h-5 w-5 text-aecon-accent shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Industrial Applications */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-aecon-card border border-aecon-border p-6 md:p-8 rounded-2xl"
          >
            <div className="flex items-center gap-4 mb-6 md:mb-8 pb-6 border-b border-aecon-border">
              <div className="p-4 bg-aecon-accent/10 text-aecon-accent rounded-xl">
                <Factory className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-white uppercase tracking-wider">
                {t.services.ind}
              </h3>
            </div>
            <div className="relative w-full h-48 md:h-64 mb-8 overflow-hidden rounded-xl">
              <Image 
                src={IMAGES.SERVICE_INDUSTRIAL} 
                alt="Industrial Applications" 
                fill
                className="object-cover"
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
                <li key={i} className="flex items-start gap-3 text-aecon-text-muted text-sm">
                  <CheckCircle2 className="h-5 w-5 text-aecon-accent shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Other Services */}
        <div className="pt-16 border-t border-aecon-border">
          <motion.div 
            {...fadeInUp}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-white mb-4 uppercase tracking-tight">{t.servicesPage.otherServicesTitle}</h2>
            <div className="w-16 h-1 bg-aecon-accent" />
          </motion.div>

          {/* Electrical Services */}
          <div className="mb-16">
            <motion.div 
              {...fadeInUp}
              className="mb-8 flex items-center gap-3"
            >
              <div className="p-2 bg-aecon-accent/10 text-aecon-accent rounded-lg">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-bold text-white uppercase tracking-tight">
                {/* @ts-ignore */}
                {t.servicesPage.electricalTitle}
              </h3>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {electricalServices.map((service, idx) => {
                const Icon = service.icon;
                // @ts-ignore
                const itemData = t.servicesPage.items[service.id];
                
                return (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-aecon-card border border-aecon-border p-6 rounded-xl hover:border-aecon-accent/50 transition-colors"
                  >
                    <div className="p-3 bg-aecon-accent/10 text-aecon-accent rounded-lg inline-block mb-4">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-3 leading-tight">
                      {itemData.title}
                    </h3>
                    <p className="text-aecon-text-muted text-sm leading-relaxed">
                      {itemData.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Mechanical Services */}
          <div>
            <motion.div 
              {...fadeInUp}
              className="mb-8 flex items-center gap-3"
            >
              <div className="p-2 bg-aecon-accent/10 text-aecon-accent rounded-lg">
                <Wrench className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-bold text-white uppercase tracking-tight">
                {/* @ts-ignore */}
                {t.servicesPage.mechanicalTitle}
              </h3>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {mechanicalServices.map((service, idx) => {
                const Icon = service.icon;
                // @ts-ignore
                const itemData = t.servicesPage.items[service.id];
                
                return (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-aecon-card border border-aecon-border p-6 rounded-xl hover:border-aecon-accent/50 transition-colors"
                  >
                    <div className="p-3 bg-aecon-accent/10 text-aecon-accent rounded-lg inline-block mb-4">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-3 leading-tight">
                      {itemData.title}
                    </h3>
                    <p className="text-aecon-text-muted text-sm leading-relaxed">
                      {itemData.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
