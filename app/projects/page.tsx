"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { PROJECTS } from "@/data/projects";
import { IMAGES } from "@/config/images";
import Image from "next/image";
import { useState } from "react";

export default function ProjectsPage() {
  const { t } = useLanguage();
  const [filterSector, setFilterSector] = useState<"all" | "hotel" | "residential" | "commercial" | "industrial" | "infrastructure">("all");

  const filteredProjects = PROJECTS.filter((p) => {
    const sectorMatch = filterSector === "all" || p.sector === filterSector;
    return sectorMatch;
  });

  return (
    <div className="min-h-screen bg-aecon-bg pt-24 md:pt-32 pb-16 md:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 md:mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 uppercase tracking-tight">{t.projectsPage.title}</h1>
          <div className="w-20 h-1 bg-aecon-accent mb-8" />
          
          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex flex-wrap gap-2">
              <button 
                onClick={() => setFilterSector("all")}
                className={`px-4 py-2 text-sm font-medium uppercase tracking-wider transition-colors border rounded-full ${filterSector === "all" ? "bg-aecon-accent text-aecon-bg border-aecon-accent" : "bg-transparent text-aecon-text-muted border-aecon-border hover:border-aecon-accent"}`}
              >
                {t.projectsPage.sectorAll}
              </button>
              <button 
                onClick={() => setFilterSector("hotel")}
                className={`px-4 py-2 text-sm font-medium uppercase tracking-wider transition-colors border rounded-full ${filterSector === "hotel" ? "bg-aecon-accent text-aecon-bg border-aecon-accent" : "bg-transparent text-aecon-text-muted border-aecon-border hover:border-aecon-accent"}`}
              >
                {t.projectsPage.sectorHotel}
              </button>
              <button 
                onClick={() => setFilterSector("residential")}
                className={`px-4 py-2 text-sm font-medium uppercase tracking-wider transition-colors border rounded-full ${filterSector === "residential" ? "bg-aecon-accent text-aecon-bg border-aecon-accent" : "bg-transparent text-aecon-text-muted border-aecon-border hover:border-aecon-accent"}`}
              >
                {t.projectsPage.sectorResidential}
              </button>
              <button 
                onClick={() => setFilterSector("industrial")}
                className={`px-4 py-2 text-sm font-medium uppercase tracking-wider transition-colors border rounded-full ${filterSector === "industrial" ? "bg-aecon-accent text-aecon-bg border-aecon-accent" : "bg-transparent text-aecon-text-muted border-aecon-border hover:border-aecon-accent"}`}
              >
                {t.projectsPage.sectorIndustrial}
              </button>
              <button 
                onClick={() => setFilterSector("infrastructure")}
                className={`px-4 py-2 text-sm font-medium uppercase tracking-wider transition-colors border rounded-full ${filterSector === "infrastructure" ? "bg-aecon-accent text-aecon-bg border-aecon-accent" : "bg-transparent text-aecon-text-muted border-aecon-border hover:border-aecon-accent"}`}
              >
                {t.projectsPage.sectorInfrastructure}
              </button>
              <button 
                onClick={() => setFilterSector("commercial")}
                className={`px-4 py-2 text-sm font-medium uppercase tracking-wider transition-colors border rounded-full ${filterSector === "commercial" ? "bg-aecon-accent text-aecon-bg border-aecon-accent" : "bg-transparent text-aecon-text-muted border-aecon-border hover:border-aecon-accent"}`}
              >
                {t.projectsPage.sectorCommercial}
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredProjects.map((project) => (
            <div key={project.id} className="group relative bg-aecon-card border border-aecon-border overflow-hidden flex flex-col h-full rounded-2xl">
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
            </div>
          ))}
        </div>
        
        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <p className="text-aecon-text-muted text-lg">Bu kriterlere uygun proje bulunamadı.</p>
          </div>
        )}
      </div>
    </div>
  );
}
