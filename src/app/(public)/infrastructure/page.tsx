import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  ShieldCheck,
  HeartPulse,
  Leaf,
  Accessibility,
  Bus,
  ArrowRight,
  CheckCircle2,
  Info,
} from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { ContentContainer } from "@/components/shared/content-container";
import { SectionHeading } from "@/components/shared/section-heading";
import { AdmissionCTA } from "@/components/public/admission-cta";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Campus Infrastructure & Architecture | EduNova International School",
  description:
    "Discover the architectural masterplan, sustainable design, comprehensive safety systems, and health amenities at EduNova International School.",
};

const infrastructurePillars = [
  {
    icon: Building2,
    title: "Dedicated Academic Wings",
    tagline: "Purpose-Built for Developmental Stages",
    description:
      "A zoned campus masterplan separating Early Years, Primary, Middle, and Senior Secondary blocks to maintain age-appropriate learning atmospheres while sharing central innovation and athletic facilities.",
    details: [
      "Naturally illuminated learning studios with cross-ventilation",
      "Wide, uncluttered corridors designed to prevent congestion",
      "Acoustically isolated music and performance auditoriums",
      "Central open-air courtyards connecting academic blocks",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Campus Safety & Security Framework Concept",
    tagline: "Proposed Protective Ecosystem",
    description:
      "A proposed multi-layered safety framework combining physical perimeter security checkpoints, administrative access controls, common-area visual monitoring, and planned emergency response protocols.",
    details: [
      "Controlled gate access points with visitor registration protocols",
      "Proposed visual monitoring across central corridors and outdoor grounds",
      "Fire safety infrastructure design including smoke alarms and hydrant systems",
      "Planned emergency preparedness and periodic evacuation drills",
    ],
  },
  {
    icon: HeartPulse,
    title: "Health, Wellness & Nutrition Amenities",
    tagline: "First-Aid Support & Wholesome Dining Concept",
    description:
      "A proposed on-campus student health station staffed for immediate first-aid support, complemented by a clean dining pavilion concept offering balanced meal options.",
    details: [
      "Dedicated first-aid inspection room with resting beds for unwell students",
      "Established emergency liaison guidelines with local healthcare providers",
      "Spacious dining pavilion concept featuring nutritious, wholesome meal planning",
      "Multi-stage filtered drinking water dispensing stations in every wing",
    ],
  },
  {
    icon: Leaf,
    title: "Sustainable Architecture Concepts",
    tagline: "Eco-Conscious Environmental Design",
    description:
      "An architectural vision integrating daylight harvesting, passive natural ventilation, rainwater conservation concepts, and indigenous green landscaping.",
    details: [
      "Biophilic architectural concepts optimizing natural ambient daylight",
      "Planned solar photovoltaic supplementation to lower institutional footprint",
      "Rainwater collection and groundwater recharge design concepts",
      "Campus-wide waste segregation and sustainable material usage guidelines",
    ],
  },
  {
    icon: Accessibility,
    title: "Universal Inclusion & Accessibility",
    tagline: "A Welcoming Environment for All Learners",
    description:
      "Barrier-free campus navigation engineered so that every student, educator, and visitor with mobility requirements experiences uninhibited access across all floors and studios.",
    details: [
      "Step-free ramped entrances to all academic and common buildings",
      "Passenger elevators serving all multi-level academic wings",
      "Specially fitted accessible washroom suites on every floor",
      "Dedicated quiet sensory decompression spaces for student calm",
    ],
  },
  {
    icon: Bus,
    title: "Student Transit Safety Framework",
    tagline: "Monitored Transportation Concept",
    description:
      "A proposed transit safety model designed around modern school buses, regulated driving policies, accompanying attendants, and route visibility oversight.",
    details: [
      "Transit route oversight concept utilizing digital tracking for parents and staff",
      "Speed management policies to encourage cautious vehicular operation",
      "Trained transit attendants accompanying every designated bus route",
      "Essential first-aid kits and safety equipment on board every vehicle",
    ],
  },
];

export default function InfrastructurePage() {
  return (
    <div className="bg-white">
      {/* 1. Page Hero */}
      <PageHero
        badge="Campus Masterplan"
        title="Architecture, Safety & Environment"
        description="A contemporary educational campus where biophilic architecture, eco-conscious planning, and rigorous student safety converge into an inspiring learning sanctuary."
        breadcrumbs={[
          { label: "About Us", href: "/about" },
          { label: "Infrastructure" },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button asChild variant="gold" size="sm" className="font-bold text-xs uppercase tracking-wider">
            <Link href="#infrastructure-pillars">Explore Campus Pillars</Link>
          </Button>
          <Button asChild variant="outline" size="sm" className="bg-navy-900/60 border-white/20 text-white hover:bg-navy-800 text-xs">
            <Link href="/facilities">Specialized Facilities</Link>
          </Button>
        </div>
      </PageHero>

      {/* 2. Campus Architecture Overview */}
      <section className="py-16 sm:py-20 bg-white border-b border-border/60">
        <ContentContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Visual (5 cols) */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-navy-100 aspect-[4/3] sm:aspect-[16/11]">
                <Image
                  src="/images/home/campus-architecture.jpg"
                  alt="EduNova International School Campus Architecture"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white p-3 rounded-xl bg-navy-950/75 backdrop-blur-md border border-white/10">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gold-400 block font-manrope">
                    Illustrative Architecture
                  </span>
                  <span className="text-xs font-semibold font-playfair block mt-0.5">
                    Sustainable Academic Wings & Open-Air Plaza
                  </span>
                </div>
              </div>
              <div className="absolute -bottom-3 -right-3 w-36 h-36 border-2 border-gold-500/25 rounded-2xl -z-10 hidden sm:block" />
            </div>

            {/* Narrative (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-gold-600 font-manrope">
                  Biophilic Campus Design
                </span>
                <h2 className="font-playfair text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-navy-900 leading-tight">
                  Spaces Designed to Foster Tranquility, Focus & Discovery
                </h2>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-charcoal/80 font-manrope leading-relaxed">
                <p>
                  The physical masterplan of EduNova International School is conceived to bridge the
                  built environment with the natural world. Low-rise academic pavilions, wide colonnades,
                  and landscaped botanical courtyards create an open, peaceful atmosphere conducive to deep study
                  and reflective contemplation.
                </p>
                <p>
                  Rather than imposing monolithic corridors, our architecture maximizes natural cross-ventilation,
                  diffused northern daylight, and sustainable building materials. Every wing maintains direct visual
                  access to green gardens, instilling a sense of calm that substantially elevates student well-being
                  and sustained cognitive focus.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-navy-900 bg-ivory px-3.5 py-2 rounded-lg border border-border/70">
                  <CheckCircle2 className="h-4 w-4 text-gold-600" />
                  <span>Natural Daylight Optimization</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-navy-900 bg-ivory px-3.5 py-2 rounded-lg border border-border/70">
                  <CheckCircle2 className="h-4 w-4 text-gold-600" />
                  <span>Low-Density Human Scale Architecture</span>
                </div>
              </div>
            </div>
          </div>
        </ContentContainer>
      </section>

      {/* 3. Core Infrastructure Pillars */}
      <section id="infrastructure-pillars" className="py-16 sm:py-20 bg-ivory border-b border-border/60 scroll-mt-20">
        <ContentContainer>
          <SectionHeading
            tagline="Campus Ecosystem"
            title="Comprehensive Infrastructure Pillars"
            subtitle="Explore how our academic wings, security mechanisms, health provisions, and sustainability systems create a secure, empowering environment."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {infrastructurePillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-white rounded-3xl p-7 border border-border/80 shadow-xs hover:border-gold-500/40 hover:shadow-md transition-all flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-gold-400 border border-gold-500/20 shadow-xs">
                      <Icon className="h-6 w-6" />
                    </div>

                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-gold-700 font-manrope block">
                        {pillar.tagline}
                      </span>
                      <h3 className="font-playfair text-xl font-bold text-navy-900 mt-0.5">
                        {pillar.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-charcoal/70 font-manrope leading-relaxed mt-2">
                        {pillar.description}
                      </p>
                    </div>

                    <div className="space-y-2 pt-3 border-t border-border/60">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-navy-900 font-manrope block">
                        Key Features:
                      </span>
                      <ul className="space-y-1.5">
                        {pillar.details.map((detail, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-charcoal/80 font-manrope">
                            <span className="h-1.5 w-1.5 rounded-full bg-gold-500 mt-1.5 shrink-0" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Fictional Demo Infrastructure Disclaimer */}
          <div className="mt-12 bg-amber-50/80 border border-amber-200/80 rounded-2xl p-5 sm:p-6 text-amber-900 flex items-start gap-3">
            <Info className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="text-xs font-manrope space-y-1">
              <span className="font-bold block uppercase tracking-wider text-amber-800">
                Demonstration Infrastructure Notice
              </span>
              <p className="text-amber-900/90 leading-relaxed">
                The architectural blueprints, campus descriptions, safety protocols, and sustainability concepts featured above illustrate the conceptual vision of EduNova International School for visual review. Specific campus size metrics, third-party ratings, or government certifications are not asserted.
              </p>
            </div>
          </div>
        </ContentContainer>
      </section>

      {/* 4. Cross Navigation Bar */}
      <section className="py-12 bg-white border-b border-border/60">
        <ContentContainer>
          <div className="p-6 sm:p-8 rounded-2xl bg-navy-950 text-white border border-navy-800 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-gold-400 font-manrope">
                Discover Campus Life
              </span>
              <h3 className="font-playfair text-xl sm:text-2xl font-bold text-white">
                View Our Specialized Laboratories & Athletic Studios
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild variant="gold" size="sm" className="font-bold text-xs uppercase tracking-wider">
                <Link href="/facilities">
                  <span>Explore Facilities</span>
                  <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm" className="bg-transparent border-white/20 text-white hover:bg-white/10 text-xs">
                <Link href="/academics">Academic Programs</Link>
              </Button>
            </div>
          </div>
        </ContentContainer>
      </section>

      {/* 5. Admission CTA */}
      <div className="py-6 sm:py-8 bg-white">
        <ContentContainer>
          <AdmissionCTA
            title="Walk Through the EduNova Campus"
            subtitle="Experience our architecture, laboratories, and peaceful green surroundings in person. Schedule a personalized campus visit today."
          />
        </ContentContainer>
      </div>
    </div>
  );
}
