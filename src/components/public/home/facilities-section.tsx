"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ContentContainer } from "@/components/shared/content-container";
import { Button } from "@/components/ui/button";
import { CinematicImageCard } from "@/components/ui/luxury-cards";
import { SectionEntrance, StaggeredCardGrid } from "@/components/motion/motion-primitives";

export function FacilitiesSection() {
  const facilities = [
    {
      title: "Robotics & AI Pavilion",
      category: "ZONE 01 • ADVANCED RESEARCH",
      caption: "Rapid prototyping workstations, CNC fabrication tools, and edge neural compute stations.",
      image: "/images/home/robotics-lab.jpg",
      aspectRatio: "video" as const,
    },
    {
      title: "The Grand Humanities Library",
      category: "ZONE 02 • SCHOLARLY ARCHIVE",
      caption: "Over 35,000 archival volumes, silent research carrels, and digital cataloging suites.",
      image: "/images/home/library.jpg",
      aspectRatio: "video" as const,
    },
    {
      title: "Olympic Aquatics & Arena",
      category: "ZONE 03 • COMPETITIVE ATHLETICS",
      caption: "8-lane 50m temperature-regulated pool, multi-court timber sports gymnasium, and conditioning suite.",
      image: "/images/home/sports-arena.jpg",
      aspectRatio: "video" as const,
    },
    {
      title: "Performing Arts Proscenium",
      category: "ZONE 04 • CULTURAL EXPRESSION",
      caption: "500-seat acoustically tuned theatre, blackbox rehearsal space, and orchestral audio control rooms.",
      image: "/images/home/performing-arts.jpg",
      aspectRatio: "video" as const,
    },
    {
      title: "Collaborative Smart Classrooms",
      category: "ZONE 05 • DIGITAL PEDAGOGY",
      caption: "Acoustically insulated tutorial suites equipped with interactive display panels and breakout zones.",
      image: "/images/home/smart-classroom.jpg",
      aspectRatio: "video" as const,
    },
    {
      title: "Multidisciplinary Science Labs",
      category: "ZONE 06 • EMPIRICAL DISCOVERY",
      caption: "Dedicated Physics, Chemistry, and Biotechnology experimentation benches with fume-hood safety lockouts.",
      image: "/images/home/science-lab.jpg",
      aspectRatio: "video" as const,
    },
  ];

  return (
    <SectionEntrance className="py-20 sm:py-28 bg-navy-950 text-white border-b border-gold-500/20 relative">
      <ContentContainer>
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="font-playfair italic font-bold text-gold-400 text-sm tracking-wider">
                CHAPTER V //
              </span>
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-white/70">
                LIVING ARCHITECTURE & FACILITIES
              </span>
            </div>

            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              World-Class Learning Infrastructure
            </h2>

            <p className="text-base text-white/75 font-manrope leading-relaxed">
              Every facility at EduNova is purposefully engineered to stimulate curiosity, ensure student safety,
              and cultivate physical and aesthetic excellence.
            </p>
          </div>

          <Button asChild variant="gold" size="lg" className="shadow-luxury shrink-0">
            <Link href="/facilities" className="flex items-center gap-2">
              <span>View All Campus Facilities</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* 6 Cinematic Image Cards Grid */}
        <StaggeredCardGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {facilities.map((fac) => (
            <CinematicImageCard
              key={fac.title}
              src={fac.image}
              alt={fac.title}
              category={fac.category}
              title={fac.title}
              caption={fac.caption}
              aspectRatio={fac.aspectRatio}
              goldBorder={true}
              href="/facilities"
              className="shadow-luxury"
            />
          ))}
        </StaggeredCardGrid>
      </ContentContainer>
    </SectionEntrance>
  );
}
