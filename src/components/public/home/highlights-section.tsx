"use client";

import React from "react";
import { Award, Compass, Cpu, Globe2 } from "lucide-react";
import { ContentContainer } from "@/components/shared/content-container";
import { EditorialMetricCard } from "@/components/ui/luxury-cards";
import { SectionEntrance, StaggeredCardGrid } from "@/components/motion/motion-primitives";

export function HighlightsSection() {
  const cards = [
    {
      icon: <Award className="h-4 w-4 text-gold-400" />,
      category: "ACADEMIC DISTINCTION",
      title: "Scholastic Rigor",
      narrative:
        "Comprehensive curriculum standards enriched with progressive empirical inquiry, critical thinking, and structured faculty mentoring.",
      milestone: "Dual-Track Curriculum Continuum",
    },
    {
      icon: <Compass className="h-4 w-4 text-gold-400" />,
      category: "HOLISTIC HUMANISM",
      title: "Character & Growth",
      narrative:
        "Four-house collegial governance, athletic training, fine arts academies, symphonic ensembles, and competitive debate forums.",
      milestone: "Collegiate House System",
    },
    {
      icon: <Cpu className="h-4 w-4 text-gold-400" />,
      category: "CONTEMPORARY RESEARCH",
      title: "Advanced Laboratories",
      narrative:
        "Purpose-built robotics innovation suites, digital archival resources, edge neural computing workstations, and biotechnology benches.",
      milestone: "Specialized Research Pavilions",
    },
    {
      icon: <Globe2 className="h-4 w-4 text-gold-400" />,
      category: "GLOBAL CITIZENSHIP",
      title: "Worldwide Perspective",
      narrative:
        "Cultivating multilingual fluencies, universal ethics, and the cultural discernment needed for triumph in international universities.",
      milestone: "Global Exchange & Model UN",
    },
  ];

  return (
    <SectionEntrance className="py-20 sm:py-28 bg-navy-950 text-white border-b border-gold-500/20 relative">
      <ContentContainer>
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="flex items-center justify-center gap-2">
            <span className="font-playfair italic font-bold text-gold-400 text-sm tracking-wider">
              CHAPTER II //
            </span>
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-white/70">
              PILLARS OF DISTINCTION
            </span>
          </div>

          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
            Why EduNova Stands Apart
          </h2>

          <p className="text-base text-white/75 font-manrope leading-relaxed">
            A purposeful synthesis of rigorous academia, modern research infrastructure,
            and timeless moral discernment.
          </p>
        </div>

        {/* 4 Qualitative Metric Cards Grid */}
        <StaggeredCardGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card) => (
            <EditorialMetricCard
              key={card.title}
              variant="dark"
              category={card.category}
              title={card.title}
              narrative={card.narrative}
              milestone={card.milestone}
              icon={card.icon}
              isDemonstration={true}
              className="bg-[#10243A] border-[#C6A15B]/30 hover:border-[#C6A15B]/60"
            />
          ))}
        </StaggeredCardGrid>
      </ContentContainer>
    </SectionEntrance>
  );
}
