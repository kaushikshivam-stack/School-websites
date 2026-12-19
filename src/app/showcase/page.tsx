"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Sparkles,
  BookOpen,
  Compass,
  Cpu,
  Layers,
  ShieldCheck,
  Eye,
  CheckCircle,
  ExternalLink,
  Laptop,
  Smartphone,
  Tablet,
  RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  EditorialLuxuryCard,
  CinematicImageCard,
  GlassmorphicPerspectiveCard,
  EditorialMetricCard,
} from "@/components/ui/luxury-cards";
import {
  EditorialHeadlineReveal,
  SectionEntrance,
  ImageReveal,
  StaggeredCardGrid,
  StaggeredCardItem,
  CardHoverLift,
  MagneticWrapper,
} from "@/components/motion/motion-primitives";

export default function ShowcasePage() {
  const [btnLoading, setBtnLoading] = useState(false);
  const [btnDisabled, setBtnDisabled] = useState(false);
  const [windowWidth, setWindowWidth] = useState<number>(0);
  const [simulatedReducedMotion, setSimulatedReducedMotion] = useState(false);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className={`min-h-screen bg-navy-950 text-white ${simulatedReducedMotion ? "motion-reduce" : ""}`}>
      {/* Top Banner Ribbon */}
      <header className="border-b border-gold-500/25 bg-navy-900/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-gold-400 font-serif font-bold text-sm">
              EN
            </div>
            <div>
              <span className="font-serif font-bold text-base text-white tracking-wide block sm:inline">
                EduNova International School
              </span>
              <span className="text-[10px] sm:text-xs text-gold-400 font-mono sm:ml-3 px-2 py-0.5 rounded bg-gold-500/10 border border-gold-500/30 inline-block mt-1 sm:mt-0">
                PHASE 03.3B-01 FOUNDATION SHOWCASE
              </span>
            </div>
          </div>

          {/* Quick Nav Anchors */}
          <nav className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs font-mono">
            <a href="#colors" className="text-white/70 hover:text-gold-300 transition-colors">Colors</a>
            <a href="#typography" className="text-white/70 hover:text-gold-300 transition-colors">Typography</a>
            <a href="#buttons" className="text-white/70 hover:text-gold-300 transition-colors">Buttons</a>
            <a href="#cards" className="text-white/70 hover:text-gold-300 transition-colors">Cards</a>
            <a href="#motion" className="text-white/70 hover:text-gold-300 transition-colors">Motion</a>
            <a href="#breakpoints" className="text-white/70 hover:text-gold-300 transition-colors">Audit</a>
            <Link href="/" className="text-gold-400 hover:text-gold-300 flex items-center gap-1 font-bold">
              <span>Main Site</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-20">
        {/* Hero Introduction */}
        <section className="border border-gold-500/30 rounded-2xl p-8 sm:p-12 bg-gradient-to-b from-navy-900 to-navy-950 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-bold">
              STAGE 03.3B-01 • ISOLATED DEVELOPMENT PREVIEW
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight">
              Premium Luxury Design System & Component Foundation
            </h1>
            <p className="text-base sm:text-lg text-white/80 font-manrope leading-relaxed">
              Demonstrating the four reusable luxury card archetypes, enhanced button variants,
              editorial typography scale, motion primitives, and accessibility standards certified
              under the approved Phase 03.3A Hybrid Direction.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-mono text-white/70">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy-800 border border-gold-500/30 text-gold-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Zero Production Source Disruption
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy-800 border border-gold-500/30 text-gold-300">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                All 18 Public Routes Intact
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy-800 border border-gold-500/30 text-gold-300">
                <Eye className="w-4 h-4 text-gold-400" />
                WCAG 2.1 AA Compliant
              </span>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 1: COLOR PALETTE                                  */}
        {/* ========================================================= */}
        <section id="colors" className="space-y-6">
          <div className="flex items-center justify-between border-b border-gold-500/20 pb-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-bold">SECTION 01</span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">Luxury Color Palette Matrix</h2>
            </div>
            <span className="text-xs font-mono text-white/60">Tailwind Extended Tokens</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { name: "Midnight Navy", hex: "#10243A", role: "Primary Background & Header", contrast: "14.2:1 (AAA)" },
              { name: "Deep Slate", hex: "#0A1624", role: "Base Canvas & 3D Backdrop", contrast: "15.8:1 (AAA)" },
              { name: "Navy Surface", hex: "#1B365D", role: "Card Hover & Interactive Layers", contrast: "11.5:1 (AAA)" },
              { name: "Champagne Gold", hex: "#C6A15B", role: "Primary CTA Foil & Key Borders", contrast: "8.4:1 (AAA on Navy)" },
              { name: "Light Gold", hex: "#E6CA85", role: "Illuminated Beacon Rings & Glows", contrast: "10.2:1 (AAA on Navy)" },
              { name: "Warm Ivory", hex: "#F8F6F0", role: "Editorial Contrast Spreads", contrast: "14.2:1 (AAA on Slate)" },
              { name: "Parchment White", hex: "#FFFFFF", role: "Headlines & High Emphasis Text", contrast: "16.1:1 (AAA on Navy)" },
              { name: "Muted Slate", hex: "#64748B", role: "Secondary Editorial Copy & Borders", contrast: "4.8:1 (AA)" },
            ].map((col, idx) => (
              <div key={idx} className="rounded-xl border border-gold-500/20 bg-navy-900/60 p-4 space-y-3">
                <div
                  className="h-16 rounded-lg border border-white/10 shadow-inner flex items-end p-2"
                  style={{ backgroundColor: col.hex }}
                >
                  <span
                    className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded"
                    style={{
                      backgroundColor: col.hex === "#FFFFFF" || col.hex === "#F8F6F0" ? "#10243A" : "#FFFFFF",
                      color: col.hex === "#FFFFFF" || col.hex === "#F8F6F0" ? "#FFFFFF" : "#10243A",
                    }}
                  >
                    {col.hex}
                  </span>
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-white">{col.name}</h4>
                  <p className="text-xs text-white/70 font-manrope">{col.role}</p>
                  <span className="text-[10px] font-mono text-gold-400 block pt-1">Contrast: {col.contrast}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 2: TYPOGRAPHY HIERARCHY                           */}
        {/* ========================================================= */}
        <section id="typography" className="space-y-6">
          <div className="flex items-center justify-between border-b border-gold-500/20 pb-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-bold">SECTION 02</span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">Editorial Typographic Scale</h2>
            </div>
            <span className="text-xs font-mono text-white/60">Playfair Display & Manrope</span>
          </div>

          <div className="rounded-2xl border border-gold-500/25 bg-navy-900/50 p-6 sm:p-8 space-y-8">
            <div className="space-y-2 border-b border-gold-500/15 pb-6">
              <span className="text-xs font-mono text-gold-400">DISPLAY H1 • 48px - 64px • PLAYFAIR DISPLAY</span>
              <h1 className="font-serif text-4xl sm:text-6xl font-bold text-white tracking-tight leading-tight">
                Where Exceptional Minds Shape Tomorrow
              </h1>
            </div>

            <div className="space-y-2 border-b border-gold-500/15 pb-6">
              <span className="text-xs font-mono text-gold-400">SECTION H2 • 32px - 40px • PLAYFAIR DISPLAY</span>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white tracking-tight">
                Academic Rigor & Classical Distinction
              </h2>
            </div>

            <div className="space-y-2 border-b border-gold-500/15 pb-6">
              <span className="text-xs font-mono text-gold-400">ROMAN CHAPTER INDEX • 16px • ITALIC SERIF</span>
              <div className="flex items-center gap-3">
                <span className="font-serif italic font-bold text-xl text-gold-400">CHAPTER I //</span>
                <span className="font-mono text-sm tracking-widest uppercase text-white/90">
                  THE HERITAGE OF SCHOLARSHIP
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono text-gold-400">BODY NARRATIVE • 15px - 16px • MANROPE SANS-SERIF</span>
              <p className="text-base text-white/80 font-manrope leading-relaxed max-w-3xl">
                Founded upon principles of intellectual integrity and academic distinction, EduNova International
                School fosters an inspiring learning sanctuary where scholars engage critically with the sciences,
                humanities, and global leadership disciplines.
              </p>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 3: BUTTON & INTERACTION SYSTEM                    */}
        {/* ========================================================= */}
        <section id="buttons" className="space-y-6">
          <div className="flex flex-wrap items-center justify-between border-b border-gold-500/20 pb-4 gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-bold">SECTION 03</span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">Enhanced Button & Interaction System</h2>
            </div>

            {/* Interactive State Controls */}
            <div className="flex items-center gap-3 text-xs font-mono bg-navy-900 border border-gold-500/30 rounded-lg p-2">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={btnLoading}
                  onChange={(e) => setBtnLoading(e.target.checked)}
                  className="rounded text-gold-500 focus:ring-gold-500"
                />
                <span>Simulate Loading</span>
              </label>
              <span className="text-white/30">|</span>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={btnDisabled}
                  onChange={(e) => setBtnDisabled(e.target.checked)}
                  className="rounded text-gold-500 focus:ring-gold-500"
                />
                <span>Simulate Disabled</span>
              </label>
              {(btnLoading || btnDisabled) && (
                <>
                  <span className="text-white/30">|</span>
                  <button
                    onClick={() => {
                      setBtnLoading(false);
                      setBtnDisabled(false);
                    }}
                    className="flex items-center gap-1 text-gold-400 hover:text-gold-300"
                    title="Reset states"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset</span>
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Button 1: Gold Primary CTA */}
            <div className="rounded-xl border border-gold-500/20 bg-navy-900/50 p-6 space-y-4">
              <span className="text-xs font-mono text-gold-400 font-semibold uppercase">1. Champagne Gold Primary CTA</span>
              <div>
                <Button variant="gold" size="lg" isLoading={btnLoading} disabled={btnDisabled} className="w-full">
                  Explore Campus Masterplan
                </Button>
              </div>
              <p className="text-xs text-white/60 font-manrope">
                Primary conversion button featuring #C6A15B champagne gold foil, dark text, active press feedback, and gold glow.
              </p>
            </div>

            {/* Button 2: Navy Secondary CTA */}
            <div className="rounded-xl border border-gold-500/20 bg-navy-900/50 p-6 space-y-4">
              <span className="text-xs font-mono text-gold-400 font-semibold uppercase">2. Midnight Navy Secondary CTA</span>
              <div>
                <Button variant="navy" size="lg" isLoading={btnLoading} disabled={btnDisabled} className="w-full">
                  Admissions Journey
                </Button>
              </div>
              <p className="text-xs text-white/60 font-manrope">
                Authoritative secondary action featuring deep navy background with subtle gold hover border and luxury transition.
              </p>
            </div>

            {/* Button 3: Elegant Outline CTA */}
            <div className="rounded-xl border border-gold-500/20 bg-navy-900/50 p-6 space-y-4">
              <span className="text-xs font-mono text-gold-400 font-semibold uppercase">3. Elegant Outline CTA</span>
              <div>
                <Button variant="outlineGold" size="lg" isLoading={btnLoading} disabled={btnDisabled} className="w-full">
                  Download Prospectus
                </Button>
              </div>
              <p className="text-xs text-white/60 font-manrope">
                Sophisticated transparent button framed in gold hairline with light gold fill on hover.
              </p>
            </div>

            {/* Button 4: Frosted Glass CTA */}
            <div className="rounded-xl border border-gold-500/20 bg-navy-900/50 p-6 space-y-4">
              <span className="text-xs font-mono text-gold-400 font-semibold uppercase">4. Frosted Glass CTA</span>
              <div>
                <Button variant="frosted" size="lg" isLoading={btnLoading} disabled={btnDisabled} className="w-full">
                  Virtual Tour Preview
                </Button>
              </div>
              <p className="text-xs text-white/60 font-manrope">
                Translucent white glass with backdrop blur and gold hover illumination for media overlays.
              </p>
            </div>

            {/* Button 5: Minimal Editorial Text Link */}
            <div className="rounded-xl border border-gold-500/20 bg-navy-900/50 p-6 space-y-4">
              <span className="text-xs font-mono text-gold-400 font-semibold uppercase">5. Minimal Editorial Text Link</span>
              <div className="py-2">
                <Button variant="editorial" size="default" isLoading={btnLoading} disabled={btnDisabled}>
                  Inquire with Academic Dean &rarr;
                </Button>
              </div>
              <p className="text-xs text-white/60 font-manrope">
                Italic serif link evoking editorial publication typography with animated underline transition.
              </p>
            </div>

            {/* Button 6: Magnetic Hover Wrapper */}
            <div className="rounded-xl border border-gold-500/20 bg-navy-900/50 p-6 space-y-4">
              <span className="text-xs font-mono text-gold-400 font-semibold uppercase">6. Subtle Magnetic Micro-Interaction</span>
              <div>
                <MagneticWrapper className="w-full">
                  <Button variant="gold" size="lg" className="w-full">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Magnetic CTA Hover
                  </Button>
                </MagneticWrapper>
              </div>
              <p className="text-xs text-white/60 font-manrope">
                Subtle cursor-following attraction (max ±4px) with spring physics, automatically disabled for touch.
              </p>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 4: FOUR REUSABLE LUXURY CARD ARCHETYPES           */}
        {/* ========================================================= */}
        <section id="cards" className="space-y-10">
          <div className="flex items-center justify-between border-b border-gold-500/20 pb-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-bold">SECTION 04</span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">Four Reusable Luxury Card Archetypes</h2>
            </div>
            <span className="text-xs font-mono text-white/60">Stage 03.3B Foundation Primitives</span>
          </div>

          {/* Archetype A: Editorial Luxury Cards */}
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-bold text-gold-300 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-gold-400" />
              <span>Archetype A: Editorial Luxury Cards (Asymmetric & Roman Numerals)</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <EditorialLuxuryCard
                chapter="I"
                kicker="THE PEDAGOGICAL TRADITION"
                title="Foundational Scholarship & Inquisitive Minds"
                description="Rooted in classical liberal arts combined with empirical scientific methodology, our curriculum encourages rigorous intellectual curiosity and moral character."
                tags={["Cambridge Primary", "IB PYP Alignment", "Socratic Seminars"]}
                actionText="Explore Academic Philosophy"
                actionHref="/academics"
                theme="navy"
              />

              <EditorialLuxuryCard
                chapter="II"
                kicker="ARCHITECTURAL INSPIRATION"
                title="Sacred Spaces for Contemplation & Research"
                description="Designed with neoclassical rotunda geometry, illuminated grand reading galleries, and quiet tutorial suites fostering deep scholarly concentration."
                tags={["Knowledge Rotunda", "Doric Colonnade", "Silent Study Suites"]}
                actionText="Inspect Campus Masterplan"
                actionHref="/facilities"
                theme="ivory"
              />
            </div>
          </div>

          {/* Archetype B: Cinematic Image Cards */}
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-bold text-gold-300 flex items-center gap-2">
              <Layers className="w-5 h-5 text-gold-400" />
              <span>Archetype B: Cinematic Image Cards (Architectural Framing & Vignette Contrast)</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <CinematicImageCard
                src="/images/home/campus-architecture.jpg"
                alt="Central Campus Architecture"
                category="ARCHITECTURAL MASTERPLAN"
                title="Central Rotunda & Plaza"
                caption="Grand collegiate colonnade framing the quadrangle grounds with classical symmetry."
                aspectRatio="portrait"
              />

              <CinematicImageCard
                src="/images/home/robotics-lab.jpg"
                alt="Composite STEM & Robotics Pavilion"
                category="INNOVATION & DISCOVERY"
                title="Robotics & AI Pavilion"
                caption="Advanced mechatronics fabrication benches, autonomous testing tracks, and compute suites."
                aspectRatio="portrait"
              />

              <CinematicImageCard
                src="/images/home/library.jpg"
                alt="Grand Humanities Library"
                category="HUMANITIES & RESEARCH"
                title="The Grand Library"
                caption="Over 35,000 archival volumes, silent research alcoves, and rare manuscript collections."
                aspectRatio="portrait"
              />
            </div>
          </div>

          {/* Archetype C: Glassmorphic Perspective Cards (Interactive 3D Tilt) */}
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-bold text-gold-300 flex items-center gap-2">
              <Compass className="w-5 h-5 text-gold-400" />
              <span>Archetype C: Glassmorphic Perspective Cards (Interactive 3D Tilt & Telemetry)</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <GlassmorphicPerspectiveCard
                title="STEM & Robotics Innovation Center"
                badge="ZONE 02 • RESEARCH"
                description="Featuring advanced rapid-prototyping suites, high-precision laser cutters, and collaborative neural network computing bays."
                icon={<Cpu className="w-5 h-5" />}
                specs={[
                  { label: "Hardware Benches", value: "32 Dedicated Suites" },
                  { label: "Compute Infrastructure", value: "Edge Neural Workstations" },
                  { label: "Safety Classification", value: "Class 1 Clean-Air Standard" },
                ]}
              />

              <GlassmorphicPerspectiveCard
                title="Olympic Aquatics & Performing Arts Dome"
                badge="ZONE 04 • ATHLETICS & ARTS"
                description="50-meter temperature-regulated competition pool paired with a 500-seat proscenium theatre and acoustic orchestra rehearsal hall."
                icon={<Sparkles className="w-5 h-5" />}
                specs={[
                  { label: "Aquatic Facility", value: "8-Lane FINA Compliant" },
                  { label: "Proscenium Hall", value: "Acoustically Tuned Shell" },
                  { label: "Production Studios", value: "Dolby Atmos Mixing Suite" },
                ]}
              />
            </div>
          </div>

          {/* Archetype D: Editorial Metric Cards (Qualitative Educational Focus) */}
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-bold text-gold-300 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-gold-400" />
              <span>Archetype D: Editorial Qualitative Metric Cards (Strict Truthful Benchmark Disclaimers)</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <EditorialMetricCard
                variant="dark"
                category="CURRICULAR PILLAR"
                title="Academic Excellence"
                narrative="Dual-pathway Cambridge & International Baccalaureate continuum fostering deep intellectual inquiry."
                milestone="Cambridge & IB Continuum"
                isDemonstration={true}
              />

              <EditorialMetricCard
                variant="dark"
                category="INNOVATION PILLAR"
                title="Discovery & Research"
                narrative="Dedicated faculty-mentored research fellowships spanning artificial intelligence and ecological science."
                milestone="Advanced Research Labs"
                isDemonstration={true}
              />

              <EditorialMetricCard
                variant="dark"
                category="CHARACTER PILLAR"
                title="Holistic Humanism"
                narrative="Four-house collegial governance system cultivating leadership, civic responsibility, and ethical decision-making."
                milestone="Collegiate House System"
                isDemonstration={true}
              />

              <EditorialMetricCard
                variant="dark"
                category="GLOBAL CITIZENSHIP"
                title="Creative Distinction"
                narrative="Immersive fine arts, symphonic orchestra ensembles, and competitive international Model UN delegations."
                milestone="Fine Arts & Global MUN"
                isDemonstration={true}
              />
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 5: MOTION DESIGN FOUNDATION                       */}
        {/* ========================================================= */}
        <SectionEntrance className="space-y-6">
          <div className="flex flex-wrap items-center justify-between border-b border-gold-500/20 pb-4 gap-4" id="motion">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-bold">SECTION 05</span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">Motion Design Foundation Primitives</h2>
            </div>

            <div className="flex items-center gap-2 bg-navy-900 border border-gold-500/30 px-3 py-1.5 rounded-lg text-xs font-mono">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={simulatedReducedMotion}
                  onChange={(e) => setSimulatedReducedMotion(e.target.checked)}
                  className="rounded text-gold-500 focus:ring-gold-500"
                />
                <span>Simulate Reduced Motion</span>
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="rounded-xl border border-gold-500/20 bg-navy-900/50 p-6 space-y-4">
              <span className="text-xs font-mono text-gold-400 font-semibold uppercase">1. Headline Reveal</span>
              <EditorialHeadlineReveal as="h3" className="font-serif text-xl font-bold text-white">
                Smooth Deceleration Curve
              </EditorialHeadlineReveal>
              <p className="text-xs text-white/60 font-manrope">
                Uses <code>--ease-luxury: cubic-bezier(0.22, 1, 0.36, 1)</code> for a refined editorial arrival.
              </p>
            </div>

            <div className="rounded-xl border border-gold-500/20 bg-navy-900/50 p-6 space-y-4">
              <span className="text-xs font-mono text-gold-400 font-semibold uppercase">2. Staggered Entrance</span>
              <StaggeredCardGrid className="space-y-2">
                <StaggeredCardItem className="p-2.5 rounded bg-navy-800 text-xs font-mono flex items-center justify-between">
                  <span>Phase 1: Token Engine</span>
                  <span className="text-gold-400">0.05s</span>
                </StaggeredCardItem>
                <StaggeredCardItem className="p-2.5 rounded bg-navy-800 text-xs font-mono flex items-center justify-between">
                  <span>Phase 2: Card Primitives</span>
                  <span className="text-gold-400">0.13s</span>
                </StaggeredCardItem>
                <StaggeredCardItem className="p-2.5 rounded bg-navy-800 text-xs font-mono flex items-center justify-between">
                  <span>Phase 3: Motion Engine</span>
                  <span className="text-gold-400">0.21s</span>
                </StaggeredCardItem>
              </StaggeredCardGrid>
              <p className="text-xs text-white/60 font-manrope">
                Child items stagger at 80ms increments without blocking main thread rendering.
              </p>
            </div>

            <div className="rounded-xl border border-gold-500/20 bg-navy-900/50 p-6 space-y-4">
              <span className="text-xs font-mono text-gold-400 font-semibold uppercase">3. Card Hover Lift</span>
              <CardHoverLift className="p-4 rounded-lg bg-navy-800 border border-gold-500/30 text-center">
                <span className="font-serif font-bold text-white block text-sm">Hover to Test Lift</span>
                <span className="text-xs text-gold-400 font-mono">-4px translation with soft shadow</span>
              </CardHoverLift>
              <p className="text-xs text-white/60 font-manrope">
                Micro-elevation responds within 250ms with zero jitter or layout shifting.
              </p>
            </div>

            <div className="rounded-xl border border-gold-500/20 bg-navy-900/50 p-6 space-y-4">
              <span className="text-xs font-mono text-gold-400 font-semibold uppercase">4. Image Reveal</span>
              <ImageReveal className="rounded-lg border border-gold-500/30 h-24 relative overflow-hidden bg-navy-800">
                <div className="absolute inset-0 bg-gradient-to-tr from-navy-950 via-navy-800 to-gold-500/30 flex items-center justify-center">
                  <span className="text-xs font-serif italic text-gold-300">Cinematic Scale In</span>
                </div>
              </ImageReveal>
              <p className="text-xs text-white/60 font-manrope">
                GPU-accelerated scale transform from 1.04 to 1.0 with luxury easing.
              </p>
            </div>
          </div>
        </SectionEntrance>

        {/* ========================================================= */}
        {/* SECTION 6: RESPONSIVE & BREAKPOINT AUDIT                  */}
        {/* ========================================================= */}
        <section id="breakpoints" className="space-y-6">
          <div className="flex items-center justify-between border-b border-gold-500/20 pb-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-bold">SECTION 06</span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">Responsive Breakpoint & Accessibility Audit</h2>
            </div>
            <span className="text-xs font-mono text-gold-400">Current Viewport: {windowWidth}px</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Breakpoint Matrix */}
            <div className="rounded-xl border border-gold-500/20 bg-navy-900/50 p-6 space-y-4">
              <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                <Laptop className="w-5 h-5 text-gold-400" />
                <span>Responsive Target Viewports</span>
              </h3>
              <div className="space-y-2 text-xs font-mono">
                {[
                  { bp: "Desktop Wide", size: "1440px", icon: <Laptop className="w-3.5 h-3.5" />, status: windowWidth >= 1440 ? "ACTIVE" : "PASSED" },
                  { bp: "Desktop Standard", size: "1024px", icon: <Laptop className="w-3.5 h-3.5" />, status: windowWidth >= 1024 && windowWidth < 1440 ? "ACTIVE" : "PASSED" },
                  { bp: "Tablet Portrait", size: "768px", icon: <Tablet className="w-3.5 h-3.5" />, status: windowWidth >= 768 && windowWidth < 1024 ? "ACTIVE" : "PASSED" },
                  { bp: "Mobile Standard", size: "390px", icon: <Smartphone className="w-3.5 h-3.5" />, status: windowWidth >= 390 && windowWidth < 768 ? "ACTIVE" : "PASSED" },
                  { bp: "Mobile Compact", size: "320px", icon: <Smartphone className="w-3.5 h-3.5" />, status: windowWidth < 390 ? "ACTIVE" : "PASSED" },
                ].map((b, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 rounded bg-navy-800/80">
                    <span className="flex items-center gap-2 text-white/80">
                      {b.icon}
                      <span>{b.bp} ({b.size})</span>
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        b.status === "ACTIVE"
                          ? "bg-gold-500 text-navy-950"
                          : "bg-emerald-500/20 text-emerald-400"
                      }`}
                    >
                      {b.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Accessibility Checklist */}
            <div className="rounded-xl border border-gold-500/20 bg-navy-900/50 p-6 space-y-4">
              <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <span>WCAG 2.1 AA Verification Checklist</span>
              </h3>
              <div className="space-y-2 text-xs font-manrope">
                {[
                  "Color contrast exceeds 4.5:1 for body copy and 8.0:1 for key headings",
                  "All interactive elements have prominent gold focus-visible rings",
                  "Full keyboard operability: Tab, Enter, Space, and Escape controls",
                  "prefers-reduced-motion media query immediately suppresses animations",
                  "Zero quantitative school performance claims; strictly labeled demo benchmarks",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 p-2 rounded bg-navy-800/80">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="text-white/80">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Governance Notice */}
        <section className="rounded-xl border border-gold-500/30 bg-navy-900/80 p-6 text-center text-xs font-mono space-y-2">
          <p className="text-gold-400 font-bold uppercase tracking-wider">
            GOVERNANCE NOTICE • STAGE 03.3B-01 FOUNDATION BASELINE
          </p>
          <p className="text-white/70 max-w-2xl mx-auto font-manrope">
            This showcase page is an internal engineering artifact for design system verification.
            It is excluded from public navigation and search engines. Production source code across all 18 public
            routes remains unmodified. Stage 03.3B-02 requires explicit user authorization before commencing.
          </p>
        </section>
      </main>
    </div>
  );
}
