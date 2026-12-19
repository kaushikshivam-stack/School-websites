"use client";

import React from "react";
import { Sparkles } from "lucide-react";

export function CampusLoading() {
  return (
    <div className="relative aspect-[16/9] min-h-[460px] sm:min-h-[560px] w-full flex flex-col items-center justify-center bg-navy-950 text-white p-6 rounded-3xl overflow-hidden border border-gold-500/30">
      {/* Background Architectural Blueprint Lines */}
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(198, 161, 91, 0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(198, 161, 91, 0.2) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Central Loading Telemetry Capsule */}
      <div className="relative z-10 flex flex-col items-center gap-4 text-center max-w-md p-8 rounded-2xl bg-navy-900/90 backdrop-blur-md border border-gold-500/40 shadow-luxury">
        <div className="relative flex items-center justify-center">
          <div className="w-12 h-12 rounded-full border-2 border-gold-500/30 border-t-gold-400 animate-spin" />
          <Sparkles className="w-5 h-5 text-gold-400 absolute animate-pulse" />
        </div>

        <div className="space-y-1.5">
          <span className="text-[10px] font-mono uppercase tracking-widest text-gold-400 font-bold block">
            DEMO ARCHITECTURAL PLATFORM
          </span>
          <h4 className="font-playfair text-xl font-bold text-white">
            Initializing 3D Campus Explorer
          </h4>
          <p className="text-xs font-manrope text-white/70 leading-relaxed">
            Generating procedural architectural pavilions, PBR lighting, and spatial telemetry...
          </p>
        </div>

        <div className="w-full bg-navy-950 h-1.5 rounded-full overflow-hidden border border-gold-500/20">
          <div className="h-full bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500 w-3/4 animate-pulse rounded-full" />
        </div>
      </div>
    </div>
  );
}
