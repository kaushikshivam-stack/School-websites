import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Compass,
  Sparkles,
  ShieldCheck,
  Heart,
  Lightbulb,
  Globe2,
  Brain,
  Palette,
  Trophy,
  ArrowRight,
  Quote,
} from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { ContentContainer } from "@/components/shared/content-container";
import { SectionHeading } from "@/components/shared/section-heading";
import { AdmissionCTA } from "@/components/public/admission-cta";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Vision & Mission | EduNova International School",
  description:
    "Explore EduNova's vision for transformative education, foundational mission pillars, core values, and comprehensive student development goals.",
};

const missionPillars = [
  {
    number: "01",
    title: "Scholastic Distinction & Critical Mindset",
    description:
      "Cultivating intellectual discipline, independent inquiry, and analytical competence through a balanced, evidence-based academic curriculum.",
    accent: "border-gold-500/30",
  },
  {
    number: "02",
    title: "Ethical Character & Moral Compass",
    description:
      "Embedding integrity, empathy, and civic responsibility into every dimension of school life, preparing students to lead with conscience.",
  },
  {
    number: "03",
    title: "Innovative Inquiry & Experiential Learning",
    description:
      "Providing experiential environments in STEM, humanities, and the arts where learners formulate hypotheses, test solutions, and create tangible impact.",
    accent: "border-gold-500/30",
  },
  {
    number: "04",
    title: "Inclusive & Empowering Community",
    description:
      "Fostering an ecosystem of belonging where diverse backgrounds and perspectives enrich dialogue, mutual respect, and collaborative growth.",
  },
];

const coreValues = [
  {
    icon: ShieldCheck,
    name: "Integrity",
    sanskritName: "Satya",
    description:
      "Uncompromising dedication to honesty, ethical consistency, and personal accountability in both thought and action.",
  },
  {
    icon: Sparkles,
    name: "Excellence",
    sanskritName: "Utkarsh",
    description:
      "The relentless pursuit of the highest standard in scholastic work, artistic creation, athletic effort, and personal character.",
  },
  {
    icon: Compass,
    name: "Curiosity",
    sanskritName: "Jigyasa",
    description:
      "An insatiable desire to question, explore unknown realms, embrace novel perspectives, and pursue lifelong learning.",
  },
  {
    icon: Heart,
    name: "Empathy",
    sanskritName: "Karuna",
    description:
      "Deep compassion, active listening, and thoughtful consideration for the dignity and well-being of all living beings.",
  },
  {
    icon: Lightbulb,
    name: "Resilience",
    sanskritName: "Dhairya",
    description:
      "The fortitude to embrace constructive struggle, learn courageously from mistakes, and persevere with grace.",
  },
  {
    icon: Globe2,
    name: "Global Harmony",
    sanskritName: "Vasudhaiva",
    description:
      "Appreciation for cultural pluralism, environmental stewardship, and a shared responsibility toward our global society.",
  },
];

const developmentGoals = [
  {
    icon: Brain,
    category: "Cognitive Mastery",
    title: "Intellectual Rigor & Scientific Inquiry",
    points: [
      "Deep conceptual mastery across mathematics, sciences, and languages",
      "Systematic problem solving and data-driven analytical deduction",
      "Nuanced written and spoken rhetoric across multiple languages",
    ],
  },
  {
    icon: Heart,
    category: "Socio-Emotional Flourishing",
    title: "Emotional Intelligence & Ethical Mindfulness",
    points: [
      "Cultivation of self-awareness, emotional balance, and reflection",
      "Constructive conflict resolution and compassionate teamwork",
      "Social-emotional advisory and peer mentorship networks",
    ],
  },
  {
    icon: Palette,
    category: "Aesthetic Expression",
    title: "Creative Arts, Music & Design Bravery",
    points: [
      "Rigorous studio practice in fine arts, pottery, and digital design",
      "Vocal and instrumental ensemble performance and appreciation",
      "Creative writing, dramatic arts, and public performance platforms",
    ],
  },
  {
    icon: Trophy,
    category: "Physical Well-Being",
    title: "Athletic Discipline, Fitness & Team Spirit",
    points: [
      "Structured physical literacy across track, team sports, and swimming",
      "Lifelong principles of nutrition, rest, and mental rejuvenation",
      "Sportsmanship, graceful victory, and dignified resilience in defeat",
    ],
  },
];

export default function VisionMissionPage() {
  return (
    <div className="bg-white">
      {/* 1. Page Hero */}
      <PageHero
        badge="Our Guiding Compass"
        title="Vision, Mission & Core Values"
        description="The enduring ethical philosophy, foundational commitments, and educational horizons that guide every teacher, scholar, and initiative at EduNova."
        breadcrumbs={[
          { label: "About Us", href: "/about" },
          { label: "Vision & Mission" },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button asChild variant="gold" size="sm" className="font-bold text-xs uppercase tracking-wider">
            <Link href="#core-values">Explore Core Values</Link>
          </Button>
          <Button asChild variant="outline" size="sm" className="bg-navy-900/60 border-white/20 text-white hover:bg-navy-800 text-xs">
            <Link href="/about">About Our Heritage</Link>
          </Button>
        </div>
      </PageHero>

      {/* 2. Signature Institutional Vision Section */}
      <section className="py-16 sm:py-20 bg-white border-b border-border/60">
        <ContentContainer>
          <div className="max-w-4xl mx-auto">
            <div className="relative rounded-3xl bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950 p-8 sm:p-14 text-white shadow-xl border border-navy-800 overflow-hidden text-center">
              {/* Subtle Gold Background Accent */}
              <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-gold-500/10 blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-navy-700/30 blur-2xl pointer-events-none" />

              <div className="relative z-10 space-y-6">
                <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-gold-500/20 text-gold-400 border border-gold-500/30">
                  <Quote className="h-6 w-6" />
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-gold-400 font-manrope">
                    The EduNova Institutional Vision
                  </span>
                  <h2 className="font-playfair text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
                    &ldquo;To cultivate insightful, principled, and compassionate global leaders who combine intellectual distinction with the moral courage to shape a just and sustainable world.&rdquo;
                  </h2>
                </div>

                <p className="max-w-2xl mx-auto text-sm sm:text-base text-white/80 font-manrope font-normal leading-relaxed">
                  We envision a school where knowledge is an instrument of service, where intellectual bravery
                  coexists with humility, and where each student discovers the joy of purposeful contribution
                  to society.
                </p>
              </div>
            </div>
          </div>
        </ContentContainer>
      </section>

      {/* 3. Quad-Pillar Mission */}
      <section className="py-16 sm:py-20 bg-ivory border-b border-border/60">
        <ContentContainer>
          <SectionHeading
            tagline="Action & Commitment"
            title="Our Fourfold Mission"
            subtitle="How we translate our institutional vision into everyday classroom pedagogy, mentoring relationships, and student growth."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            {missionPillars.map((pillar) => (
              <div
                key={pillar.number}
                className="bg-white rounded-2xl p-8 border border-border/80 shadow-xs hover:border-gold-500/40 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-playfair text-3xl sm:text-4xl font-bold text-gold-600/60">
                      {pillar.number}
                    </span>
                    <div className="h-2 w-12 rounded-full bg-gold-500/20" />
                  </div>
                  <h3 className="font-playfair text-xl sm:text-2xl font-bold text-navy-900 leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-charcoal/70 font-manrope leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ContentContainer>
      </section>

      {/* 4. Six Core Values Grid */}
      <section id="core-values" className="py-16 sm:py-20 bg-white border-b border-border/60 scroll-mt-20">
        <ContentContainer>
          <SectionHeading
            tagline="Our Moral DNA"
            title="The Six Foundational Values"
            subtitle="Enduring ethical values woven through our honor code, advisory dialogues, leadership opportunities, and daily campus interactions."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-12">
            {coreValues.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.name}
                  className="bg-ivory rounded-2xl p-7 border border-border/70 hover:border-gold-500/40 hover:shadow-sm transition-all flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-400 border border-gold-500/20 shadow-xs">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="text-[11px] font-semibold text-gold-700 font-manrope uppercase tracking-wider bg-gold-500/10 px-2.5 py-1 rounded-md border border-gold-500/20">
                        {val.sanskritName}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-playfair text-xl font-bold text-navy-900">
                        {val.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-charcoal/70 font-manrope leading-relaxed mt-2">
                        {val.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </ContentContainer>
      </section>

      {/* 5. Comprehensive Student Development Goals */}
      <section className="py-16 sm:py-20 bg-ivory border-b border-border/60">
        <ContentContainer>
          <SectionHeading
            tagline="Developmental Horizons"
            title="Cultivating the Whole Individual"
            subtitle="Our educational architecture ensures balanced maturation across intellect, emotional character, creative expression, and physical vigor."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            {developmentGoals.map((goal) => {
              const Icon = goal.icon;
              return (
                <div
                  key={goal.title}
                  className="bg-white rounded-2xl p-7 sm:p-8 border border-border shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-900 border border-navy-100">
                        <Icon className="h-5 w-5 text-gold-600" />
                      </div>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-gold-600 font-manrope block">
                          {goal.category}
                        </span>
                        <h3 className="font-playfair text-lg sm:text-xl font-bold text-navy-900">
                          {goal.title}
                        </h3>
                      </div>
                    </div>

                    <ul className="space-y-2.5 pt-2">
                      {goal.points.map((pt, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-charcoal/80 font-manrope">
                          <span className="h-1.5 w-1.5 rounded-full bg-gold-500 mt-2 shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Cross-Link Bar to Leadership */}
          <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-white border border-border shadow-xs flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-gold-600 font-manrope">
                Educational Leadership
              </span>
              <h3 className="font-playfair text-xl sm:text-2xl font-bold text-navy-900">
                Read the Principal&apos;s Welcome & Reflections
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild variant="gold" size="sm" className="font-bold text-xs uppercase tracking-wider">
                <Link href="/principal-message">
                  <span>Principal&apos;s Message</span>
                  <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm" className="text-xs">
                <Link href="/about">About EduNova</Link>
              </Button>
            </div>
          </div>
        </ContentContainer>
      </section>

      {/* 6. Admission Call to Action */}
      <div className="py-6 sm:py-8 bg-white">
        <ContentContainer>
          <AdmissionCTA
            title="Partner With Us in Your Child's Future"
            subtitle="Discover how our vision, mission, and compassionate mentoring culture prepare young scholars to excel globally and live purposefully."
          />
        </ContentContainer>
      </div>
    </div>
  );
}
