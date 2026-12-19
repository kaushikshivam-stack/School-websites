import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Brain,
  Lightbulb,
  Compass,
  Users,
  Info,
} from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { ContentContainer } from "@/components/shared/content-container";
import { SectionHeading } from "@/components/shared/section-heading";
import { AdmissionCTA } from "@/components/public/admission-cta";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Academic Pathways & Curriculum | EduNova International School",
  description:
    "Explore EduNova's academic continuum from Early Years to Senior Secondary, emphasizing inquiry-based pedagogy, intellectual rigor, and holistic student growth.",
};

const academicStages = [
  {
    stage: "Stage 01",
    name: "Early Years",
    grades: "Nursery to Kindergarten (Ages 3–5)",
    image: "/images/home/early-years.jpg",
    tagline: "Wonder, Play & Foundational Discovery",
    description:
      "A joyful, nurturing environment centered on experiential play, early literacy, sensory exploration, and emotional security. Children develop confidence and natural curiosity through guided discovery.",
    highlights: [
      "Play-based phonics and story-rich language immersion",
      "Experiential numeracy through tactile games and patterns",
      "Fine and gross motor skills development in dedicated play studios",
      "Socio-emotional learning and cooperative sharing circles",
    ],
  },
  {
    stage: "Stage 02",
    name: "Primary School",
    grades: "Grades I to V (Ages 6–10)",
    image: "/images/home/primary-school.jpg",
    tagline: "Conceptual Foundation & Creative Inquiry",
    description:
      "Building strong intellectual foundations across mathematics, languages, sciences, and the arts. Students learn to think critically, ask insightful questions, and articulate their thoughts with clarity.",
    highlights: [
      "Conceptual mathematics emphasizing logical reasoning",
      "Inquiry-led environmental science and nature observation",
      "Bilingual literacy, creative writing, and public elocution",
      "Introduction to visual arts, music, and basic digital literacy",
    ],
  },
  {
    stage: "Stage 03",
    name: "Middle School",
    grades: "Grades VI to VIII (Ages 11–13)",
    image: "/images/home/middle-school.jpg",
    tagline: "Analytical Depth & Independent Exploration",
    description:
      "Transitioning to specialized disciplines where learners apply the scientific method, engage in historical analysis, and tackle complex computational and linguistic challenges.",
    highlights: [
      "Laboratory-based physics, chemistry, and biology investigations",
      "Algebraic problem-solving, geometric proofs, and data analysis",
      "Integrated social sciences: history, geography, and civics",
      "Hands-on coding, computational thinking, and robotics basics",
    ],
  },
  {
    stage: "Stage 04",
    name: "Secondary School",
    grades: "Grades IX to X (Ages 14–15)",
    image: "/images/home/secondary-school.jpg",
    tagline: "Scholastic Rigor & Intellectual Maturity",
    description:
      "A rigorous curriculum designed to prepare students for national and international board examinations with deep mastery of core subjects, advanced problem-solving, and disciplined study habits.",
    highlights: [
      "Comprehensive syllabus coverage with analytical exam preparation",
      "Individual science practicals in fully equipped laboratories",
      "Advanced mathematical applications and statistical modeling",
      "Structured leadership roles, debates, and inter-school conclaves",
    ],
  },
  {
    stage: "Stage 05",
    name: "Senior Secondary",
    grades: "Grades XI to XII (Ages 16–18)",
    image: "/images/home/senior-secondary.jpg",
    tagline: "Specialized Pre-University Pathways",
    description:
      "Rigorous pre-university academic streams providing tailored preparation for higher education across world-class universities, professional careers, and competitive entrances.",
    highlights: [
      "Science Stream: Physics, Chemistry, Mathematics / Biology, Computer Science",
      "Commerce Stream: Accountancy, Business Studies, Economics, Applied Mathematics",
      "Humanities Stream: Psychology, Sociology, Political Science, Economics, History",
      "Dedicated university application advisory, portfolio building, and career guidance",
    ],
  },
];

const pedagogicalPrinciples = [
  {
    icon: Brain,
    title: "Inquiry-Led Pedagogy",
    description:
      "Students transition from passive listeners to active investigators who formulate hypotheses, analyze evidence, and synthesize findings.",
  },
  {
    icon: Compass,
    title: "Interdisciplinary Connections",
    description:
      "Real-world issues do not belong to single subjects. We weave mathematics with biology, history with literature, and technology with art.",
  },
  {
    icon: Lightbulb,
    title: "Formative & Continuous Growth",
    description:
      "Assessment is integrated into daily learning through reflective portfolios, peer reviews, project rubrics, and diagnostic mentoring.",
  },
  {
    icon: Users,
    title: "Differentiated Mentorship",
    description:
      "Every scholar advances at their own cognitive pace with individualized challenge and remedial guidance from faculty mentors.",
  },
];

const coCurricularPillars = [
  {
    title: "Debate & Model United Nations",
    desc: "Sharpening diplomatic discourse, research proficiency, and persuasive public rhetoric.",
  },
  {
    title: "Robotics, AI & STEM Clubs",
    desc: "Designing automated rovers, writing algorithms, and participating in engineering challenges.",
  },
  {
    title: "Visual Arts, Drama & Music",
    desc: "Studio art exhibits, theatrical productions, and classical & contemporary music ensembles.",
  },
  {
    title: "Athletics & Competitive Sports",
    desc: "Structured training in track & field, basketball, swimming, badminton, and team football.",
  },
];

export default function AcademicsPage() {
  return (
    <div className="bg-white">
      {/* 1. Page Hero */}
      <PageHero
        badge="Academic Continuum"
        title="Intellectual Discovery Across Every Stage"
        description="A structured, progressive academic continuum from Early Years to Senior Secondary, combining analytical rigor, experiential inquiry, and global literacy."
        breadcrumbs={[{ label: "Academics" }]}
      >
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button asChild variant="gold" size="sm" className="font-bold text-xs uppercase tracking-wider">
            <Link href="#educational-stages">Explore Stages</Link>
          </Button>
          <Button asChild variant="outline" size="sm" className="bg-navy-900/60 border-white/20 text-white hover:bg-navy-800 text-xs">
            <Link href="/admissions">Admissions Overview</Link>
          </Button>
        </div>
      </PageHero>

      {/* 2. Academic Philosophy & Pedagogical Approach */}
      <section className="py-16 sm:py-20 bg-white border-b border-border/60">
        <ContentContainer>
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-600 font-manrope">
              Pedagogical Framework
            </span>
            <h2 className="font-playfair text-2xl sm:text-4xl font-bold tracking-tight text-navy-900">
              Education Designed for Depth, Mastery & Purpose
            </h2>
            <p className="text-sm sm:text-base text-charcoal/70 font-manrope leading-relaxed">
              At EduNova, academic excellence extends beyond memorization. We inspire students to understand
              fundamental principles deeply, connect concepts across domains, and apply their intellect
              to solve real-world challenges.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pedagogicalPrinciples.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-ivory rounded-2xl p-6 border border-border/70 hover:border-gold-500/40 hover:shadow-sm transition-all flex flex-col justify-between"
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

      {/* 3. The Five Educational Stages */}
      <section id="educational-stages" className="py-16 sm:py-20 bg-ivory border-b border-border/60 scroll-mt-20">
        <ContentContainer>
          <SectionHeading
            tagline="Our Academic Continuum"
            title="Five Distinct Stages of Learning"
            subtitle="Carefully calibrated developmental curricula designed to meet young scholars at each cognitive and emotional milestone."
            align="center"
          />

          <div className="space-y-12 mt-12">
            {academicStages.map((stage, idx) => {
              const isEven = idx % 2 === 1;
              return (
                <div
                  key={stage.name}
                  className="bg-white rounded-3xl border border-border/80 p-6 sm:p-10 shadow-xs overflow-hidden"
                >
                  <div
                    className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                      isEven ? "lg:flex-row-reverse" : ""
                    }`}
                  >
                    {/* Visual Preview (5 cols) */}
                    <div
                      className={`lg:col-span-5 relative ${
                        isEven ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <div className="relative aspect-[16/11] rounded-2xl overflow-hidden bg-navy-950 shadow-md border border-border">
                        <Image
                          src={stage.image}
                          alt={`${stage.name} Academic Stage at EduNova`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 40vw"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
                        <span className="absolute top-3 left-3 bg-navy-900/90 text-gold-400 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-md border border-gold-500/30">
                          {stage.stage}
                        </span>
                      </div>
                    </div>

                    {/* Stage Details (7 cols) */}
                    <div
                      className={`lg:col-span-7 space-y-5 ${
                        isEven ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-gold-600 font-manrope block">
                          {stage.grades}
                        </span>
                        <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-navy-900 mt-1">
                          {stage.name}
                        </h3>
                        <p className="text-xs sm:text-sm font-semibold text-charcoal/60 font-manrope mt-0.5">
                          {stage.tagline}
                        </p>
                      </div>

                      <p className="text-xs sm:text-sm text-charcoal/80 font-manrope leading-relaxed">
                        {stage.description}
                      </p>

                      <div className="space-y-2 pt-2 border-t border-border/60">
                        <span className="text-xs font-bold uppercase tracking-wider text-navy-900 font-manrope block">
                          Key Curriculum Highlights:
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {stage.highlights.map((item, i) => (
                            <div key={i} className="flex items-start gap-2 text-xs text-charcoal/80 font-manrope">
                              <CheckCircle2 className="h-4 w-4 text-gold-600 shrink-0 mt-0.5" />
                              <span>{item}</span>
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
        </ContentContainer>
      </section>

      {/* 4. Holistic Co-Curricular Integration */}
      <section className="py-16 sm:py-20 bg-white border-b border-border/60">
        <ContentContainer>
          <SectionHeading
            tagline="Holistic Enrichment"
            title="Co-Curricular & Applied Learning"
            subtitle="Academic mastery is reinforced through vibrant co-curricular disciplines that build leadership, creativity, and teamwork."
            align="center"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {coCurricularPillars.map((pillar) => (
              <div
                key={pillar.title}
                className="p-6 rounded-2xl border border-border/80 bg-ivory shadow-xs hover:border-gold-500/40 transition-colors space-y-3"
              >
                <div className="h-1.5 w-10 bg-gold-500 rounded-full" />
                <h3 className="font-playfair text-base sm:text-lg font-bold text-navy-900">
                  {pillar.title}
                </h3>
                <p className="text-xs text-charcoal/70 font-manrope leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Curriculum Demo Disclaimer */}
          <div className="mt-12 bg-amber-50/80 border border-amber-200/80 rounded-2xl p-5 sm:p-6 text-amber-900 flex items-start gap-3">
            <Info className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="text-xs font-manrope space-y-1">
              <span className="font-bold block uppercase tracking-wider text-amber-800">
                Demonstration Framework Notice
              </span>
              <p className="text-amber-900/90 leading-relaxed">
                The curriculum structures and educational stages presented above represent an illustrative educational model for EduNova International School. Formal board affiliations and official accreditations are shown for presentation and demonstration review purposes.
              </p>
            </div>
          </div>
        </ContentContainer>
      </section>

      {/* 5. Admission CTA */}
      <div className="py-6 sm:py-8 bg-white">
        <ContentContainer>
          <AdmissionCTA
            title="Ready to Find the Ideal Academic Pathway?"
            subtitle="Admissions are open for the 2027–2028 academic year. Connect with our admissions counselors or begin your online application."
          />
        </ContentContainer>
      </div>
    </div>
  );
}
