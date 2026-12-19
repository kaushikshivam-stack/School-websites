"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Shield, HeartHandshake, Lightbulb } from "lucide-react";
import { ContentContainer } from "@/components/shared/content-container";
import { Button } from "@/components/ui/button";
import { SectionEntrance } from "@/components/motion/motion-primitives";

export function WelcomeSection() {
  const highlights = [
    {
      icon: Lightbulb,
      roman: "I",
      title: "Inquiry-Led Scholarship",
      description: "Cultivating critical inquiry and empirical research through structured Socratic seminars.",
    },
    {
      icon: Shield,
      roman: "II",
      title: "Moral Leadership & Character",
      description: "Instilling timeless values of ethical discernment, integrity, and responsible global citizenship.",
    },
    {
      icon: HeartHandshake,
      roman: "III",
      title: "Individual Mentorship",
      description: "Nurturing each scholar's intellectual velocity, personal talents, and university ambitions.",
    },
  ];

  return (
    <SectionEntrance className="py-20 sm:py-28 bg-ivory border-b border-gold-500/20 relative overflow-hidden">
      {/* Background Decorative Gold Watermark Accent */}
      <div className="hidden sm:block absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/3 w-[500px] lg:w-[600px] h-[500px] lg:h-[600px] rounded-full border border-gold-500/10 pointer-events-none" />

      <ContentContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Asymmetrical Photographic Composition (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-luxury border border-gold-500/40 aspect-[4/5] bg-navy-950">
              <Image
                src="/images/home/welcome-campus.jpg"
                alt="EduNova Scholars Collaborating in Reading Gallery"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent" />
              
              {/* Floating Architectural Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-xl bg-navy-950/90 backdrop-blur-md border border-gold-500/35 text-white">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-gold-400 block">
                  FOUNDATIONAL MANDATE
                </span>
                <p className="font-playfair text-base sm:text-lg font-bold text-white mt-1">
                  Nurturing Conscientious Global Citizens
                </p>
                <span className="text-[11px] text-white/70 font-manrope block mt-0.5">
                  Academic Session 2027–28 Demonstration
                </span>
              </div>
            </div>

            {/* Classical Double-Line Gold Corner Accents */}
            <div className="absolute -top-3 -left-3 w-16 h-16 border-t-2 border-l-2 border-gold-500/60 rounded-tl-xl pointer-events-none -z-10" />
            <div className="absolute -bottom-3 -right-3 w-24 h-24 bg-white/80 rounded-xl -z-10 border border-gold-500/20 shadow-sm" />
          </div>

          {/* Right Column: Editorial Narrative & Monograph (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <span className="font-playfair italic font-bold text-gold-600 text-sm tracking-wider">
                CHAPTER I //
              </span>
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-navy-900/70">
                INSTITUTIONAL HERITAGE & SCHOLARSHIP
              </span>
            </div>

            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-navy-950 leading-[1.18]">
              A Sanctuary Where Potential Becomes Purpose
            </h2>

            <p className="text-base sm:text-lg text-charcoal/85 font-manrope leading-relaxed">
              At EduNova International School, education is approached not as the passive accumulation of facts,
              but as the deliberate awakening of human potential. Within our sunlit neoclassical reading galleries
              and advanced experimental pavilions, scholars are challenged to think with analytical rigor and act with moral grace.
            </p>

            {/* Three Qualitative Hallmarks */}
            <div className="space-y-4 pt-2">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 p-4 rounded-xl bg-white/90 border border-gold-500/25 shadow-xs transition-all duration-200 hover:border-gold-500/50 hover:shadow-sm"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-gold-400 border border-gold-500/30 mt-0.5">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-gold-600">{item.roman}.</span>
                        <h4 className="font-playfair text-base sm:text-lg font-bold text-navy-950">
                          {item.title}
                        </h4>
                      </div>
                      <p className="text-xs sm:text-sm text-charcoal/75 font-manrope leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Action Link Button */}
            <div className="pt-3">
              <Button asChild variant="gold" size="lg" className="shadow-luxury">
                <Link href="/about" className="flex items-center gap-2">
                  <span>Explore Institutional Vision</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </ContentContainer>
    </SectionEntrance>
  );
}
