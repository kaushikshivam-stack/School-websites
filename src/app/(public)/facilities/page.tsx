import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  FlaskConical,
  Cpu,
  BookOpen,
  Trophy,
  Music,
  Monitor,
  Info,
} from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { ContentContainer } from "@/components/shared/content-container";
import { SectionHeading } from "@/components/shared/section-heading";
import { AdmissionCTA } from "@/components/public/admission-cta";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Campus Facilities & Learning Studios | EduNova International School",
  description:
    "Explore EduNova's world-class facilities: advanced science laboratories, robotics and AI studios, multi-tier library, sports arenas, and creative arts pavilions.",
};

const facilitiesList = [
  {
    id: "science-labs",
    title: "Composite Science Laboratories",
    category: "STEM & Experimental Inquiry",
    image: "/images/home/science-lab.jpg",
    icon: FlaskConical,
    tagline: "Inspiring Spaces for Empirical Exploration",
    description:
      "Spacious demonstration laboratories for Physics, Chemistry, and Biology designed around modern educational science standards. Students conduct hands-on experiments utilizing digital sensors, optical microscopes, and analytical apparatus under faculty mentorship.",
    specs: [
      "Student collaborative workstations with utility access and safety features",
      "Chemical fume ventilation concepts and standard safety eyewash stations",
      "Digital data-logging interfaces and educational analytical balances",
      "Prepared biological specimens, microscopes, and botanical observation areas",
    ],
  },
  {
    id: "robotics-lab",
    title: "Robotics & AI Innovation Hub",
    category: "Technology & Computational Design",
    image: "/images/home/robotics-lab.jpg",
    icon: Cpu,
    tagline: "Rapid Prototyping & Future Technologies Concept",
    description:
      "An innovative makerspace concept where students design, program, and build automated mechanisms. Outfitted with educational microcontrollers, rapid fabrication tools, sensor test tracks, and computer design workstations.",
    specs: [
      "Educational microcontroller kits, sensor modules, and robotics development sets",
      "Rapid mechanical prototyping stations and 3D printing exploration bays",
      "Dedicated floor arena for robotics testing and student navigation projects",
      "Educational software interfaces for algorithmic modeling and coding",
    ],
  },
  {
    id: "library",
    title: "Knowledge Commons & Multi-Level Library",
    category: "Literary & Research Sanctuary",
    image: "/images/home/library.jpg",
    icon: BookOpen,
    tagline: "A Peaceful Haven for Deep Scholarly Reading",
    description:
      "A serene, multi-tiered library concept housing curated volumes, educational periodicals, international literature, and digital catalog terminals. Designed with individual quiet carrels and group seminar spaces.",
    specs: [
      "Curated physical fiction, non-fiction, encyclopedic, and scholarly collections",
      "Quiet individual study carrels with ergonomic seating and reading lighting",
      "Digital library catalog kiosks for swift resource discovery and research",
      "Collaborative research breakout tables for interdisciplinary group study",
    ],
  },
  {
    id: "sports-arena",
    title: "Multi-Sport Athletic Complex Concept",
    category: "Physical Literacy & Team Athletics",
    image: "/images/home/sports-arena.jpg",
    icon: Trophy,
    tagline: "Fostering Physical Vitality & Sportsmanship",
    description:
      "An expansive athletic pavilion concept featuring multi-sport indoor wooden courts, outdoor basketball and tennis facilities, athletic running circuits, and a swimming pool designed for school sports and fitness.",
    specs: [
      "Multi-purpose indoor sports hall with impact-absorbing wooden flooring",
      "All-weather outdoor basketball, volleyball, and tennis court layouts",
      "Temperature-regulated swimming pool with supervised coaching facilities",
      "Dedicated athletic running track and grass field for school games and fitness",
    ],
  },
  {
    id: "performing-arts",
    title: "Performing Arts Pavilion & Studio Theatre",
    category: "Creative & Expressive Arts",
    image: "/images/home/performing-arts.jpg",
    icon: Music,
    tagline: "Nurturing Dramatic, Vocal & Instrumental Gifts",
    description:
      "Acoustically tuned rehearsal suites, instrumental practice studios, and a versatile black box theatrical space. Students explore theatrical arts, orchestra ensembles, vocal training, and contemporary choreography.",
    specs: [
      "Acoustically isolated practice rooms for piano, strings, percussion, and vocals",
      "Flexible black box performance arena with professional theatrical lighting",
      "High-fidelity digital audio recording and mixing workstations",
      "Costume design studio and dedicated prop fabrication storage",
    ],
  },
  {
    id: "smart-classrooms",
    title: "Interactive Smart Classrooms",
    category: "Academic Architecture",
    image: "/images/home/smart-classroom.jpg",
    icon: Monitor,
    tagline: "Collaborative Environments for Focused Learning",
    description:
      "Naturally illuminated, climate-controlled learning suites featuring 4K interactive digital display panels, modular reconfigurable seating, and high-speed intranet connectivity that supports interactive multimedia pedagogy.",
    specs: [
      "Large-format 4K touch-interactive display panels with stylus input",
      "Modular ergonomic desking adaptable for seminar, group, or lecture formats",
      "Acoustically treated wall panelling minimizing echo and external distraction",
      "Large panoramic windows providing abundant daylight and natural airflow",
    ],
  },
];

const safetyProtocols = [
  {
    title: "Campus Security & Monitoring Concept",
    desc: "A proposed safety framework featuring monitored perimeter access, visual corridor checkpoints, and dedicated campus personnel.",
  },
  {
    title: "Student Health & First-Aid Center Concept",
    desc: "A dedicated health station concept equipped for routine first-aid care, student wellness check-ups, and emergency triage.",
  },
  {
    title: "Clean Air & Filtered Hydration Systems",
    desc: "Continuous multi-stage filtered drinking water points and natural airflow ventilation designed throughout all academic blocks.",
  },
  {
    title: "Universal Accessibility & Inclusive Design",
    desc: "Architectural guidelines incorporating ramp access, wide corridors, and elevator connectivity designed to support all campus visitors.",
  },
];

export default function FacilitiesPage() {
  return (
    <div className="bg-white">
      {/* 1. Page Hero */}
      <PageHero
        badge="World-Class Learning Studios"
        title="Spaces Engineered for Curiosity & Achievement"
        description="From experiential laboratories and robotics hubs to inspiring libraries and athletic complexes, every facility at EduNova is built to empower holistic excellence."
        breadcrumbs={[
          { label: "Campus Life", href: "/about" },
          { label: "Facilities" },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button asChild variant="gold" size="sm" className="font-bold text-xs uppercase tracking-wider">
            <Link href="#facilities-list">Browse All Facilities</Link>
          </Button>
          <Button asChild variant="outline" size="sm" className="bg-navy-900/60 border-white/20 text-white hover:bg-navy-800 text-xs">
            <Link href="/infrastructure">Campus Architecture</Link>
          </Button>
        </div>
      </PageHero>

      {/* 2. Overview Introduction */}
      <section className="py-16 sm:py-20 bg-white border-b border-border/60">
        <ContentContainer>
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-600 font-manrope">
              Our Architectural Vision
            </span>
            <h2 className="font-playfair text-2xl sm:text-4xl font-bold tracking-tight text-navy-900">
              Where Purposeful Design Ignites Scholarly Potential
            </h2>
            <p className="text-sm sm:text-base text-charcoal/70 font-manrope leading-relaxed">
              We believe the physical environment is an essential teacher. Every laboratory, studio, court,
              and library space at EduNova has been deliberately structured to stimulate concentration,
              encourage collaborative dialogue, and promote physical and emotional vitality.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {safetyProtocols.map((item) => (
              <div
                key={item.title}
                className="bg-ivory rounded-2xl p-6 border border-border/70 hover:border-gold-500/40 transition-colors space-y-3"
              >
                <div className="h-1.5 w-8 bg-gold-500 rounded-full" />
                <h3 className="font-playfair text-base sm:text-lg font-bold text-navy-900">
                  {item.title}
                </h3>
                <p className="text-xs text-charcoal/70 font-manrope leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </ContentContainer>
      </section>

      {/* 3. The Six Major Facilities Showcases */}
      <section id="facilities-list" className="py-16 sm:py-20 bg-ivory border-b border-border/60 scroll-mt-20">
        <ContentContainer>
          <SectionHeading
            tagline="Specialized Learning Studios"
            title="World-Class Academic & Co-Curricular Spaces"
            subtitle="Explore our comprehensive suite of experiential facilities engineered to support scientific inquiry, creative expression, and athletic distinction."
            align="center"
          />

          <div className="space-y-14 mt-12">
            {facilitiesList.map((fac, idx) => {
              const Icon = fac.icon;
              const isEven = idx % 2 === 1;
              return (
                <div
                  key={fac.id}
                  className="bg-white rounded-3xl border border-border/80 p-6 sm:p-10 shadow-xs overflow-hidden"
                >
                  <div
                    className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                      isEven ? "lg:flex-row-reverse" : ""
                    }`}
                  >
                    {/* Facility Image (5 cols) */}
                    <div
                      className={`lg:col-span-5 relative ${
                        isEven ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <div className="relative aspect-[16/11] rounded-2xl overflow-hidden bg-navy-950 shadow-md border border-border">
                        <Image
                          src={fac.image}
                          alt={`${fac.title} at EduNova`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 40vw"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
                        <span className="absolute top-3 left-3 bg-navy-900/90 text-gold-400 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border border-gold-500/30">
                          {fac.category}
                        </span>
                      </div>
                    </div>

                    {/* Facility Details (7 cols) */}
                    <div
                      className={`lg:col-span-7 space-y-4 ${
                        isEven ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-gold-600">
                          <Icon className="h-5 w-5" />
                          <span className="text-xs font-bold uppercase tracking-wider font-manrope">
                            {fac.category}
                          </span>
                        </div>
                        <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-navy-900">
                          {fac.title}
                        </h3>
                        <p className="text-xs sm:text-sm font-semibold text-charcoal/60 font-manrope">
                          {fac.tagline}
                        </p>
                      </div>

                      <p className="text-xs sm:text-sm text-charcoal/80 font-manrope leading-relaxed">
                        {fac.description}
                      </p>

                      <div className="space-y-2 pt-2 border-t border-border/60">
                        <span className="text-xs font-bold uppercase tracking-wider text-navy-900 font-manrope block">
                          Facility Highlights & Specifications:
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {fac.specs.map((spec, i) => (
                            <div key={i} className="flex items-start gap-2 text-xs text-charcoal/80 font-manrope">
                              <CheckCircle2 className="h-4 w-4 text-gold-600 shrink-0 mt-0.5" />
                              <span>{spec}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Fictional Demo Facilities Disclaimer */}
          <div className="mt-12 bg-amber-50/80 border border-amber-200/80 rounded-2xl p-5 sm:p-6 text-amber-900 flex items-start gap-3">
            <Info className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="text-xs font-manrope space-y-1">
              <span className="font-bold block uppercase tracking-wider text-amber-800">
                Demonstration Facilities Showcase Notice
              </span>
              <p className="text-amber-900/90 leading-relaxed">
                All facility photographs, equipment specifications, and descriptions showcased above represent the illustrative architectural vision of EduNova International School for demonstration review. No verified certifications or third-party endorsements are asserted.
              </p>
            </div>
          </div>
        </ContentContainer>
      </section>

      {/* 4. Admission CTA */}
      <div className="py-6 sm:py-8 bg-white">
        <ContentContainer>
          <AdmissionCTA
            title="Experience Our World-Class Spaces Firsthand"
            subtitle="Book a guided campus tour with our admissions coordinators to view our laboratories, studios, and athletic arenas in action."
          />
        </ContentContainer>
      </div>
    </div>
  );
}
