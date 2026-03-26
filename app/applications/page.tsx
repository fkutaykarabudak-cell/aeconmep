"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { APPLICATIONS } from "@/data/applications";
import { IMAGES } from "@/config/images";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ApplicationsPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-aecon-bg pt-24 md:pt-32 pb-16 md:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 md:mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 uppercase tracking-tight">{t.applications.title}</h1>
          <div className="w-20 h-1 bg-aecon-accent mb-6" />
          <p className="text-aecon-text-muted max-w-2xl text-lg">
            {t.applications.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          {APPLICATIONS.map((app) => (
            <div key={app.id} className="group bg-aecon-card border border-aecon-border overflow-hidden flex flex-col h-full hover:border-aecon-accent/50 transition-colors rounded-2xl">
              <div className="aspect-[4/3] overflow-hidden relative shrink-0">
                <div className="absolute inset-0 bg-aecon-bg/20 group-hover:bg-transparent transition-colors z-10" />
                <Image
                  src={IMAGES[app.imageKey as keyof typeof IMAGES] || IMAGES.HERO_BG}
                  alt={app.title}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-wide group-hover:text-aecon-accent transition-colors">
                  {app.title}
                </h3>
                <p className="text-sm text-aecon-text-muted leading-relaxed mb-8 flex-grow">
                  {app.description}
                </p>
                <Link 
                  href={app.link}
                  className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-aecon-accent hover:text-white transition-colors mt-auto"
                >
                  {t.applications.viewDetails} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
