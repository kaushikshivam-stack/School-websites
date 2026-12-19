"use client";

import React from "react";
import { ContentContainer } from "@/components/shared/content-container";
import { EditorialLuxuryCard } from "@/components/ui/luxury-cards";
import { SectionEntrance, StaggeredCardGrid } from "@/components/motion/motion-primitives";

export function WhyChooseSection() {
  const reasons = [
    {
      chapter: "I",
      kicker: "CONCEPTUAL MASTERY",
      title: "Academic Foundation",
      description:
        "Rigorous conceptual clarity through structured pedagogy, scientific research modules, and systematic scholastic guidance.",
      tags: ["Advanced Sciences", "Mathematics", "Socratic Seminars"],
    },
    {
      chapter: "II",
      kicker: "CREATIVE ARTS & ATHLETICS",
      title: "Holistic Development",
      description:
        "Comprehensive exposure to fine arts, symphonic orchestra, theatrical drama, and competitive international athletic coaching.",
      tags: ["Fine Arts", "Symphonic Ensemble", "Olympic Swimming"],
    },
    {
      chapter: "III",
      kicker: "FACULTY MENTORSHIP",
      title: "Dedicated Educators",
      description:
        "Experienced educators and subject specialists committed to continuous professional scholarship and empathetic student engagement.",
      tags: ["Certified Mentors", "Low Faculty Ratio", "University Advisors"],
    },
    {
      chapter: "IV",
      kicker: "CONTEMPORARY INFRASTRUCTURE",
      title: "Modern Learning Spaces",
      description:
        "Ergonomically engineered smart classrooms with digital interactive panels, collaborative project breakout zones, and quiet reading alcoves.",
      tags: ["Acoustic Tuning", "Clean Air Circulation", "Smart Breakouts"],
    },
    {
      chapter: "V",
      kicker: "ETHICAL DISCERNMENT",
      title: "Values & Character",
      description:
        "Rooted in moral discernment, universal respect, intellectual honesty, and deep appreciation for diverse civilizational viewpoints.",
      tags: ["Ethics Curriculum", "Community Service", "Civic Action"],
    },
    {
      chapter: "VI",
      kicker: "EXPERIMENTAL FABRICATION",
      title: "Creative Exploration",
      description:
        "Dedicated robotics suites, AI development labs, architectural modeling bays, and student-run literary publications.",
      tags: ["Mechatronics Lab", "AI Compute Benches", "Model UN Society"],
    },
  ];

  return (
    <SectionEntrance className="py-20 sm:py-28 bg-navy-900 text-white border-b border-gold-500/20 relative">
      <ContentContainer>
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="flex items-center justify-center gap-2">
            <span className="font-playfair italic font-bold text-gold-400 text-sm tracking-wider">
              CHAPTER III //
            </span>
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-white/70">
              PEDAGOGICAL PHILOSOPHY
            </span>
          </div>

          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
            Why Families Choose EduNova
          </h2>

          <p className="text-base text-white/75 font-manrope leading-relaxed">
            Six foundational cornerstones that define our institutional commitment to your child&apos;s comprehensive growth.
          </p>
        </div>

        {/* 6 Reusable Editorial Luxury Cards Grid */}
        <StaggeredCardGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {reasons.map((item) => (
            <EditorialLuxuryCard
              key={item.title}
              chapter={item.chapter}
              kicker={item.kicker}
              title={item.title}
              description={item.description}
              tags={item.tags}
              theme="navy"
              className="bg-navy-950/80 border-gold-500/30 hover:border-gold-500/60"
            />
          ))}
        </StaggeredCardGrid>
      </ContentContainer>
    </SectionEntrance>
  );
}
