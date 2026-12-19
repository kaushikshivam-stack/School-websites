"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Compass, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CAMPUS_ZONES } from "@/lib/three/campus-zones";

interface CampusFallbackProps {
  onReturnTo3D?: () => void;
  canReturnTo3D?: boolean;
}

export function CampusFallback({ onReturnTo3D, canReturnTo3D = true }: CampusFallbackProps) {
  return (
    <div className="p-4 sm:p-6 md:p-10 space-y-6 sm:space-y-8 bg-navy-950 text-white rounded-3xl border border-gold-500/35 shadow-luxury">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 border-b border-gold-500/20 pb-5">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider text-gold-400 block break-words">
              ACCESSIBLE 2D ARCHITECTURAL MASTERPLAN
            </span>
            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-950/80 text-emerald-400 border border-emerald-500/30 font-semibold">
              WCAG 2.1 AA
            </span>
          </div>
          <h3 className="font-playfair text-xl sm:text-3xl font-bold text-white leading-tight">
            Campus Architectural Zoning Blueprint
          </h3>
        </div>

        {canReturnTo3D && onReturnTo3D && (
          <Button
            onClick={onReturnTo3D}
            variant="gold"
            size="sm"
            className="min-h-[44px] shrink-0 w-full sm:w-auto flex items-center justify-center gap-2 cursor-pointer shadow-xs"
          >
            <Compass className="w-4 h-4" />
            <span>Launch 3D Campus Explorer</span>
          </Button>
        )}
      </div>

      {/* 4 Interactive Zone Blueprint Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CAMPUS_ZONES.map((zone, idx) => (
          <div
            key={zone.slug}
            className="p-6 rounded-2xl bg-navy-900/90 border border-gold-500/25 space-y-3.5 hover:border-gold-500/50 transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-gold-400">{zone.badge}</span>
              <span className="w-7 h-7 rounded-full bg-gold-500 text-navy-950 font-mono font-bold text-xs flex items-center justify-center">
                {idx + 1}
              </span>
            </div>

            <div>
              <h4 className="font-playfair text-xl font-bold text-white mb-1">{zone.title}</h4>
              <p className="text-xs font-mono text-gold-300/80">{zone.role}</p>
            </div>

            <p className="text-xs text-white/80 font-manrope leading-relaxed">
              {zone.description}
            </p>

            <ul className="space-y-1.5 text-xs text-white/70 font-manrope border-t border-gold-500/15 pt-2.5">
              {zone.keyPoints.map((pt, i) => (
                <li key={i} className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400 shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <div className="text-[11px] font-mono text-gold-300/90 border-t border-gold-500/15 pt-2 flex items-center justify-between">
              <span className="truncate">Specs: {zone.specs}</span>
              <Link
                href={zone.linkHref}
                className="inline-flex items-center gap-1 text-gold-400 hover:text-gold-300 font-semibold text-xs shrink-0 ml-2"
              >
                <span>Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Accessible Footer Note */}
      <div className="flex items-center gap-2 text-xs font-mono text-white/60 pt-2 border-t border-gold-500/15">
        <ShieldCheck className="w-4 h-4 text-gold-400 shrink-0" />
        <span>
          High-contrast accessible mode active. All campus facility data is fully readable by screen readers and keyboard navigation.
        </span>
      </div>
    </div>
  );
}
