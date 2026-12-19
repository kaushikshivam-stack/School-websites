import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Heart,
  Compass,
  CheckCircle2,
  Info,
} from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { ContentContainer } from "@/components/shared/content-container";
import { SectionHeading } from "@/components/shared/section-heading";
import { AdmissionCTA } from "@/components/public/admission-cta";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Faculty & Academic Leadership | EduNova International School",
  description:
    "Meet the passionate educators and academic leaders at EduNova International School — dedicated mentors committed to scholastic rigor and holistic student flourishing.",
};

const facultyProfiles = [
  {
    name: "Dr. Evelyn Vance",
    role: "Academic Director & Head of School",
    department: "Executive Leadership",
    specialty: "Curriculum Architecture & Educational Leadership",
    bio: "Guiding the institutional vision with a dedication to inquiry-led instruction, ethical character development, and inclusive community building.",
    image: "/images/home/principal-portrait.jpg",
    isPrincipal: true,
  },
  {
    name: "Dr. Rajeshwar Sharma",
    role: "Dean of Natural Sciences",
    department: "Department of Sciences",
    specialty: "Experimental Physics & Science Pedagogy",
    bio: "Fostering laboratory-first scientific inquiry, guiding senior scholars through empirical research projects, physics symposiums, and innovation exhibitions.",
    initials: "RS",
  },
  {
    name: "Ms. Ananya Deshmukh",
    role: "Head of Mathematics & Computational Inquiry",
    department: "Department of Mathematics",
    specialty: "Pure Mathematics & Algorithmic Problem Solving",
    bio: "Demystifying abstract mathematical concepts through visual proofs, discrete logic workshops, and national mathematics challenge preparation.",
    initials: "AD",
  },
  {
    name: "Mr. Alistair Sterling",
    role: "Head of Humanities & Social Sciences",
    department: "Department of Humanities",
    specialty: "Comparative Literature & World History",
    bio: "Inspiring deep historical inquiry, diplomatic dialogue through Model United Nations, and rigorous philosophical essay composition.",
    initials: "AS",
  },
  {
    name: "Mrs. Meera Nair",
    role: "Director of Visual & Performing Arts",
    department: "Department of Creative Arts",
    specialty: "Studio Arts & Theatrical Production",
    bio: "Championing creative bravery across fine arts, digital media, and classical musical productions, enabling students to find their distinctive creative voices.",
    initials: "MN",
  },
  {
    name: "Coach Vikram Rathore",
    role: "Director of Physical Education & Athletics",
    department: "Department of Athletics",
    specialty: "Sports Science, Athletics & Team Dynamics",
    bio: "Instilling lifelong sportsmanship, athletic discipline, cardiovascular fitness, and resilient teamwork across all school age divisions.",
    initials: "VR",
  },
  {
    name: "Ms. Sarah Jenkins",
    role: "Lead Coordinator for Early Childhood Pedagogy",
    department: "Early Years Foundation",
    specialty: "Child Development & Experiential Play Learning",
    bio: "Creating nurturing, curiosity-rich environments where our youngest learners establish fundamental social empathy, motor skills, and phonics joy.",
    initials: "SJ",
  },
];

const facultyStandards = [
  {
    icon: Sparkles,
    title: "Continuous Professional Enrichment",
    description:
      "Our faculty regularly participates in pedagogical development seminars on cognitive science, digital educational interfaces, and active learning.",
  },
  {
    icon: Heart,
    title: "Compassionate Pastoral Mentorship",
    description:
      "Educators serve as advisory mentors who understand each student's emotional well-being, unique learning pace, and personal ambitions.",
  },
  {
    icon: ShieldCheck,
    title: "Uncompromising Child Safety Standards",
    description:
      "All staff members undergo thorough credential validation, child protection certifications, and emergency first-responder training.",
  },
  {
    icon: Compass,
    title: "Inquiry & Research Culture",
    description:
      "Teachers actively research and design innovative curriculum units, sharing best practices across departmental colloquiums.",
  },
];

export default function FacultyPage() {
  return (
    <div className="bg-white">
      {/* 1. Page Hero */}
      <PageHero
        badge="Academic Leadership & Educators"
        title="Scholarly Mentorship. Inspiring Character."
        description="Our faculty comprises passionate educators, subject specialists, and empathetic mentors dedicated to awakening intellectual curiosity and nurturing principled leaders."
        breadcrumbs={[
          { label: "About Us", href: "/about" },
          { label: "Faculty" },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button asChild variant="gold" size="sm" className="font-bold text-xs uppercase tracking-wider">
            <Link href="#faculty-roster">Meet Our Mentors</Link>
          </Button>
          <Button asChild variant="outline" size="sm" className="bg-navy-900/60 border-white/20 text-white hover:bg-navy-800 text-xs">
            <Link href="/principal-message">Principal&apos;s Message</Link>
          </Button>
        </div>
      </PageHero>

      {/* 2. Faculty Philosophy Overview */}
      <section className="py-16 sm:py-20 bg-white border-b border-border/60">
        <ContentContainer>
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-600 font-manrope">
              Our Mentorship Culture
            </span>
            <h2 className="font-playfair text-2xl sm:text-4xl font-bold tracking-tight text-navy-900">
              Educators Who Ignite Minds & Shape Futures
            </h2>
            <p className="text-sm sm:text-base text-charcoal/70 font-manrope leading-relaxed">
              At EduNova, teaching is not simply the transmission of facts—it is the art of kindling a fire.
              Our faculty members bring scholarly depth, contagious enthusiasm, and deep empathy to every
              classroom, studio, and laboratory interaction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {facultyStandards.map((std) => {
              const Icon = std.icon;
              return (
                <div
                  key={std.title}
                  className="bg-ivory rounded-2xl p-6 border border-border/70 hover:border-gold-500/40 hover:shadow-sm transition-all flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-400 border border-gold-500/20 shadow-xs">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-playfair text-lg font-bold text-navy-900">
                      {std.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal/70 font-manrope leading-relaxed">
                      {std.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </ContentContainer>
      </section>

      {/* 3. Featured Head of School Card */}
      <section className="py-16 sm:py-20 bg-ivory border-b border-border/60">
        <ContentContainer>
          <div className="bg-white rounded-3xl border border-border p-5 sm:p-10 lg:p-12 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Portrait (4 cols) */}
              <div className="lg:col-span-4 flex justify-center">
                <div className="relative w-56 h-72 sm:w-64 sm:h-80 rounded-2xl overflow-hidden shadow-xl border-4 border-ivory bg-navy-950">
                  <Image
                    src="/images/home/principal-portrait.jpg"
                    alt="Dr. Evelyn Vance, Academic Director & Head of School"
                    fill
                    sizes="(max-width: 768px) 100vw, 30vw"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 bg-navy-900/90 text-gold-400 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border border-gold-500/30">
                    Executive Leadership
                  </span>
                </div>
              </div>

              {/* Leadership Bio (8 cols) */}
              <div className="lg:col-span-8 space-y-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-gold-600 font-manrope">
                    Head of School
                  </span>
                  <h3 className="font-playfair text-2xl sm:text-4xl font-bold text-navy-900 mt-1">
                    Dr. Evelyn Vance
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-charcoal/60 font-manrope">
                    Academic Director & Head of School • Demo Academic Persona
                  </p>
                </div>

                <p className="text-xs sm:text-sm md:text-base text-charcoal/80 font-manrope leading-relaxed">
                  With deep experience in international curriculum development, progressive pedagogical frameworks, and student-centric pastoral care, Dr. Vance steers EduNova with a steadfast commitment to intellectual rigor and moral leadership.
                </p>

                <div className="pt-2 flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-navy-900 bg-ivory px-3.5 py-2 rounded-lg border border-border/70">
                    <CheckCircle2 className="h-4 w-4 text-gold-600" />
                    <span>Inquiry-Led Pedagogy Advocate</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-navy-900 bg-ivory px-3.5 py-2 rounded-lg border border-border/70">
                    <CheckCircle2 className="h-4 w-4 text-gold-600" />
                    <span>Holistic Student Well-Being Champion</span>
                  </div>
                </div>

                <div className="pt-4">
                  <Button asChild variant="gold" size="sm" className="font-bold text-xs uppercase tracking-wider">
                    <Link href="/principal-message">
                      <span>Read the Principal&apos;s Full Address</span>
                      <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </ContentContainer>
      </section>

      {/* 4. Department Heads & Faculty Roster */}
      <section id="faculty-roster" className="py-16 sm:py-20 bg-white border-b border-border/60 scroll-mt-20">
        <ContentContainer>
          <SectionHeading
            tagline="Academic Mentors"
            title="Department Heads & Subject Specialists"
            subtitle="Illustrative faculty profiles demonstrating our departmental leadership structure across sciences, humanities, mathematics, arts, and athletics."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {facultyProfiles.slice(1).map((faculty) => (
              <div
                key={faculty.name}
                className="bg-ivory rounded-2xl p-6 sm:p-7 border border-border/80 shadow-xs hover:border-gold-500/40 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-navy-900 text-gold-400 font-playfair text-xl font-bold border border-gold-500/30 shadow-xs">
                      {faculty.initials}
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-gold-700 font-manrope block">
                        {faculty.department}
                      </span>
                      <h4 className="font-playfair text-lg font-bold text-navy-900 leading-tight">
                        {faculty.name}
                      </h4>
                      <p className="text-xs text-charcoal/60 font-manrope mt-0.5 font-medium">
                        {faculty.role}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-border/60">
                    <span className="text-[11px] font-semibold text-navy-900 block font-manrope">
                      Focus Area: <span className="text-charcoal/70 font-normal">{faculty.specialty}</span>
                    </span>
                    <p className="text-xs text-charcoal/70 font-manrope leading-relaxed">
                      {faculty.bio}
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-border/50 text-[10px] font-semibold text-charcoal/50 uppercase tracking-widest font-manrope">
                  Illustrative Faculty Profile • Demo Showcase
                </div>
              </div>
            ))}
          </div>

          {/* Fictional Demo Content Disclaimer */}
          <div className="mt-12 bg-amber-50/80 border border-amber-200/80 rounded-2xl p-5 sm:p-6 text-amber-900 flex items-start gap-3">
            <Info className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="text-xs font-manrope space-y-1">
              <span className="font-bold block uppercase tracking-wider text-amber-800">
                Demonstration Faculty Persona Notice
              </span>
              <p className="text-amber-900/90 leading-relaxed">
                All faculty profiles and department descriptions presented on this page are illustrative demonstration personas designed to showcase the website&apos;s editorial faculty roster layout. In accordance with project requirements, no verified real individuals, credentials, or affiliations are asserted.
              </p>
            </div>
          </div>
        </ContentContainer>
      </section>

      {/* 5. Admission CTA */}
      <div className="py-6 sm:py-8 bg-white">
        <ContentContainer>
          <AdmissionCTA
            title="Learn from Dedicated Mentors at EduNova"
            subtitle="Schedule a personalized campus tour to meet our educators, observe active learning studios, and explore admissions for the 2027–2028 academic year."
          />
        </ContentContainer>
      </div>
    </div>
  );
}
