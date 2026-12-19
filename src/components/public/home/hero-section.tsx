"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Compass, Sparkles, ChevronDown } from "lucide-react";
import { ContentContainer } from "@/components/shared/content-container";
import { Button } from "@/components/ui/button";
import {
  EditorialHeadlineReveal,
  MagneticWrapper,
} from "@/components/motion/motion-primitives";

export function HeroSection() {
  const valueProps = [
    {
      roman: "I",
      title: "Dedicated Mentorship",
      subtitle: "Individualized Student Focus",
    },
    {
      roman: "II",
      title: "Scholastic Rigor",
      subtitle: "Global University Pathways",
    },
    {
      roman: "III",
      title: "Expansive Campus",
      subtitle: "Purpose-Built Green Spaces",
    },
    {
      roman: "IV",
      title: "Holistic Growth",
      subtitle: "Arts, Athletics & Discovery",
    },
  ];

  return (
    <section className="relative min-h-[90vh] sm:min-h-[94vh] flex items-center justify-center overflow-hidden bg-navy-950 text-white">
      {/* Background Campus Visual with Next.js Optimization */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/home/hero-campus.jpg"
          alt="EduNova International School Collegiate Campus Architecture"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-100"
        />
        {/* Layered Multi-Angle Navy Vignette Gradients for WCAG AAA Contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/80 to-navy-950/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/70" />
        <div className="absolute inset-0 bg-navy-950/30" />
      </div>

      {/* Decorative Gold Accent Hairlines & Subtle Glows */}
      <div className="absolute top-1/4 right-1/4 w-80 sm:w-96 h-80 sm:h-96 rounded-full bg-gold-500/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-12 left-8 w-60 sm:w-80 h-60 sm:h-80 rounded-full bg-navy-800/40 blur-2xl pointer-events-none" />

      {/* Architectural Corner Brackets */}
      <div className="hidden lg:block absolute top-10 left-10 w-8 h-8 border-t-2 border-l-2 border-gold-400/40 pointer-events-none" />
      <div className="hidden lg:block absolute top-10 right-10 w-8 h-8 border-t-2 border-r-2 border-gold-400/40 pointer-events-none" />

      {/* Hero Content */}
      <ContentContainer className="relative z-10 py-16 sm:py-24 flex flex-col items-center text-center max-w-5xl mx-auto space-y-6 sm:space-y-8">
        {/* Eyebrow Demonstration Badge */}
        <div className="inline-flex items-center gap-2 rounded-full bg-navy-900/90 backdrop-blur-md px-3.5 sm:px-4 py-1.5 text-[11px] sm:text-xs font-mono uppercase tracking-widest text-gold-400 border border-gold-500/40 shadow-sm max-w-full">
          <Sparkles className="h-3.5 w-3.5 text-gold-400 shrink-0" />
          <span className="truncate">FOUNDED ON TRADITION • ACCREDITED FOR THE FUTURE</span>
        </div>

        {/* Master Editorial Display Heading with Motion Reveal */}
        <EditorialHeadlineReveal as="h1" className="font-playfair text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.12]">
          Where Exceptional Minds Shape <br className="hidden sm:inline" />
          <span className="text-gold-400 italic font-normal drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
            the Architecture of Tomorrow.
          </span>
        </EditorialHeadlineReveal>

        {/* Supporting Narrative Description */}
        <p className="max-w-2xl text-sm sm:text-base md:text-lg text-white/85 font-manrope font-normal leading-relaxed px-2">
          An internationally inspired educational sanctuary committed to intellectual curiosity,
          moral leadership, and holistic scholarly development from Nursery to Grade XII.
        </p>

        {/* Call to Action Button Group */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 pt-2 w-full sm:w-auto px-4 sm:px-0">
          <MagneticWrapper className="w-full sm:w-auto">
            <Button
              asChild
              variant="gold"
              size="lg"
              className="w-full sm:w-auto min-h-[48px] text-xs sm:text-sm font-bold shadow-luxury uppercase tracking-wider px-7"
            >
              <Link href="#campus-masterplan" className="flex items-center justify-center gap-2">
                <span>Explore Campus Masterplan</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </MagneticWrapper>

          <Button
            asChild
            variant="frosted"
            size="lg"
            className="w-full sm:w-auto min-h-[48px] text-xs sm:text-sm font-semibold border-white/25 px-6 backdrop-blur-md"
          >
            <Link href="/admissions" className="flex items-center justify-center gap-2">
              <Compass className="h-4 w-4 text-gold-400" />
              <span>Admissions Journey</span>
            </Link>
          </Button>
        </div>

        {/* Live Architectural Status Dock */}
        <div className="pt-8 sm:pt-12 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 w-full max-w-4xl border-t border-gold-500/20">
          {valueProps.map((vp) => (
            <div key={vp.title} className="flex flex-col items-center px-2 py-1 rounded-lg bg-navy-900/40 backdrop-blur-xs border border-white/5">
              <span className="font-playfair italic font-bold text-xs text-gold-500 tracking-wider">
                {vp.roman}.
              </span>
              <span className="font-playfair text-sm sm:text-base font-bold text-white leading-tight mt-0.5">
                {vp.title}
              </span>
              <span className="text-[10px] sm:text-xs text-white/70 font-manrope tracking-wide mt-1 text-center">
                {vp.subtitle}
              </span>
            </div>
          ))}
        </div>

        {/* Subtle Scroll Down Indicator */}
        <div className="pt-2 flex flex-col items-center gap-1 text-white/50 hover:text-gold-400 transition-colors pointer-events-none">
          <span className="text-[10px] font-mono tracking-widest uppercase">Scroll to Discover</span>
          <ChevronDown className="h-4 w-4 animate-bounce text-gold-400" />
        </div>
      </ContentContainer>
    </section>
  );
}
