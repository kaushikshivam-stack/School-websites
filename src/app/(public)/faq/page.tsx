"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  ChevronDown,
  HelpCircle,
  Info,
  ArrowRight,
} from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { ContentContainer } from "@/components/shared/content-container";
import { AdmissionCTA } from "@/components/public/admission-cta";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface FAQItem {
  id: string;
  category: "Admissions & Enrollment" | "Academics & Curriculum" | "Campus Facilities & Infrastructure" | "Student Life & Pastoral Care" | "Parent Partnership & Communication" | "School Policies & Safety";
  question: string;
  answer: string;
  links?: { label: string; href: string }[];
}

const allFAQs: FAQItem[] = [
  // 1. Admissions & Enrollment
  {
    id: "faq-adm-1",
    category: "Admissions & Enrollment",
    question: "When do admissions open for the 2027–28 academic session?",
    answer:
      "Formal admissions for the 2027–28 academic session commence in October 2027 across all stages: Early Years (Nursery, LKG, UKG), Primary (Grades 1–5), Middle (Grades 6–8), Secondary (Grades 9–10), and Senior Secondary (Grades 11–12). Early application is encouraged as batch sizes are strictly capped to maintain our 1:12 educator-to-student ratio.",
    links: [
      { label: "View Admissions Overview", href: "/admissions" },
      { label: "Start Online Application", href: "/apply" },
    ],
  },
  {
    id: "faq-adm-2",
    category: "Admissions & Enrollment",
    question: "What are the age eligibility criteria for Early Years and Grade 1?",
    answer:
      "For the 2027–28 academic cycle, candidates must meet the minimum age benchmark as of March 31, 2027: Nursery candidates must be 3+ years, LKG 4+ years, UKG 5+ years, and Grade 1 candidates must have attained 6+ years. Age relaxation is subject strictly to institutional review.",
    links: [{ label: "Review Detailed Age Matrix", href: "/admissions" }],
  },
  {
    id: "faq-adm-3",
    category: "Admissions & Enrollment",
    question: "Is there an entrance examination for admission?",
    answer:
      "EduNova does not conduct stressful formal written entrance exams for younger learners. Early Years and Primary applicants participate in informal, play-based observational interactions. Candidates for Grades 6 through 12 complete a diagnostic readiness assessment covering quantitative reasoning, language proficiency, and analytical problem-solving to ensure optimal academic placement.",
    links: [{ label: "Admissions Guidelines", href: "/admissions" }],
  },
  {
    id: "faq-adm-4",
    category: "Admissions & Enrollment",
    question: "How does the 5-step online application process work?",
    answer:
      "Our online admissions portal allows families to complete the initial application in five simple steps: (1) Basic Student Information, (2) Parent/Guardian Details, (3) Academic History, (4) Document Pre-Uploads, and (5) Declaration Review. In this demonstration prototype, forms are validated locally in browser memory without live database transmission.",
    links: [{ label: "Try the 5-Step Application Form", href: "/apply" }],
  },

  // 2. Academics & Curriculum
  {
    id: "faq-acad-1",
    category: "Academics & Curriculum",
    question: "What curriculum framework does EduNova International School follow?",
    answer:
      "EduNova integrates globally benchmarked educational frameworks combining rigorous conceptual inquiry with interdisciplinary STEM and performing arts. Our five progressive stages—Early Years, Primary, Middle, Secondary, and Senior Secondary—are designed to nurture critical thinkers, articulate communicators, and research-oriented scholars.",
    links: [{ label: "Explore Academic Philosophy", href: "/academics" }],
  },
  {
    id: "faq-acad-2",
    category: "Academics & Curriculum",
    question: "What is the typical class size and student-to-educator ratio?",
    answer:
      "We strictly limit our learning studio cohorts to 24 students per section with a school-wide faculty-to-student ratio of 1:12. This ensures that every learner receives individualized developmental guidance, mentorship, and personalized academic scaffolding.",
    links: [{ label: "Meet Our Faculty", href: "/faculty" }],
  },
  {
    id: "faq-acad-3",
    category: "Academics & Curriculum",
    question: "What language programs and global literacy options are offered?",
    answer:
      "English is the primary medium of instruction across all grades. In addition, scholars study Hindi from Primary school, and may choose from French, German, Spanish, or Sanskrit starting in Middle School (Grade 6). Language labs provide interactive acoustic speech calibration and cultural immersion exercises.",
    links: [{ label: "Curriculum Overview", href: "/academics" }],
  },

  // 3. Campus Facilities & Infrastructure
  {
    id: "faq-fac-1",
    category: "Campus Facilities & Infrastructure",
    question: "What specialized laboratories and technology hubs are available?",
    answer:
      "Our campus houses 16+ specialized learning environments including advanced Chemistry, Physics, and Biology research laboratories, an Autonomous Robotics and AI Hub, digital Knowledge Commons, 4K multimedia smart classrooms, and high-performance computing suites.",
    links: [
      { label: "Campus Facilities", href: "/facilities" },
      { label: "Architectural Infrastructure", href: "/infrastructure" },
    ],
  },
  {
    id: "faq-fac-2",
    category: "Campus Facilities & Infrastructure",
    question: "What sports and athletic amenities does the school provide?",
    answer:
      "Athletic infrastructure includes a semi-Olympic temperature-regulated 8-lane Aquatics Pavilion, an indoor hardwood multi-sport arena for basketball and badminton, an all-weather 400m running track, dedicated lawn tennis courts, and supervised gymnastics apparatus.",
    links: [{ label: "View Sports Facilities", href: "/facilities" }],
  },
  {
    id: "faq-fac-3",
    category: "Campus Facilities & Infrastructure",
    question: "Is school bus transportation available across the NCR region?",
    answer:
      "Yes. EduNova operates a fleet of air-conditioned, GPS-tracked buses with real-time route telemetry, onboard CCTV surveillance, dedicated adult transit attendants, and speed governors serving major residential corridors across New Delhi and the NCR.",
    links: [{ label: "Contact Transport Helpdesk", href: "/contact" }],
  },

  // 4. Student Life & Pastoral Care
  {
    id: "faq-life-1",
    category: "Student Life & Pastoral Care",
    question: "How does the House System operate at EduNova?",
    answer:
      "All students and faculty are inducted into one of four historic Houses: Terra, Solaris, Aeris, and Aqua. The House system fosters cross-grade mentorship, healthy athletic and academic competition, community service drives, and school-wide spirit during Founder's Day games.",
    links: [{ label: "Student Events & Meets", href: "/events" }],
  },
  {
    id: "faq-life-2",
    category: "Student Life & Pastoral Care",
    question: "What pastoral care and mental well-being support is provided?",
    answer:
      "Our dedicated Student Well-Being Centre is staffed by certified child psychologists, learning support specialists, and pastoral counselors. Regular socio-emotional literacy workshops, mindfulness sessions, and peer-mentoring circles are woven into weekly timetables.",
  },
  {
    id: "faq-life-3",
    category: "Student Life & Pastoral Care",
    question: "What extracurricular and performing arts opportunities exist?",
    answer:
      "From our 80-member Youth Symphony Orchestra, jazz bands, and Indian classical music ensembles to black-box theatrical productions, Model United Nations conclaves, debate societies, and robotics hackathons, every student discovers their authentic creative voice.",
    links: [
      { label: "Student Honors & Achievements", href: "/achievements" },
      { label: "Campus Visual Gallery", href: "/gallery" },
    ],
  },

  // 5. Parent Partnership & Communication
  {
    id: "faq-par-1",
    category: "Parent Partnership & Communication",
    question: "How are parents informed about their child's academic progress?",
    answer:
      "EduNova maintains transparent, continuous communication through our authenticated Parent Portal, bi-weekly developmental digests, scheduled mid-term parent-teacher consultations, and comprehensive end-of-term holistic progress portfolios.",
    links: [{ label: "School News & Circulars", href: "/news" }],
  },
  {
    id: "faq-par-2",
    category: "Parent Partnership & Communication",
    question: "Can parents visit the campus during normal school hours?",
    answer:
      "To preserve student security and uninterrupted instructional time, unscheduled walk-in visits are not permitted. Parents wishing to meet faculty or administration are requested to book an appointment through the school office or parent portal at least 24 hours in advance.",
    links: [{ label: "Contact School Office", href: "/contact" }],
  },

  // 6. School Policies & Safety
  {
    id: "faq-pol-1",
    category: "School Policies & Safety",
    question: "What physical safety and campus security protocols are enforced?",
    answer:
      "EduNova enforces a multi-layered security protocol including 24/7 biometric and RFID perimeter access, 450+ high-definition surveillance cameras, verified visitor badge issuance, and certified security officers at all campus gates. Fire safety and evacuation drills occur bi-monthly.",
    links: [{ label: "Review Campus Infrastructure", href: "/infrastructure" }],
  },
  {
    id: "faq-pol-2",
    category: "School Policies & Safety",
    question: "Is there an on-campus infirmary with medical professionals?",
    answer:
      "Yes. Our modern Health & Infirmary Centre is staffed by full-time certified pediatric registered nurses and an on-call physician. The facility is equipped with emergency resuscitation apparatus, oxygen administration, and dedicated ambulance tie-ups with leading regional hospitals.",
  },
  {
    id: "faq-pol-3",
    category: "School Policies & Safety",
    question: "What is the school's policy regarding digital devices and mobile phones?",
    answer:
      "Students in Early Years through Middle School are not permitted to use personal mobile devices during the school day. Secondary and Senior Secondary scholars utilize managed school-issued tablets for collaborative learning sessions under digital ethics guidelines.",
    links: [
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
    ],
  },
];

const faqCategories = [
  "All Questions",
  "Admissions & Enrollment",
  "Academics & Curriculum",
  "Campus Facilities & Infrastructure",
  "Student Life & Pastoral Care",
  "Parent Partnership & Communication",
  "School Policies & Safety",
];

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState("All Questions");
  const [searchQuery, setSearchQuery] = useState("");
  const [openAccordionIds, setOpenAccordionIds] = useState<string[]>(["faq-adm-1", "faq-acad-1"]);

  const toggleAccordion = (id: string) => {
    setOpenAccordionIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleExpandAll = () => {
    setOpenAccordionIds(filteredFAQs.map((f) => f.id));
  };

  const handleCollapseAll = () => {
    setOpenAccordionIds([]);
  };

  const filteredFAQs = useMemo(() => {
    return allFAQs.filter((item) => {
      const matchesCategory =
        activeCategory === "All Questions" ? true : item.category === activeCategory;
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        query === ""
          ? true
          : item.question.toLowerCase().includes(query) ||
            item.answer.toLowerCase().includes(query) ||
            item.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="bg-white">
      {/* 1. Page Hero */}
      <PageHero
        badge="Answers & Guidance"
        title="Frequently Asked Questions"
        description="Comprehensive answers to help prospective and enrolled families navigate our admissions timeline, educational philosophy, campus facilities, and institutional policies."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Frequently Asked Questions" },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button asChild variant="gold" size="sm" className="font-bold text-xs uppercase tracking-wider">
            <Link href="/admissions">Admissions Overview</Link>
          </Button>
          <Button asChild variant="outline" size="sm" className="bg-navy-900/60 border-white/20 text-white hover:bg-navy-800 text-xs">
            <Link href="/contact">Contact School Office</Link>
          </Button>
        </div>
      </PageHero>

      {/* 2. Interactive Search & Category Filter Section */}
      <section className="py-12 bg-ivory border-b border-border/60">
        <ContentContainer>
          <div className="max-w-3xl mx-auto space-y-6">
            {/* Search Input Box */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-charcoal/40" />
              <Input
                type="text"
                placeholder="Search by keyword (e.g. 'admissions', 'class size', 'transport', 'curriculum')..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 h-13 text-sm rounded-2xl bg-white shadow-xs border-border/80 focus-visible:ring-gold-500 font-manrope"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-charcoal/50 hover:text-navy-900 font-manrope"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              {faqCategories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={cn(
                      "px-3.5 py-1.5 rounded-full text-xs font-bold font-manrope transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500",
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
          </div>
        </ContentContainer>
      </section>

      {/* 3. Main Accordion List */}
      <section className="py-16 sm:py-20 bg-white border-b border-border/60">
        <ContentContainer>
          <div className="max-w-4xl mx-auto">
            {/* Accordion Controls Bar */}
            <div className="flex items-center justify-between pb-6 mb-6 border-b border-border/60 text-xs font-manrope">
              <span className="text-charcoal/70">
                Showing <span className="font-bold text-navy-900">{filteredFAQs.length}</span> of{" "}
                <span className="font-bold text-navy-900">{allFAQs.length}</span> questions
              </span>

              {filteredFAQs.length > 0 && (
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleExpandAll}
                    className="font-bold text-navy-900 hover:text-gold-600 cursor-pointer"
                  >
                    Expand All
                  </button>
                  <span className="text-charcoal/30">|</span>
                  <button
                    type="button"
                    onClick={handleCollapseAll}
                    className="font-bold text-navy-900 hover:text-gold-600 cursor-pointer"
                  >
                    Collapse All
                  </button>
                </div>
              )}
            </div>

            {/* Empty State */}
            {filteredFAQs.length === 0 ? (
              <EmptyState
                icon={HelpCircle}
                title="No Matching Questions Found"
                description={`No frequently asked questions matched your search "${searchQuery}". Please try adjusting your terms or browse by selecting "All Questions".`}
                action={
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSearchQuery("");
                      setActiveCategory("All Questions");
                    }}
                    className="font-bold text-xs"
                  >
                    Reset Search & Filters
                  </Button>
                }
              />
            ) : (
              <div className="space-y-4">
                {filteredFAQs.map((faq) => {
                  const isOpen = openAccordionIds.includes(faq.id);
                  return (
                    <div
                      key={faq.id}
                      className="rounded-2xl border border-border/80 bg-white shadow-xs overflow-hidden transition-all duration-200 hover:border-gold-500/40"
                    >
                      {/* Accordion Question Trigger Header */}
                      <button
                        type="button"
                        onClick={() => toggleAccordion(faq.id)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${faq.id}`}
                        className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                      >
                        <div className="space-y-1 pr-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-gold-600 font-manrope">
                            {faq.category}
                          </span>
                          <h3 className="font-playfair text-base sm:text-lg font-bold text-navy-900 leading-snug">
                            {faq.question}
                          </h3>
                        </div>

                        <div
                          className={cn(
                            "flex h-8 w-8 items-center justify-center rounded-full bg-navy-900/5 text-navy-900 shrink-0 transition-transform duration-200 mt-1",
                            isOpen && "rotate-180 bg-gold-500 text-navy-950"
                          )}
                        >
                          <ChevronDown className="h-4 w-4" />
                        </div>
                      </button>

                      {/* Accordion Answer Body */}
                      {isOpen && (
                        <div
                          id={`faq-answer-${faq.id}`}
                          role="region"
                          className="px-5 sm:px-6 pb-6 pt-1 border-t border-border/50 text-xs sm:text-sm text-charcoal/80 font-manrope leading-relaxed space-y-3 animate-in fade-in duration-200"
                        >
                          <p>{faq.answer}</p>

                          {/* Related Internal Navigation Links */}
                          {faq.links && faq.links.length > 0 && (
                            <div className="pt-2 flex flex-wrap items-center gap-3">
                              <span className="text-[11px] font-bold text-navy-900 uppercase tracking-wider">
                                Related Pages:
                              </span>
                              {faq.links.map((link, idx) => (
                                <Link
                                  key={idx}
                                  href={link.href}
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-gold-700 hover:text-navy-900 hover:underline"
                                >
                                  <span>{link.label}</span>
                                  <ArrowRight className="h-3 w-3" />
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Demonstration Disclaimer Notice */}
            <div className="mt-14 bg-amber-50/90 border border-amber-200/90 rounded-2xl p-5 sm:p-6 text-amber-900 flex items-start gap-3.5 shadow-xs">
              <Info className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
              <div className="text-xs font-manrope space-y-1">
                <span className="font-bold block uppercase tracking-wider text-amber-900">
                  Institutional Demonstration Notice
                </span>
                <p className="text-amber-900/90 leading-relaxed">
                  The answers and policies outlined in this FAQ represent conceptual educational guidelines prepared for the EduNova prototype. Official tuition matrices, statutory admissions notices, and formal transport routes are finalized annually by the EduNova Governing Council upon academic term inauguration.
                </p>
              </div>
            </div>
          </div>
        </ContentContainer>
      </section>

      {/* 4. Global Admissions CTA */}
      <div className="py-8 bg-white">
        <ContentContainer>
          <AdmissionCTA
            title="Have Additional Questions for Our Team?"
            subtitle="Our admissions advisors and faculty coordinators are pleased to provide personalized consultations. Reach out to schedule a conversation."
          />
        </ContentContainer>
      </div>
    </div>
  );
}