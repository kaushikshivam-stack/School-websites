"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Medal,
  Filter,
  CheckCircle2,
  Info,
  Compass,
  Lightbulb,
  Sparkles,
  BookOpen,
} from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { ContentContainer } from "@/components/shared/content-container";
import { AdmissionCTA } from "@/components/public/admission-cta";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface AchievementItem {
  id: string;
  title: string;
  category: "Academic Excellence" | "STEM & Innovation" | "Athletics & Sports" | "Arts & Culture";
  year: string;
  recipient: string;
  cohort: string;
  organizer: string;
  awardTier: "Gold Medal" | "First Place" | "National Distinction" | "Excellence Laureate" | "Silver Medal";
  image: string;
  summary: string;
  highlight: string;
}

const achievementsData: AchievementItem[] = [
  {
    id: "ach-1",
    title: "International Mathematical Olympiad (IMO) Regional Gold",
    category: "Academic Excellence",
    year: "2027",
    recipient: "Aarav S. & Ananya M.",
    cohort: "Senior Secondary (Grade 12)",
    organizer: "International Mathematics Association",
    awardTier: "Gold Medal",
    image: "/images/home/science-lab.jpg",
    summary:
      "Conceptual showcase of advanced analytical proofs in combinatorics and number theory presented in regional academic simulations.",
    highlight: "Illustrative Focus: Advanced quantitative modeling & proof verification",
  },
  {
    id: "ach-2",
    title: "Global Youth Sustainable Robotics Innovation Trophy",
    category: "STEM & Innovation",
    year: "2027",
    recipient: "Team 'NovaBots' (4 Members)",
    cohort: "Middle & Secondary (Grades 8–10)",
    organizer: "World Robotics & Automation Foundation",
    awardTier: "First Place",
    image: "/images/home/robotics-lab.jpg",
    summary:
      "Exemplary prototype demonstration of an autonomous solar-powered rover engineered for non-invasive soil telemetry and micro-sensor telemetry.",
    highlight: "Illustrative Focus: Sustainable sensor hardware & autonomous micro-navigation",
  },
  {
    id: "ach-3",
    title: "National Inter-School Aquatics Championship — 100m Freestyle",
    category: "Athletics & Sports",
    year: "2027",
    recipient: "Kabir D.",
    cohort: "Secondary (Grade 10)",
    organizer: "National Scholastic Aquatics Federation",
    awardTier: "Gold Medal",
    image: "/images/home/sports-arena.jpg",
    summary:
      "Representative athletic profile showcasing competitive stroke discipline, dedicated endurance coaching, and scholastic sportsmanship.",
    highlight: "Illustrative Focus: Technical stroke efficiency & athletic conditioning",
  },
  {
    id: "ach-4",
    title: "Pan-Asian Youth Symphonic Orchestra — Concertmaster Chair",
    category: "Arts & Culture",
    year: "2027",
    recipient: "Maya R.",
    cohort: "Senior Secondary (Grade 11)",
    organizer: "Asian Philharmonic Conservatory Consortium",
    awardTier: "Excellence Laureate",
    image: "/images/home/event-symphony.jpg",
    summary:
      "Demonstration artistic profile highlighting first-chair violin mastery, chamber orchestral interpretation, and solo ensemble leadership.",
    highlight: "Illustrative Focus: Classical orchestral repertoire & violin performance",
  },
  {
    id: "ach-5",
    title: "Inter-Continental Debate Conclave — Best Speaker Laureate",
    category: "Academic Excellence",
    year: "2026",
    recipient: "Zoya K.",
    cohort: "Grade 11",
    organizer: "Parliamentary Debate Association",
    awardTier: "National Distinction",
    image: "/images/home/event-conclave.jpg",
    summary:
      "Model parliamentary debate showcase illustrating persuasive rhetoric, cross-examination skill, and evidence synthesis on global privacy frameworks.",
    highlight: "Illustrative Focus: Multilateral policy analysis & parliamentary rhetoric",
  },
  {
    id: "ach-6",
    title: "Eco-Tech Innovation Challenge: Carbon Capture Bio-Cell",
    category: "STEM & Innovation",
    year: "2026",
    recipient: "Dev P. & Rhea C.",
    cohort: "Grade 12",
    organizer: "Clean Earth Foundation & Technology Guild",
    awardTier: "First Place",
    image: "/images/home/senior-secondary.jpg",
    summary:
      "Applied science showcase featuring an urban microalgae bio-cell concept designed to absorb ambient carbon dioxide in educational environments.",
    highlight: "Illustrative Focus: Bio-chemical carbon capture & environmental modeling",
  },
  {
    id: "ach-7",
    title: "State Scholastic Basketball Trophy — Championship Finals",
    category: "Athletics & Sports",
    year: "2026",
    recipient: "EduNova Senior Varsity Team",
    cohort: "Grades 10–12",
    organizer: "State High School Athletic Conference",
    awardTier: "First Place",
    image: "/images/home/event-sports.jpg",
    summary:
      "Representative varsity sports portfolio highlighting teamwork, defensive cohesion, and high-pressure tournament performance.",
    highlight: "Illustrative Focus: Tactical play execution, court leadership & endurance",
  },
  {
    id: "ach-8",
    title: "Contemporary Sculptural Arts Biennial — Jurors' Prize",
    category: "Arts & Culture",
    year: "2026",
    recipient: "Tara N.",
    cohort: "Grade 12",
    organizer: "National Fine Arts & Design Academy",
    awardTier: "Silver Medal",
    image: "/images/home/primary-school.jpg",
    summary:
      "Creative studio showcase featuring an evocative sculptural piece titled 'Roots of Resilience' addressing community regeneration through ceramics.",
    highlight: "Illustrative Focus: Ceramic sculptural technique & expressive visual narrative",
  },
];

const categoryPills = [
  "All Honors",
  "Academic Excellence",
  "STEM & Innovation",
  "Athletics & Sports",
  "Arts & Culture",
];

// Qualitative educational focus areas replacing previous quantitative claims
const educationalPillars = [
  {
    icon: BookOpen,
    tag: "Scholastic Rigor",
    title: "Academic Excellence",
    subtitle: "Inquiry & Critical Thinking",
    description: "Deep conceptual mastery across international curricula, preparing scholars for world-class analytical challenges.",
  },
  {
    icon: Lightbulb,
    tag: "Applied Technology",
    title: "Innovation & Discovery",
    subtitle: "STEM & Empirical Research",
    description: "Hands-on robotics prototyping, computational problem-solving, and experimental investigation in specialized laboratory environments.",
  },
  {
    icon: Compass,
    tag: "Global Citizenship",
    title: "Holistic Development",
    subtitle: "Leadership, Ethics & Service",
    description: "Nurturing principled leaders through diplomatic Model UN conclaves, community engagement, and empathetic collaboration.",
  },
  {
    icon: Sparkles,
    tag: "Well-Rounded Mastery",
    title: "Creative & Athletic Growth",
    subtitle: "Performing Arts & Sportsmanship",
    description: "Balancing artistic expression in symphonic music and theatrical arts with competitive athletic integrity and physical vitality.",
  },
];

export default function AchievementsPage() {
  const [activeCategory, setActiveCategory] = useState("All Honors");

  const filteredAchievements =
    activeCategory === "All Honors"
      ? achievementsData
      : achievementsData.filter((item) => item.category === activeCategory);

  return (
    <div className="bg-white">
      {/* 1. Page Hero */}
      <PageHero
        badge="Celebrating Student Excellence"
        title="Scholarly Honors, Trophies & Distinctions"
        description="EduNova scholars are nurtured to explore the outer frontiers of their potential — celebrating conceptual triumphs across academic olympiads, scientific inquiry, varsity sports, and creative arts."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Campus Life", href: "/achievements" },
          { label: "Achievements & Honors" },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button asChild variant="gold" size="sm" className="font-bold text-xs uppercase tracking-wider">
            <Link href="/admissions">Admissions Overview</Link>
          </Button>
          <Button asChild variant="outline" size="sm" className="bg-navy-900/60 border-white/20 text-white hover:bg-navy-800 text-xs">
            <Link href="/academics">Our Curriculum</Link>
          </Button>
        </div>
      </PageHero>

      {/* 2. Qualitative Educational Focus Areas (Replaced Quantitative Claims) */}
      <section className="py-12 bg-navy-950 border-b border-gold-500/20 text-white">
        <ContentContainer>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {educationalPillars.map((pillar, i) => {
              const IconComponent = pillar.icon;
              return (
                <div
                  key={i}
                  className="flex flex-col p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-gold-500/40 transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gold-400 font-manrope">
                      {pillar.tag}
                    </span>
                    <IconComponent className="h-4 w-4 text-gold-400/80" />
                  </div>
                  <h3 className="font-playfair text-lg sm:text-xl font-bold text-white leading-tight">
                    {pillar.title}
                  </h3>
                  <span className="font-manrope text-xs font-semibold text-gold-300/90 mt-1">
                    {pillar.subtitle}
                  </span>
                  <p className="font-manrope text-xs text-white/70 mt-2.5 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </ContentContainer>
      </section>

      {/* 3. Category Filter Navigation */}
      <section className="py-10 bg-ivory border-b border-border/60">
        <ContentContainer>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border/60">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-gold-600 font-manrope block">
                Honors Showcase
              </span>
              <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-navy-900 mt-0.5">
                Hall of Distinction
              </h2>
            </div>
            <div className="text-xs font-manrope text-charcoal/70">
              Showing <span className="font-bold text-navy-900">{filteredAchievements.length}</span> illustrative honors
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-6">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-900 pr-2 font-manrope">
              <Filter className="h-3.5 w-3.5 text-gold-600" />
              <span>Filter Discipline:</span>
            </div>
            {categoryPills.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "px-4 py-2 rounded-full text-xs font-bold font-manrope transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500",
                    isActive
                      ? "bg-navy-950 text-white shadow-xs ring-1 ring-gold-500/40"
                      : "bg-white text-charcoal/80 border border-border/80 hover:bg-gold-500/10 hover:border-gold-500/30"
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </ContentContainer>
      </section>

      {/* 4. Achievement Cards Grid */}
      <section className="py-16 sm:py-20 bg-white border-b border-border/60">
        <ContentContainer>
          {filteredAchievements.length === 0 ? (
            <EmptyState
              title="No Achievements in this Category"
              description={`There are currently no listed awards under "${activeCategory}".`}
              action={
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setActiveCategory("All Honors")}
                  className="font-bold text-xs"
                >
                  View All Honors
                </Button>
              }
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
              {filteredAchievements.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col sm:flex-row bg-white rounded-2xl border border-border/80 shadow-xs hover:shadow-xl hover:border-gold-500/40 transition-all duration-300 overflow-hidden group"
                >
                  {/* Left Column: Image & Badge */}
                  <div className="sm:w-2/5 relative min-h-[200px] sm:min-h-full bg-navy-950 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-navy-950/80 via-navy-950/30 to-transparent" />

                    <div className="absolute top-3.5 left-3.5 z-10 flex flex-col gap-1.5 items-start">
                      <span className="text-[10px] font-bold uppercase tracking-widest bg-gold-500 text-navy-950 px-2.5 py-1 rounded-full font-manrope shadow-xs">
                        {item.awardTier}
                      </span>
                      <span className="text-[9px] font-bold uppercase tracking-wider bg-navy-950/90 text-gold-300 border border-gold-500/40 px-2 py-0.5 rounded-full font-manrope backdrop-blur-xs">
                        Illustrative Example
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3.5 z-10">
                      <span className="text-xs font-bold text-white/90 font-mono">
                        {item.year} Demonstration Cycle
                      </span>
                    </div>
                  </div>

                  {/* Right Column: Narrative Details */}
                  <div className="sm:w-3/5 p-5 sm:p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-gold-600 font-manrope">
                          {item.category}
                        </span>
                        <span className="text-charcoal/40">•</span>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200/80 font-manrope">
                          Demo Profile
                        </span>
                      </div>

                      <h3 className="font-playfair text-lg sm:text-xl font-bold text-navy-900 group-hover:text-gold-600 transition-colors leading-snug">
                        {item.title}
                      </h3>

                      <div className="mt-3 space-y-1 text-xs text-charcoal/80 font-manrope">
                        <p className="flex items-center gap-1.5 font-semibold text-navy-900">
                          <Medal className="h-3.5 w-3.5 text-gold-600 shrink-0" />
                          <span>Representative Cohort: {item.recipient} ({item.cohort})</span>
                        </p>
                        <p className="text-[11px] text-charcoal/60">
                          Illustrative Body: {item.organizer}
                        </p>
                      </div>

                      <p className="text-xs text-charcoal/70 font-manrope mt-3 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>

                    {/* Highlight Metric Pill */}
                    <div className="mt-5 pt-3.5 border-t border-border/60">
                      <div className="flex items-start gap-2 bg-ivory p-2.5 rounded-xl border border-border/50 text-[11px] font-manrope text-navy-900">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="font-medium">{item.highlight}</span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Demonstrative Content Disclaimer */}
          <div className="mt-16 bg-amber-50/90 border border-amber-200/90 rounded-2xl p-5 sm:p-6 text-amber-900 flex items-start gap-3.5 shadow-xs max-w-4xl mx-auto">
            <Info className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="text-xs font-manrope space-y-1">
              <span className="font-bold block uppercase tracking-wider text-amber-900">
                Demonstrative Recognition Disclosure
              </span>
              <p className="text-amber-900/90 leading-relaxed">
                All student names, competition distinctions, award tiers, and organizational citations presented in this showcase serve exclusively as conceptual demonstration profiles for the EduNova prototype. In compliance with strict institutional integrity standards, these entries represent curriculum aspirations rather than certified historical achievements. Verified student awards will be officially authenticated and published upon full administrative deployment.
              </p>
            </div>
          </div>
        </ContentContainer>
      </section>

      {/* 5. Admission CTA */}
      <div className="py-8 bg-white">
        <ContentContainer>
          <AdmissionCTA
            title="Inspire Your Child's Journey of Excellence"
            subtitle="Discover an educational environment where natural curiosities transform into lifelong mastery, scholarship, and distinction."
          />
        </ContentContainer>
      </div>
    </div>
  );
}