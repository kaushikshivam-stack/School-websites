"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight, Compass, ShieldCheck, Wind, TreePine, Sparkles, Layers } from "lucide-react";
import { ContentContainer } from "@/components/shared/content-container";
import { Button } from "@/components/ui/button";
import { SectionEntrance } from "@/components/motion/motion-primitives";
import { CampusLoading } from "@/components/three/campus-loading";
import { cn } from "@/lib/utils";

// Lazy-load the heavy 3D WebGL engine boundary to keep main JS bundle lightweight
const CampusExplorer = dynamic(
  () => import("@/components/three/campus-explorer").then((m) => m.CampusExplorer),
  {
    ssr: false,
    loading: () => <CampusLoading />,
  }
);

export function InfrastructureSection() {
  const [activeZone, setActiveZone] = useState<number>(0);
  const [viewMode, setViewMode] = useState<"3d" | "visual" | "blueprint">("3d");

  const zones = [
    {
      id: "rotunda",
      title: "Central Knowledge Rotunda",
      role: "ZONE 01 • SCHOLARLY HEART (ILLUSTRATIVE CONCEPT)",
      coords: "top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2",
      description: "Neoclassical collegiate library featuring fluted Doric colonnades, stepped plinth, and natural daylight lantern dome.",
      specs: "Multi-tiered reading rotunda, natural lantern dome, quiet study carrels (Illustrative Concept).",
    },
    {
      id: "stem",
      title: "Composite STEM & Robotics Pavilion",
      role: "ZONE 02 • INNOVATION & RESEARCH (ILLUSTRATIVE CONCEPT)",
      coords: "top-1/4 left-1/4",
      description: "Cantilevered glass research pavilion concept with modular robotics experimentation areas and flexible science suites.",
      specs: "Modular experimental suites, robotics testing zone, computer modeling bays (Illustrative Concept).",
    },
    {
      id: "wings",
      title: "Academic Learning Wings",
      role: "ZONE 03 • TUTORIAL SUITES (ILLUSTRATIVE CONCEPT)",
      coords: "bottom-1/3 left-1/3",
      description: "Sunlit classrooms and Harkness discussion suites designed with natural acoustic insulation and biophilic courtyard ventilation.",
      specs: "Acoustic wall treatments, generous natural lighting, flexible seminar layout (Illustrative Concept).",
    },
    {
      id: "aquatics",
      title: "Aquatics & Performing Arts Dome",
      role: "ZONE 04 • ATHLETICS & CULTURE (ILLUSTRATIVE CONCEPT)",
      coords: "top-1/3 right-1/4",
      description: "Arched architectural pavilion concept accommodating an indoor multi-lane swimming facility, performance auditorium, and rehearsal suites.",
      specs: "Indoor multi-lane aquatic training pool concept, performance hall, rehearsal suites (Illustrative Concept).",
    },
  ];

  const environmentalPoints = [
    {
      icon: TreePine,
      title: "Biophilic Green Campus",
      desc: "Native botanical landscaping, shaded courtyards, and environmentally conscious learning pavilions.",
    },
    {
      icon: Wind,
      title: "Filtered Air Circulation",
      desc: "HEPA air exchange across all indoor learning wings, laboratories, and the central auditorium.",
    },
    {
      icon: ShieldCheck,
      title: "Comprehensive Security",
      desc: "Gated entry protocols, integrated perimeter monitoring, and round-the-clock safety personnel.",
    },
  ];

  return (
    <SectionEntrance
      id="campus-masterplan"
      className="py-20 sm:py-28 bg-navy-900 text-white border-b border-gold-500/20 relative overflow-hidden"
    >
      <ContentContainer>
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="font-playfair italic font-bold text-gold-400 text-sm tracking-wider">
                CHAPTER VI //
              </span>
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-white/70">
                SPATIAL CAMPUS MASTERPLAN
              </span>
            </div>

            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              An Architectural Sanctuary Designed for Excellence
            </h2>

            <p className="text-base text-white/75 font-manrope leading-relaxed">
              Explore the masterplan zoning of EduNova International School. Each pavilion is intentionally
              positioned to balance focused scholarship, scientific discovery, and physical wellbeing.
            </p>
          </div>

          {/* View Mode Switching Dock - Balanced Grid on Mobile, Flex on Desktop */}
          <div className="grid grid-cols-3 sm:flex items-center gap-1 sm:gap-2 bg-navy-950 border border-gold-500/30 p-1 sm:p-1.5 rounded-xl w-full sm:w-auto shrink-0">
            <button
              onClick={() => setViewMode("3d")}
              type="button"
              className={cn(
                "min-h-[44px] px-1.5 sm:px-4 py-2 rounded-lg text-[10px] sm:text-xs font-mono font-semibold transition-all cursor-pointer flex items-center justify-center gap-1 sm:gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 text-center",
                viewMode === "3d"
                  ? "bg-gold-500 text-navy-950 font-bold shadow-sm"
                  : "text-white/70 hover:text-white"
              )}
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate sm:whitespace-normal">3D Explorer</span>
            </button>
            <button
              onClick={() => setViewMode("visual")}
              type="button"
              className={cn(
                "min-h-[44px] px-1.5 sm:px-4 py-2 rounded-lg text-[10px] sm:text-xs font-mono font-semibold transition-all cursor-pointer flex items-center justify-center gap-1 sm:gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 text-center",
                viewMode === "visual"
                  ? "bg-gold-500 text-navy-950 font-bold shadow-sm"
                  : "text-white/70 hover:text-white"
              )}
            >
              <Compass className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate sm:whitespace-normal">Masterplan</span>
            </button>
            <button
              onClick={() => setViewMode("blueprint")}
              type="button"
              className={cn(
                "min-h-[44px] px-1.5 sm:px-4 py-2 rounded-lg text-[10px] sm:text-xs font-mono font-semibold transition-all cursor-pointer flex items-center justify-center gap-1 sm:gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 text-center",
                viewMode === "blueprint"
                  ? "bg-gold-500 text-navy-950 font-bold shadow-sm"
                  : "text-white/70 hover:text-white"
              )}
            >
              <Layers className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate sm:whitespace-normal">2D Blueprint</span>
            </button>
          </div>
        </div>

        {/* 3D Campus Explorer Boundary Container */}
        <div
          id="campus-3d-boundary"
          data-engine-boundary="interactive-3d-ready"
          className="relative rounded-3xl overflow-hidden border border-gold-500/35 bg-navy-950 shadow-luxury"
        >
          {viewMode === "3d" ? (
            /* Interactive 3D WebGL Campus Explorer */
            <CampusExplorer
              onToggle2DBlueprint={() => setViewMode("blueprint")}
            />
          ) : viewMode === "visual" ? (
            /* Visual Masterplan with Interactive Hotspots */
            <div className="relative aspect-[16/9] min-h-[420px] sm:min-h-[540px] w-full">
              <Image
                src="/images/home/campus-architecture.jpg"
                alt="EduNova Conceptual Architectural Campus Masterplan"
                fill
                sizes="100vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-navy-950/60" />

              {/* Top Telemetry HUD */}
              <div className="absolute top-4 sm:top-5 left-4 sm:left-5 right-4 sm:right-5 flex flex-wrap items-center justify-between gap-2 sm:gap-3 pointer-events-none z-10">
                <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-navy-900/90 backdrop-blur-md border border-gold-500/40 text-[10px] sm:text-xs font-mono text-gold-400 max-w-full">
                  <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                  <span className="truncate sm:whitespace-normal">DEMO CONCEPT • ILLUSTRATIVE ARCHITECTURAL MASTERPLAN</span>
                </div>
                <div className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-navy-900/90 backdrop-blur-md border border-white/10 text-xs font-mono text-white/70">
                  <span>Architectural Overview Mode</span>
                </div>
              </div>

              {/* Interactive Pulsing Hotspot Beacons */}
              {zones.map((zone, idx) => {
                const isSelected = idx === activeZone;
                return (
                  <div
                    key={zone.id}
                    className={cn("absolute z-20 cursor-pointer group", zone.coords)}
                    onClick={() => setActiveZone(idx)}
                  >
                    <div className="relative flex items-center justify-center">
                      <span className="absolute w-8 h-8 rounded-full bg-gold-400/30 animate-ping pointer-events-none" />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveZone(idx);
                        }}
                        className={cn(
                          "w-7 h-7 rounded-full flex items-center justify-center font-mono text-xs font-bold transition-transform duration-200 shadow-luxury focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 cursor-pointer",
                          isSelected
                            ? "bg-gold-500 text-navy-950 scale-125 ring-4 ring-gold-400/50"
                            : "bg-navy-900 text-gold-400 border border-gold-500/60 hover:scale-110"
                        )}
                        aria-label={`Inspect ${zone.title}`}
                        aria-pressed={isSelected}
                      >
                        {idx + 1}
                      </button>
                      <div className="absolute top-9 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded bg-navy-900/90 backdrop-blur-md border border-gold-500/30 text-[10px] font-mono text-white pointer-events-none opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity">
                        {zone.title}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Bottom Active Zone Information Drawer / Overlay */}
              <div className="absolute bottom-5 left-5 right-5 sm:left-8 sm:right-auto sm:max-w-md p-5 sm:p-6 rounded-2xl bg-navy-900/95 backdrop-blur-md border border-gold-500/40 text-white z-20 shadow-luxury">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-gold-400 block mb-1">
                  {zones[activeZone].role}
                </span>
                <h3 className="font-playfair text-lg sm:text-xl font-bold text-white mb-1.5">
                  {zones[activeZone].title}
                </h3>
                <p className="text-xs font-manrope text-white/80 leading-relaxed mb-3">
                  {zones[activeZone].description}
                </p>
                <div className="text-[11px] font-mono text-gold-300 border-t border-gold-500/20 pt-2 mb-3">
                  Specs: {zones[activeZone].specs}
                </div>
                <div className="flex items-center gap-3">
                  <Button asChild variant="gold" size="sm" className="shadow-xs">
                    <Link href="/facilities" className="flex items-center gap-1.5">
                      <span>Explore Facilities</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </Button>
                  <button
                    onClick={() => setViewMode("3d")}
                    type="button"
                    className="text-[10px] font-mono text-gold-400 hover:text-gold-300 transition-colors cursor-pointer"
                  >
                    Open in 3D Explorer
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* 2D Blueprint Accessible Alternative View */
            <div className="p-4 sm:p-6 md:p-10 space-y-6 sm:space-y-8 bg-navy-950">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 border-b border-gold-500/20 pb-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider text-gold-400 block break-words">
                      ACCESSIBLE 2D ARCHITECTURAL MASTERPLAN
                    </span>
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-950/80 text-emerald-400 border border-emerald-500/30 font-semibold">
                      WCAG AA
                    </span>
                  </div>
                  <h3 className="font-playfair text-xl sm:text-2xl font-bold text-white mt-0.5 leading-snug">
                    Campus Architectural Zoning Grid
                  </h3>
                </div>
                <Button
                  onClick={() => setViewMode("3d")}
                  variant="gold"
                  size="sm"
                  className="min-h-[44px] cursor-pointer shrink-0 w-full sm:w-auto justify-center"
                >
                  <Sparkles className="w-3.5 h-3.5 mr-1.5" />
                  <span>Launch 3D Explorer</span>
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                {zones.map((z, idx) => (
                  <div
                    key={z.id}
                    className="p-4 sm:p-6 rounded-2xl bg-navy-900 border border-gold-500/25 space-y-2.5 sm:space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-gold-400">{z.role}</span>
                      <span className="w-6 h-6 rounded-full bg-gold-500 text-navy-950 font-mono font-bold text-xs flex items-center justify-center">
                        {idx + 1}
                      </span>
                    </div>
                    <h4 className="font-playfair text-xl font-bold text-white">{z.title}</h4>
                    <p className="text-xs text-white/75 font-manrope leading-relaxed">{z.description}</p>
                    <div className="text-[11px] font-mono text-gold-300 border-t border-gold-500/20 pt-2">
                      Key Specifications: {z.specs}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Environmental & Health Infrastructure Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10">
          {environmentalPoints.map((pt) => {
            const Icon = pt.icon;
            return (
              <div
                key={pt.title}
                className="p-5 rounded-2xl bg-navy-950/70 border border-gold-500/20 space-y-2"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-playfair font-bold text-base text-white">{pt.title}</h4>
                </div>
                <p className="text-xs text-white/70 font-manrope leading-relaxed">{pt.desc}</p>
              </div>
            );
          })}
        </div>
      </ContentContainer>
    </SectionEntrance>
  );
}

