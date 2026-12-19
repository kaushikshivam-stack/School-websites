import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  GraduationCap,
  ShieldCheck,
  Globe,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Target,
  Users,
  Lightbulb,
  Leaf,
} from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { ContentContainer } from "@/components/shared/content-container";
import { SectionHeading } from "@/components/shared/section-heading";
import { AdmissionCTA } from "@/components/public/admission-cta";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Us | EduNova International School",
  description:
    "Discover EduNova International School — our history, educational philosophy, world-class learning environment, and commitment to cultivating compassionate global scholars.",
};

const institutionalPillars = [
  {
    icon: GraduationCap,
    title: "Scholastic Distinction",
    description:
      "A curriculum engineered to blend intellectual depth, critical inquiry, and analytical competence across the humanities, sciences, and mathematics.",
  },
  {
    icon: ShieldCheck,
    title: "Character & Ethical Foundation",
    description:
      "Instilling personal accountability, moral courage, and respect for diversity through structured advisory and community leadership programs.",
  },
  {
    icon: Globe,
    title: "Global Perspective",
    description:
      "Equipping learners with cross-cultural appreciation, multilingual fluency, and an international mindset grounded in human values.",
  },
  {
    icon: Sparkles,
    title: "Holistic Exploration",
    description:
      "Nurturing emotional intelligence, creative expression, sportsmanship, and personal passions beyond standard academic metrics.",
  },
];

const heritageMilestones = [
  {
    phase: "Phase I",
    title: "Campus Masterplan & Sustainable Conception",
    description:
      "The architectural foundation of EduNova was designed around sustainable green spaces, natural lighting, and specialized academic studios to foster collaborative learning.",
  },
  {
    phase: "Phase II",
    title: "Curriculum Integration & International Pedagogies",
    description:
      "Integration of progressive, inquiry-led instructional frameworks bridging CBSE foundational rigor with international pedagogical standards.",
  },
  {
    phase: "Phase III",
    title: "Innovation Hubs & Specialized Learning Studios",
    description:
      "Commissioning of advanced robotics laboratories, digital recording studios, and Olympic-specification athletic facilities.",
  },
  {
    phase: "Phase IV",
    title: "Community Outreach & Global Scholastic Conclaves",
    description:
      "Establishment of student-led social impact initiatives, regional Model United Nations chapters, and inter-school academic symposiums.",
  },
];

const learningEnvironments = [
  {
    title: "Smart Collaborative Classrooms",
    category: "Academic Architecture",
    description:
      "Acoustically treated, naturally lit spaces outfitted with interactive digital interfaces and modular seating that adapt seamlessly between lectures and group seminars.",
    image: "/images/home/smart-classroom.jpg",
  },
  {
    title: "Multi-Tier Curated Library",
    category: "Knowledge Commons",
    description:
      "A peaceful sanctuary housing over thousands of curated volumes, academic journals, quiet study carrels, and digital research archives.",
    image: "/images/home/library.jpg",
  },
  {
    title: "Sustainable Campus Design",
    category: "Eco-Conscious Infrastructure",
    description:
      "Biophilic architectural principles featuring rainwater harvesting, solar energy supplementation, and landscaped botanical courtyards.",
    image: "/images/home/campus-architecture.jpg",
  },
];

const schoolObjectives = [
  {
    icon: Target,
    title: "Cultivate Independent Inquiry",
    text: "Empower students to formulate questions, evaluate evidence critically, and construct well-reasoned solutions.",
  },
  {
    icon: Users,
    title: "Nurture Empathetic Collaboration",
    text: "Foster cooperative problem-solving and social responsibility through peer mentorship and community service.",
  },
  {
    icon: Lightbulb,
    title: "Inspire Creative Bravery",
    text: "Encourage risk-taking in arts, innovation, and design, recognizing that constructive failure is a crucial catalyst for growth.",
  },
  {
    icon: Leaf,
    title: "Champion Environmental Stewardship",
    text: "Instill a lifelong respect for nature through hands-on campus conservation projects and sustainability awareness.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* 1. Page Hero */}
      <PageHero
        badge="About EduNova"
        title="Nurturing Intellect. Inspiring Character."
        description="EduNova International School is an educational institution dedicated to academic distinction, compassionate leadership, and holistic human development."
        breadcrumbs={[{ label: "About Us" }]}
      >
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button asChild variant="gold" size="sm" className="font-bold text-xs uppercase tracking-wider">
            <Link href="/admissions">Admissions Overview</Link>
          </Button>
          <Button asChild variant="outline" size="sm" className="bg-navy-900/60 border-white/20 text-white hover:bg-navy-800 text-xs">
            <Link href="/principal-message">Principal&apos;s Message</Link>
          </Button>
        </div>
      </PageHero>

      {/* 2. Institutional Introduction & Overview */}
      <section className="py-16 sm:py-20 bg-white border-b border-border/60">
        <ContentContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Narrative (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-gold-600 font-manrope">
                  Our Institutional Foundation
                </span>
                <h2 className="font-playfair text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-navy-900 leading-tight">
                  Where Scholastic Excellence Harmonizes with Ethical Purpose
                </h2>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-charcoal/80 font-manrope leading-relaxed">
                <p>
                  At EduNova International School, education is understood as a transformative journey
                  of intellectual awakening, personal integrity, and cultural grounding. We believe that
                  every child carries unique talents waiting to be cultivated within an inspiring, rigorous,
                  and nurturing academic ecosystem.
                </p>
                <p>
                  Rooted in core human values while embracing contemporary international pedagogical
                  standards, EduNova prepares young minds to navigate an interconnected world with confidence,
                  critical reasoning, and deep empathy. Our campus is not merely a place of instruction; it is
                  a vibrant scholastic community where curiosity is celebrated and character is forged.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-navy-900 bg-ivory px-3.5 py-2 rounded-lg border border-border/70">
                  <CheckCircle2 className="h-4 w-4 text-gold-600" />
                  <span>Comprehensive Nursery to Grade XII Continuum</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-navy-900 bg-ivory px-3.5 py-2 rounded-lg border border-border/70">
                  <CheckCircle2 className="h-4 w-4 text-gold-600" />
                  <span>Student-Centered Mentorship Culture</span>
                </div>
              </div>
            </div>

            {/* Right Visual (5 cols) */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-navy-100 aspect-[4/3] sm:aspect-[16/11]">
                <Image
                  src="/images/home/welcome-campus.jpg"
                  alt="EduNova International School Main Academic Quad"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white p-3 rounded-xl bg-navy-950/75 backdrop-blur-md border border-white/10">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gold-400 block font-manrope">
                    Illustrative Showcase
                  </span>
                  <span className="text-xs font-semibold font-playfair block mt-0.5">
                    Central Academic Plaza & Learning Pavilion
                  </span>
                </div>
              </div>
              {/* Decorative Accent Frame */}
              <div className="absolute -bottom-3 -right-3 w-36 h-36 border-2 border-gold-500/25 rounded-2xl -z-10 hidden sm:block" />
            </div>
          </div>
        </ContentContainer>
      </section>

      {/* 3. Four Institutional Pillars */}
      <section className="py-16 sm:py-20 bg-ivory border-b border-border/60">
        <ContentContainer>
          <SectionHeading
            tagline="Core Pillars"
            title="The EduNova Cornerstones"
            subtitle="Four guiding principles that shape our scholastic standards, instructional practices, and daily community life."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {institutionalPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-white rounded-xl p-6 border border-border/80 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-400 border border-gold-500/20 shadow-xs">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-playfair text-lg font-bold text-navy-900">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal/70 font-manrope leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </ContentContainer>
      </section>

      {/* 4. Heritage & Institutional Story (Illustrative Development Concept) */}
      <section className="py-16 sm:py-20 bg-white border-b border-border/60">
        <ContentContainer>
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-600 font-manrope">
              Illustrative Framework
            </span>
            <h2 className="font-playfair text-2xl sm:text-4xl font-bold tracking-tight text-navy-900">
              Institutional Development Concept
            </h2>
            <p className="text-sm sm:text-base text-charcoal/70 font-manrope leading-relaxed">
              Presented as an illustrative roadmap for demo purposes, EduNova&apos;s institutional architecture
              is structured across four progressive phases of pedagogical excellence and campus enhancement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {heritageMilestones.map((item, index) => (
              <div
                key={item.phase}
                className="relative bg-ivory rounded-xl p-6 border border-border/70 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-navy-900 text-gold-400 text-xs font-bold font-manrope">
                    <span>Concept {item.phase}</span>
                  </div>
                  <h3 className="font-playfair text-base sm:text-lg font-bold text-navy-900 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-charcoal/70 font-manrope leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-border/50 text-[11px] font-semibold text-gold-600 uppercase tracking-wider font-manrope">
                  Illustrative Phase {index + 1}
                </div>
              </div>
            ))}
          </div>
        </ContentContainer>
      </section>

      {/* 5. The Learning Environment Showcase */}
      <section className="py-16 sm:py-20 bg-ivory border-b border-border/60">
        <ContentContainer>
          <SectionHeading
            tagline="Campus Environment"
            title="Spaces Designed for Discovery & Well-Being"
            subtitle="A physical environment purposefully designed to stimulate curiosity, support sustained focus, and encourage vibrant student collaboration."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {learningEnvironments.map((env) => (
              <div
                key={env.title}
                className="bg-white rounded-2xl overflow-hidden border border-border shadow-xs hover:shadow-md transition-shadow group flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-navy-900">
                  <Image
                    src={env.image}
                    alt={env.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 bg-navy-900/85 backdrop-blur-xs text-gold-400 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border border-gold-500/20">
                    {env.category}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <h3 className="font-playfair text-lg font-bold text-navy-900 group-hover:text-gold-600 transition-colors">
                      {env.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal/70 font-manrope leading-relaxed">
                      {env.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ContentContainer>
      </section>

      {/* 6. Strategic Institutional Objectives */}
      <section className="py-16 sm:py-20 bg-white border-b border-border/60">
        <ContentContainer>
          <SectionHeading
            tagline="Institutional Commitments"
            title="Our Strategic Educational Objectives"
            subtitle="The fundamental goals that steer our faculty development, student life, and institutional roadmap."
            align="center"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {schoolObjectives.map((obj) => {
              const Icon = obj.icon;
              return (
                <div
                  key={obj.title}
                  className="p-6 rounded-xl border border-border/70 bg-white shadow-xs hover:border-gold-500/40 transition-colors space-y-3"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-50 text-navy-900 border border-navy-100">
                    <Icon className="h-5 w-5 text-gold-600" />
                  </div>
                  <h3 className="font-playfair text-base font-bold text-navy-900">
                    {obj.title}
                  </h3>
                  <p className="text-xs text-charcoal/70 font-manrope leading-relaxed">
                    {obj.text}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Quick Internal Navigation Grid */}
          <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-navy-950 text-white border border-navy-800 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-gold-400 font-manrope">
                Discover More About EduNova
              </span>
              <h3 className="font-playfair text-xl sm:text-2xl font-bold text-white">
                Explore Our Core Vision & Leadership
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild variant="gold" size="sm" className="font-bold text-xs uppercase tracking-wider">
                <Link href="/vision-mission">
                  <span>Vision & Mission</span>
                  <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm" className="bg-transparent border-white/20 text-white hover:bg-white/10 text-xs">
                <Link href="/principal-message">Principal&apos;s Message</Link>
              </Button>
            </div>
          </div>
        </ContentContainer>
      </section>

      {/* 7. Admission Call to Action */}
      <div className="py-6 sm:py-8 bg-white">
        <ContentContainer>
          <AdmissionCTA
            title="Take the Next Step Towards an Exceptional Education"
            subtitle="Explore our personalized admission process, schedule a guided campus tour, or submit an application for the upcoming academic session."
          />
        </ContentContainer>
      </div>
    </div>
  );
}
