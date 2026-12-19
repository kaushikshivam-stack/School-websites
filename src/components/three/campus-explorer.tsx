"use client";

import React, { useState, useEffect, useCallback, useId } from "react";
import Link from "next/link";
import {
  Layers,
  RotateCcw,
  ArrowRight,
  X,
  Compass,
  CheckCircle2,
  Sun,
  Sunset,
  Moon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CAMPUS_ZONES, type CampusZone } from "@/lib/three/campus-zones";
import {
  LIGHTING_PRESETS,
  type LightingPresetId,
} from "@/lib/three/campus-config";
import { getDeviceProfile, type DeviceProfile } from "@/lib/three/device-capabilities";
import { CampusScene } from "./campus-scene";
import { CampusLoading } from "./campus-loading";
import { CampusFallback } from "./campus-fallback";
import { cn } from "@/lib/utils";

const PRESET_CYCLE: LightingPresetId[] = ["daylight", "golden", "twilight"];

interface CampusExplorerProps {
  onToggle2DBlueprint?: () => void;
  className?: string;
}

export function CampusExplorer({ onToggle2DBlueprint, className }: CampusExplorerProps) {
  const [activeZoneId, setActiveZoneId] = useState<number | null>(null);
  const [lightingPreset, setLightingPreset] = useState<LightingPresetId>("daylight");
  const [deviceProfile, setDeviceProfile] = useState<DeviceProfile | null>(null);
  const [is3DReady, setIs3DReady] = useState<boolean>(false);
  const [webGLError, setWebGLError] = useState<boolean>(false);
  const [resetSignal, setResetSignal] = useState<number>(0);
  const [announcement, setAnnouncement] = useState<string>(
    "Interactive 3D Campus Explorer loaded. Use 1 through 4 to inspect zones, or D, G, T to adjust atmospheric lighting."
  );

  const explorerId = useId();

  // Detect runtime device capabilities on mount
  useEffect(() => {
    const profile = getDeviceProfile();
    setDeviceProfile(profile);

    if (!profile.hasWebGL) {
      setWebGLError(true);
    } else {
      // Small simulated hydration delay for smooth canvas mount
      const t = setTimeout(() => setIs3DReady(true), 150);
      return () => clearTimeout(t);
    }
  }, []);

  const activeZone: CampusZone | undefined =
    activeZoneId !== null ? CAMPUS_ZONES.find((z) => z.id === activeZoneId) : undefined;

  // Handle Zone Selection
  const handleSelectZone = useCallback((id: number) => {
    setActiveZoneId(id);
    const zone = CAMPUS_ZONES.find((z) => z.id === id);
    if (zone) {
      setAnnouncement(`Focused on ${zone.title}. ${zone.description}`);
    }
  }, []);

  // Handle Camera Reset
  const handleResetCamera = useCallback(() => {
    setActiveZoneId(null);
    setResetSignal((s) => s + 1);
    setAnnouncement("Camera reset to campus overview.");
  }, []);

  // Handle Lighting Preset Selection
  const handleSelectLighting = useCallback((presetId: LightingPresetId) => {
    setLightingPreset(presetId);
    const info = LIGHTING_PRESETS[presetId];
    if (info) {
      setAnnouncement(`Lighting atmosphere changed to ${info.name}. ${info.description}`);
    }
  }, []);

  // Handle Cycling Lighting Preset
  const handleCycleLighting = useCallback(() => {
    setLightingPreset((prev) => {
      const nextIdx = (PRESET_CYCLE.indexOf(prev) + 1) % PRESET_CYCLE.length;
      const nextId = PRESET_CYCLE[nextIdx];
      const info = LIGHTING_PRESETS[nextId];
      if (info) {
        setAnnouncement(`Lighting atmosphere changed to ${info.name}. ${info.description}`);
      }
      return nextId;
    });
  }, []);

  // Keyboard Navigation Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if user is typing in an input
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA"
      ) {
        return;
      }

      if (e.key === "Escape") {
        if (activeZoneId !== null) {
          handleResetCamera();
        }
      } else if (e.key === "1") {
        handleSelectZone(0);
      } else if (e.key === "2") {
        handleSelectZone(1);
      } else if (e.key === "3") {
        handleSelectZone(2);
      } else if (e.key === "4") {
        handleSelectZone(3);
      } else if (e.key === "0" || e.key === "r" || e.key === "R") {
        handleResetCamera();
      } else if (e.key === "d" || e.key === "D") {
        handleSelectLighting("daylight");
      } else if (e.key === "g" || e.key === "G") {
        handleSelectLighting("golden");
      } else if (e.key === "t" || e.key === "T") {
        handleSelectLighting("twilight");
      } else if (e.key === "l" || e.key === "L") {
        handleCycleLighting();
      } else if (e.key === "b" || e.key === "B") {
        if (onToggle2DBlueprint) {
          onToggle2DBlueprint();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    activeZoneId,
    handleResetCamera,
    handleSelectZone,
    handleSelectLighting,
    handleCycleLighting,
    onToggle2DBlueprint,
  ]);

  // Fallback if WebGL unavailable or narrow mobile
  if (webGLError || (deviceProfile && !deviceProfile.hasWebGL)) {
    return (
      <CampusFallback
        canReturnTo3D={false}
        onReturnTo3D={() => {}}
      />
    );
  }

  return (
    <div
      id="campus-3d-explorer-container"
      className={cn(
        "relative aspect-[16/9] min-h-[500px] sm:min-h-[600px] lg:min-h-[660px] w-full rounded-3xl overflow-hidden border border-gold-500/35 bg-navy-950 shadow-luxury select-none",
        className
      )}
    >
      {/* Screen-Reader Announcer */}
      <div aria-live="polite" className="sr-only">
        {announcement}
      </div>

      {/* ============================================================== */}
      {/* 1. TOP HUD TELEMETRY & ATMOSPHERE BAR                          */}
      {/* ============================================================== */}
      <div className="absolute top-3 sm:top-5 left-3 sm:left-6 right-3 sm:right-6 flex items-center justify-between gap-3 pointer-events-none z-20">
        {/* Brand & Demo Pill */}
        <div className="pointer-events-auto inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-navy-900/90 backdrop-blur-md border border-gold-500/40 text-xs font-mono text-gold-400 shadow-luxury shrink-0">
          <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
          <span className="font-bold tracking-wide">3D CAMPUS EXPLORER</span>
          <span className="text-white/40 hidden md:inline">•</span>
          <span className="text-white/70 hidden md:inline">CONCEPTUAL ARCHITECTURAL MODEL</span>
        </div>

        {/* Action Controls & Atmosphere Selector Right */}
        <div className="pointer-events-auto flex items-center gap-2 shrink-0">
          {/* Cinematic Atmospheric Lighting Selector */}
          <div
            role="radiogroup"
            aria-label="Cinematic Lighting Atmosphere Presets"
            className="flex items-center p-1 rounded-2xl bg-navy-950/95 backdrop-blur-xl border border-gold-500/40 shadow-luxury gap-1 shrink-0"
          >
            {[
              { id: "daylight", name: "Academic Daylight", hotkey: "D", icon: Sun, label: "Daylight" },
              { id: "golden", name: "Golden Hour", hotkey: "G", icon: Sunset, label: "Golden" },
              { id: "twilight", name: "Twilight Prestige", hotkey: "T", icon: Moon, label: "Twilight" },
            ].map((opt) => {
              const isSelected = lightingPreset === opt.id;
              const Icon = opt.icon;
              return (
                <button
                  key={opt.id}
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => handleSelectLighting(opt.id as LightingPresetId)}
                  type="button"
                  title={`${opt.name} Atmosphere (Keyboard Shortcut: ${opt.hotkey})`}
                  aria-label={`${opt.name} atmosphere preset (Key: ${opt.hotkey})`}
                  className={cn(
                    "min-h-[44px] min-w-[44px] px-2.5 sm:px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-mono font-bold transition-all duration-200 cursor-pointer flex items-center gap-1.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950",
                    isSelected
                      ? "bg-gold-500 text-navy-950 border border-gold-300 shadow-md font-extrabold"
                      : "bg-navy-900/80 text-white/90 border border-transparent hover:border-gold-500/40 hover:bg-navy-800 hover:text-gold-300"
                  )}
                >
                  <Icon className={cn("w-3.5 h-3.5 shrink-0", isSelected ? "text-navy-950" : "text-gold-400")} />
                  <span className="hidden sm:inline whitespace-nowrap">{opt.label}</span>
                </button>
              );
            })}
          </div>

          {onToggle2DBlueprint && (
            <Button
              onClick={onToggle2DBlueprint}
              variant="outlineGold"
              size="sm"
              aria-label="Switch to 2D Blueprint Masterplan (Keyboard Shortcut: B)"
              title="Switch to 2D Blueprint Masterplan (Key: B)"
              className="min-h-[44px] text-xs font-mono bg-navy-900/95 backdrop-blur-md border border-gold-500/50 hover:bg-gold-500 hover:text-navy-950 text-white font-bold transition-all duration-200 cursor-pointer px-3.5 shrink-0 hidden lg:inline-flex items-center gap-1.5 shadow-sm group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
            >
              <Layers className="w-3.5 h-3.5 text-gold-400 group-hover:text-navy-950 shrink-0" />
              <span className="text-white group-hover:text-navy-950 font-bold tracking-wide">2D Blueprint</span>
              <span className="hidden xl:inline-block ml-1 px-1.5 py-0.5 rounded text-[10px] font-mono bg-navy-950 text-gold-400 border border-gold-500/30 group-hover:bg-navy-900 group-hover:text-gold-300">
                B
              </span>
            </Button>
          )}

          <div className="hidden 2xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-navy-900/85 backdrop-blur-md border border-white/10 text-[11px] font-mono text-white/60 shrink-0">
            <Compass className="w-3.5 h-3.5 text-gold-400" />
            <span>Orbit: Drag • Zoom: Scroll • Jump: 1–4 • Light: D/G/T</span>
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 2. 3D WEBGL CANVAS SCENE                                       */}
      {/* ============================================================== */}
      {!is3DReady ? (
        <CampusLoading />
      ) : (
        <CampusScene
          activeZoneId={activeZoneId}
          onSelectZone={handleSelectZone}
          prefersReducedMotion={deviceProfile?.prefersReducedMotion ?? false}
          enableShadows={deviceProfile?.enableShadows ?? true}
          recommendedDPR={deviceProfile?.recommendedDPR ?? 1.5}
          resetSignal={resetSignal}
          lightingPreset={lightingPreset}
          onWebGLError={() => setWebGLError(true)}
        />
      )}

      {/* ============================================================== */}
      {/* 3. ACCESSIBLE HOTSPOT ZONE SELECTOR DOCK (BOTTOM)              */}
      {/* ============================================================== */}
      <div className="absolute bottom-3 sm:bottom-5 left-1.5 sm:left-6 right-1.5 sm:right-6 flex flex-wrap items-end justify-between gap-3 pointer-events-none z-20">
        {/* Zone Navigation Pills (High-Contrast Luxury Styling - WCAG AA 44px Touch Targets) */}
        <div
          role="region"
          aria-label="Campus Zone Navigation Hotspots"
          className="pointer-events-auto flex items-center gap-1 sm:gap-2 p-1 sm:p-2 rounded-2xl bg-navy-950/95 backdrop-blur-xl border border-gold-500/50 shadow-luxury max-w-full overflow-x-auto"
        >
          {CAMPUS_ZONES.map((zone, idx) => {
            const isSelected = activeZoneId === zone.id;
            // High-contrast clean labels for all viewports
            const shortTitles = ["Rotunda", "STEM", "Wings", "Dome"];
            return (
              <button
                key={zone.slug}
                onClick={() => handleSelectZone(zone.id)}
                type="button"
                aria-pressed={isSelected}
                aria-label={`Inspect ${zone.title} (Keyboard Shortcut: ${idx + 1})`}
                title={`Inspect ${zone.title} (Key ${idx + 1})`}
                className={cn(
                  "min-h-[44px] min-w-[44px] px-1.5 sm:px-3.5 py-2 rounded-xl text-[11px] sm:text-xs font-mono font-bold transition-all duration-200 cursor-pointer flex items-center gap-1 sm:gap-2 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950",
                  isSelected
                    ? "bg-gold-500 text-navy-950 border border-gold-300 shadow-md scale-102 font-extrabold"
                    : "bg-navy-900/90 text-white border border-gold-500/25 hover:border-gold-500/60 hover:bg-navy-800 hover:text-gold-300"
                )}
              >
                <span
                  className={cn(
                    "w-5 h-5 rounded-md text-[11px] flex items-center justify-center font-mono font-bold shrink-0",
                    isSelected
                      ? "bg-navy-950 text-gold-400 border border-navy-900"
                      : "bg-gold-500/25 text-gold-300 border border-gold-500/35"
                  )}
                >
                  {idx + 1}
                </span>
                <span className="hidden lg:inline whitespace-nowrap">{zone.title}</span>
                <span className="lg:hidden whitespace-nowrap">{shortTitles[idx]}</span>
              </button>
            );
          })}

          {/* Reset Overview Control */}
          <button
            onClick={handleResetCamera}
            type="button"
            aria-label="Reset Camera Overview (Keyboard Shortcut: Key 0 or R)"
            title="Reset Camera Overview (Key: 0 or R)"
            className="min-h-[44px] min-w-[44px] px-2 sm:px-3 py-2 rounded-xl text-[11px] sm:text-xs font-mono font-bold text-gold-300 hover:text-white bg-navy-900/80 hover:bg-navy-800 border border-gold-500/30 hover:border-gold-500/60 transition-colors cursor-pointer flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950 shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5 text-gold-400 shrink-0" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 4. SLIDE-IN EDITORIAL ZONE INFORMATION DRAWER                  */}
      {/* ============================================================== */}
      {activeZone && (
        <div
          role="dialog"
          aria-labelledby={`${explorerId}-title`}
          aria-describedby={`${explorerId}-desc`}
          className="absolute top-16 sm:top-20 right-4 sm:right-6 bottom-20 sm:bottom-24 w-[calc(100%-2rem)] sm:w-[360px] lg:w-[400px] max-h-[calc(100%-8rem)] z-30 flex flex-col justify-between p-5 sm:p-6 lg:p-7 rounded-2xl bg-navy-900/95 backdrop-blur-xl border border-gold-500/40 text-white shadow-luxury overflow-y-auto animate-in fade-in slide-in-from-right-4 duration-300"
        >
          {/* Header with Close Button */}
          <div>
            <div className="flex items-center justify-between gap-3 mb-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-gold-400">
                {activeZone.badge}
              </span>
              <button
                onClick={handleResetCamera}
                type="button"
                aria-label="Close Information Drawer (Escape)"
                title="Close (Esc)"
                className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-gold-500 hover:text-navy-950 flex items-center justify-center transition-colors cursor-pointer text-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h3
              id={`${explorerId}-title`}
              className="font-playfair text-xl sm:text-2xl font-bold text-white mb-1.5 leading-snug"
            >
              {activeZone.title}
            </h3>

            <p className="text-xs font-mono text-gold-300/90 mb-3">{activeZone.role}</p>

            <p
              id={`${explorerId}-desc`}
              className="text-xs sm:text-sm font-manrope text-white/85 leading-relaxed mb-4"
            >
              {activeZone.description}
            </p>

            {/* Architectural Highlights */}
            <div className="space-y-1.5 border-t border-gold-500/20 pt-3 mb-4">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-gold-400 block mb-1">
                Architectural Highlights
              </span>
              {activeZone.keyPoints.map((pt, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 text-xs font-manrope text-white/80"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>

            {/* Specifications Tag */}
            <div className="p-2.5 rounded-xl bg-navy-950/80 border border-gold-500/20 text-[11px] font-mono text-gold-300/90 leading-relaxed mb-4">
              <span className="font-bold text-white">Specs: </span>
              {activeZone.specs}
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-3 border-t border-gold-500/20 flex flex-wrap items-center gap-3">
            <Button asChild variant="gold" size="sm" className="min-h-[44px] px-4 shadow-xs cursor-pointer">
              <Link href={activeZone.linkHref} className="flex items-center gap-1.5">
                <span>Explore Facilities</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </Button>
            <button
              onClick={handleResetCamera}
              type="button"
              className="min-h-[44px] px-3 text-xs font-mono text-white/70 hover:text-white transition-colors cursor-pointer flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
            >
              Return to Overview
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
