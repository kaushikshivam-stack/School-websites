"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ContentContainer } from "@/components/shared/content-container";
import { Button } from "@/components/ui/button";
import { CinematicImageCard } from "@/components/ui/luxury-cards";
import { SectionEntrance } from "@/components/motion/motion-primitives";
import { cn } from "@/lib/utils";

export function AcademicsSection() {
  const [activeStage, setActiveStage] = useState(0);

  const stages = [
    {
      roman: "I",
      title: "Early Years",
      grades: "Nursery, LKG & UKG",
      ageRange: "Ages 3 to 5",
      description:
        "Sensory discovery, early phonetics, playful socialization, and emotional nurturing in a dedicated early-childhood wing.",
      image: "/images/home/early-years.jpg",
      keyPillars: ["Montessori & Playful Discovery", "Foundational Phonics & Numeracy", "Motor Skills & Sensory Exploration"],
    },
    {
      roman: "II",
      title: "Primary School",
      grades: "Grades 1 to 5",
      ageRange: "Ages 6 to 10",
      description:
        "Foundational literacy, spatial numeracy, environmental explorations, and creative visual arts integration fostering joy in learning.",
      image: "/images/home/primary-school.jpg",
      keyPillars: ["Inquiry-Based Core Subjects", "Bilingual Literacy Development", "Science & Nature Exploration"],
    },
    {
      roman: "III",
      title: "Middle School",
      grades: "Grades 6 to 8",
      ageRange: "Ages 11 to 13",
      description:
        "Inquiry-based laboratory sciences, advanced mathematics, modern languages, and inter-school competitive sports leadership.",
      image: "/images/home/middle-school.jpg",
      keyPillars: ["Experimental Science Labs", "Algebraic & Geometric Modeling", "Debating & Model UN Society"],
    },
    {
      roman: "IV",
      title: "Secondary School",
      grades: "Grades 9 & 10",
      ageRange: "Ages 14 to 15",
      description:
        "Rigorous conceptual depth, board examination preparation, analytical aptitude, and student collegiate leadership roles.",
      image: "/images/home/secondary-school.jpg",
      keyPillars: ["Comprehensive Subject Specialization", "Research Projects & Term Papers", "Career Aptitude Counseling"],
    },
    {
      roman: "V",
      title: "Senior Secondary",
      grades: "Grades 11 & 12",
      ageRange: "Ages 16 to 18",
      description:
        "Dedicated Science, Commerce, and Humanities streams with structured international university entrance guidance.",
      image: "/images/home/senior-secondary.jpg",
      keyPillars: ["Science / Commerce / Humanities Tracks", "SAT / University Portfolio Guidance", "Capstone Independent Research"],
    },
  ];

  const current = stages[activeStage];

  return (
    <SectionEntrance className="py-20 sm:py-28 bg-ivory border-b border-gold-500/20 relative">
      <ContentContainer>
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="flex items-center justify-center gap-2">
            <span className="font-playfair italic font-bold text-gold-600 text-sm tracking-wider">
              CHAPTER IV //
            </span>
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-navy-900/70">
              ACADEMIC CONTINUUM
            </span>
          </div>

          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-navy-950 leading-tight">
            Curriculum Stages at EduNova
          </h2>

          <p className="text-base text-charcoal/80 font-manrope leading-relaxed">
            A continuous, carefully articulated progression from joyful early childhood to triumphant university placement.
          </p>
        </div>

        {/* Continuum Stage Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {stages.map((stg, idx) => {
            const isActive = idx === activeStage;
            return (
              <button
                key={stg.title}
                onClick={() => setActiveStage(idx)}
                className={cn(
                  "px-4 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 font-manrope cursor-pointer flex items-center gap-2",
                  isActive
                    ? "bg-navy-900 text-gold-400 shadow-luxury border border-gold-500/50"
                    : "bg-white/80 text-navy-900 border border-gold-500/20 hover:border-gold-500/40 hover:bg-white"
                )}
              >
                <span className="font-playfair italic font-bold text-gold-500">{stg.roman}.</span>
                <span>{stg.title}</span>
                <span className="text-[10px] opacity-60 font-mono hidden md:inline">({stg.grades})</span>
              </button>
            );
          })}
        </div>

        {/* Active Stage Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center bg-white rounded-3xl p-8 sm:p-12 border border-gold-500/30 shadow-luxury">
          {/* Left: Cinematic Image Card */}
          <div className="lg:col-span-6">
            <CinematicImageCard
              src={current.image}
              alt={current.title}
              category={`STAGE ${current.roman} • ${current.ageRange}`}
              title={current.title}
              caption={current.grades}
              aspectRatio="video"
              goldBorder={true}
              className="shadow-luxury"
            />
          </div>

          {/* Right: Stage Curriculum Details */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-3">
              <span className="font-playfair italic font-bold text-gold-600 text-lg">
                Stage {current.roman}
              </span>
              <span className="h-4 w-px bg-gold-500/30" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-navy-900/60">
                {current.grades} • {current.ageRange}
              </span>
            </div>

            <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-navy-950 leading-tight">
              {current.title} Academic Pathway
            </h3>

            <p className="text-sm sm:text-base text-charcoal/80 font-manrope leading-relaxed">
              {current.description}
            </p>

            <div className="space-y-2.5 pt-2 border-t border-gold-500/20">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-gold-600 block mb-2">
                Curricular Milestones
              </span>
              {current.keyPillars.map((pillar, i) => (
                <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm font-manrope text-navy-950 font-medium">
                  <CheckCircle2 className="h-4 w-4 text-gold-500 shrink-0" />
                  <span>{pillar}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <Button asChild variant="gold" size="default" className="w-full sm:w-auto">
                <Link href="/academics" className="flex items-center justify-center gap-2">
                  <span>Explore Stage Curriculum</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outlineGold" size="default" className="w-full sm:w-auto">
                <Link href="/admissions" className="flex items-center justify-center">
                  <span>Eligibility & Criteria</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </ContentContainer>
    </SectionEntrance>
  );
}
