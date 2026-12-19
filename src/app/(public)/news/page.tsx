"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FileText,
  Filter,
  X,
  Info,
  ChevronRight,
  ShieldAlert,
} from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { ContentContainer } from "@/components/shared/content-container";
import { AdmissionCTA } from "@/components/public/admission-cta";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface NewsItem {
  id: string;
  type: "circular" | "article";
  category: "Official Circulars" | "Academic News" | "Campus Bulletins" | "Admissions";
  circularNumber?: string;
  title: string;
  date: string;
  author: string;
  department: string;
  priority?: "High Priority" | "Routine Advisory" | "Advisory";
  image?: string;
  summary: string;
  body: string[];
}

const newsData: NewsItem[] = [
  {
    id: "n-1",
    type: "circular",
    category: "Official Circulars",
    circularNumber: "CIR-2027-042 (Demo)",
    title: "Commencement of Academic Session 2027–28 Admissions & Diagnostic Assessments",
    date: "October 14, 2027",
    author: "Admissions Directorate (Demo Persona)",
    department: "Office of the Registrar",
    priority: "High Priority",
    summary:
      "Demonstration administrative circular outlining conceptual submission deadlines, diagnostic assessment schedules, and registration protocols for academic session 2027–28 applicants.",
    body: [
      "This circular serves as an illustrative administrative advisory for prospective parents and guardians seeking admission for the upcoming academic session 2027–28 across Early Years, Primary, Middle, Secondary, and Senior Secondary cohorts.",
      "Online admission registrations are formally active on the school portal prototype. Families are requested to review age-eligibility criteria, prepare certified documentation, and schedule campus interaction slots with the Admissions Directorate.",
      "The first cohort of student diagnostic interactions and parent introductory dialogues will convene commencing November 15, 2027. Early enrollment considerations apply to sibling priority applications.",
    ],
  },
  {
    id: "n-2",
    type: "article",
    category: "Academic News",
    title: "EduNova Scholars Secure Distinction at Regional STEM & Robotics Olympiad",
    date: "October 02, 2027",
    author: "Editorial Desk",
    department: "Directorate of STEM & Applied Technologies",
    image: "/images/home/robotics-lab.jpg",
    summary:
      "Representative student achievements report highlighting the autonomous ecological rover design developed by middle and senior secondary teams.",
    body: [
      "EduNova International School is delighted to celebrate the conceptual accomplishment of our student engineering contingent at the 2027 Regional Youth STEM Conclave.",
      "Mentored by senior robotics faculty, scholars designed an autonomous telemetry rover capable of real-time environmental moisture detection and aerial data relay. The prototype received highest honors from the evaluation jury.",
      "The delegation will represent the region at the upcoming National Innovations Fair in December.",
    ],
  },
  {
    id: "n-3",
    type: "circular",
    category: "Official Circulars",
    circularNumber: "CIR-2027-039 (Demo)",
    title: "Mid-Term Academic Progress Reports & Parent-Teacher Consultations",
    date: "September 25, 2027",
    author: "Dr. Evelyn Vance (Illustrative Principal)",
    department: "Office of the Principal",
    priority: "Routine Advisory",
    summary:
      "Demonstration advisory regarding the scheduled publication of mid-term developmental portfolios and interactive consultation slots with subject faculty.",
    body: [
      "Mid-term academic evaluations, holistic competency rubrics, and co-curricular assessments have been compiled for all enrolled cohorts across Grades 1 through 12.",
      "Parent-Teacher Consultation conferences will take place on Saturday, October 9, 2027, across designated campus learning studios. Time slots are distributed via the parent portal.",
      "Parents are encouraged to review their child's holistic growth benchmarks ahead of the conferences to facilitate productive developmental discussions.",
    ],
  },
  {
    id: "n-4",
    type: "article",
    category: "Campus Bulletins",
    title: "Inauguration of the High-Performance Aquatics Pavilion",
    date: "September 18, 2027",
    author: "Campus Infrastructure Team",
    department: "Athletics Directorate",
    image: "/images/home/sports-arena.jpg",
    summary:
      "Facility dedication update highlighting the 8-lane semi-Olympic indoor pool with temperature regulation and touch-pad timing systems.",
    body: [
      "We are proud to highlight the formal dedication of our expanded Aquatics Pavilion, engineered to international scholastic standards.",
      "The facility features eco-friendly saline filtration, comprehensive underwater observation windows, and dedicated lifeguard surveillance stations.",
      "Beginning next week, all Middle and Secondary physical education blocks will incorporate bi-weekly aquatic literacy and competitive stroke mechanics.",
    ],
  },
  {
    id: "n-5",
    type: "circular",
    category: "Admissions",
    circularNumber: "CIR-2027-031 (Demo)",
    title: "Annual Merit Scholarship Program: Application Guidelines & Criteria",
    date: "September 05, 2027",
    author: "Academic Scholarship Board (Demo Persona)",
    department: "Directorate of Academics",
    priority: "Advisory",
    summary:
      "Sample guidelines for high-achieving Grade 9 and Grade 11 candidates applying for the EduNova Founder's Merit Fellowship for the 2027–28 academic cycle.",
    body: [
      "The EduNova Governing Council announces the launch of the Founder's Academic & Innovation Fellowship for incoming secondary and senior secondary students.",
      "Fellowships cover up to 50% of annual tuition and provide dedicated laboratory mentorship for scholars demonstrating exceptional aptitude in quantitative sciences, linguistic arts, or performing arts.",
      "Eligible candidates are invited to submit their academic transcripts, letters of recommendation, and a personal statement by November 30, 2027.",
    ],
  },
  {
    id: "n-6",
    type: "article",
    category: "Campus Bulletins",
    title: "EduNova Symphony Orchestra Commences Fall Rehearsal Season",
    date: "August 29, 2027",
    author: "Music Department",
    department: "Performing Arts Faculty",
    image: "/images/home/event-symphony.jpg",
    summary:
      "Artistic updates reporting that student instrumentalists have commenced rehearsals for the annual Winter Gala repertoire.",
    body: [
      "The EduNova Performing Arts Centre resonated with rich harmonies as student musicians gathered for the inaugural rehearsal of the fall term.",
      "Under the baton of resident music directors, the orchestra will rehearse compositions by classical masters alongside contemporary arrangements.",
      "Reserved family seating for the December Winter Gala will be announced next month.",
    ],
  },
];

const categoryTabs = [
  "All Updates",
  "Official Circulars",
  "Academic News",
  "Campus Bulletins",
  "Admissions",
];

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState("All Updates");
  const [activeType, setActiveType] = useState<"all" | "circular" | "article">("all");
  const [selectedItem, setSelectedItem] = useState<NewsItem | null>(null);

  // Accessible focus restoration management
  const triggerRef = useRef<HTMLElement | null>(null);
  const modalCloseBtnRef = useRef<HTMLButtonElement | null>(null);

  const handleOpenItem = (item: NewsItem, e: React.MouseEvent) => {
    triggerRef.current = e.currentTarget as HTMLElement;
    setSelectedItem(item);
  };

  const handleCloseModal = () => {
    setSelectedItem(null);
    if (triggerRef.current) {
      triggerRef.current.focus();
    }
  };

  useEffect(() => {
    if (selectedItem) {
      modalCloseBtnRef.current?.focus();
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          handleCloseModal();
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      return () => {
        window.removeEventListener("keydown", handleKeyDown);
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [selectedItem]);

  const filteredNews = newsData.filter((item) => {
    const matchesCategory =
      activeCategory === "All Updates" ? true : item.category === activeCategory;
    const matchesType =
      activeType === "all" ? true : item.type === activeType;
    return matchesCategory && matchesType;
  });

  return (
    <div className="bg-white">
      {/* 1. Page Hero */}
      <PageHero
        badge="Official Communications & Stories"
        title="School News, Circulars & Announcements"
        description="Stay connected with institutional advisories, administrative circulars, campus triumphs, and community developments from EduNova International School."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Campus Life", href: "/news" },
          { label: "News & Notices" },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button asChild variant="gold" size="sm" className="font-bold text-xs uppercase tracking-wider">
            <Link href="/admissions">Admissions Overview</Link>
          </Button>
          <Button asChild variant="outline" size="sm" className="bg-navy-900/60 border-white/20 text-white hover:bg-navy-800 text-xs">
            <Link href="/events">Upcoming Events</Link>
          </Button>
        </div>
      </PageHero>

      {/* 2. Filter Navigation Strip */}
      <section className="py-10 bg-ivory border-b border-border/60">
        <ContentContainer>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-border/60">
            {/* Type selector: All, Circulars, News Articles */}
            <div className="flex items-center gap-2 p-1.5 bg-white rounded-xl border border-border/80 w-fit">
              <button
                type="button"
                onClick={() => setActiveType("all")}
                className={cn(
                  "px-3.5 py-1.5 rounded-lg text-xs font-bold font-manrope transition-all cursor-pointer",
                  activeType === "all"
                    ? "bg-navy-950 text-white shadow-xs"
                    : "text-charcoal/80 hover:text-navy-900 hover:bg-ivory"
                )}
              >
                All Releases ({newsData.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveType("circular")}
                className={cn(
                  "px-3.5 py-1.5 rounded-lg text-xs font-bold font-manrope transition-all cursor-pointer",
                  activeType === "circular"
                    ? "bg-navy-950 text-white shadow-xs"
                    : "text-charcoal/80 hover:text-navy-900 hover:bg-ivory"
                )}
              >
                Circulars ({newsData.filter((i) => i.type === "circular").length})
              </button>
              <button
                type="button"
                onClick={() => setActiveType("article")}
                className={cn(
                  "px-3.5 py-1.5 rounded-lg text-xs font-bold font-manrope transition-all cursor-pointer",
                  activeType === "article"
                    ? "bg-navy-950 text-white shadow-xs"
                    : "text-charcoal/80 hover:text-navy-900 hover:bg-ivory"
                )}
              >
                Campus News ({newsData.filter((i) => i.type === "article").length})
              </button>
            </div>

            <div className="text-xs font-manrope text-charcoal/70">
              Showing <span className="font-bold text-navy-900">{filteredNews.length}</span> publications
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-6">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-900 pr-2 font-manrope">
              <Filter className="h-3.5 w-3.5 text-gold-600" />
              <span>Category:</span>
            </div>
            {categoryTabs.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "px-3.5 py-1.5 rounded-full text-xs font-bold font-manrope transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500",
                    isActive
                      ? "bg-gold-500 text-navy-950 shadow-xs font-extrabold"
                      : "bg-white text-charcoal/80 border border-border/80 hover:bg-gold-500/10 hover:border-gold-500/30"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </ContentContainer>
      </section>

      {/* 3. News & Circulars List */}
      <section className="py-14 sm:py-20 bg-white border-b border-border/60">
        <ContentContainer>
          {filteredNews.length === 0 ? (
            <EmptyState
              title="No Publications Found"
              description={`There are currently no items matching the filter "${activeCategory}".`}
              action={
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setActiveCategory("All Updates");
                    setActiveType("all");
                  }}
                  className="font-bold text-xs"
                >
                  Reset Filters
                </Button>
              }
            />
          ) : (
            <div className="space-y-6">
              {filteredNews.map((item) => (
                <article
                  key={item.id}
                  className="bg-white rounded-2xl border border-border/80 shadow-xs hover:shadow-lg hover:border-gold-500/40 transition-all duration-200 p-5 sm:p-7 flex flex-col md:flex-row gap-6 items-start justify-between group"
                >
                  {/* Left Column: Icon/Thumb & Content */}
                  <div className="flex gap-4 sm:gap-6 flex-1 items-start">
                    {/* Thumbnail or Circular Icon */}
                    {item.type === "article" && item.image ? (
                      <div className="relative w-24 h-24 sm:w-32 sm:h-28 rounded-xl overflow-hidden shrink-0 bg-navy-950 border border-border/60">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="(max-width: 640px) 96px, 128px"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    ) : (
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-navy-900/5 text-navy-900 flex items-center justify-center shrink-0 border border-navy-900/10 group-hover:bg-gold-500/10 group-hover:text-gold-600 transition-colors">
                        <FileText className="h-6 w-6" />
                      </div>
                    )}

                    {/* Metadata & Title */}
                    <div className="space-y-2 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        {item.circularNumber && (
                          <span className="font-mono text-[10px] font-bold text-navy-950 bg-navy-950/10 px-2 py-0.5 rounded border border-navy-950/20">
                            {item.circularNumber}
                          </span>
                        )}
                        <span className="text-[10px] font-bold uppercase tracking-wider text-gold-600 font-manrope">
                          {item.category}
                        </span>
                        {item.priority && (
                          <span
                            className={cn(
                              "text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full font-manrope",
                              item.priority === "High Priority"
                                ? "bg-red-50 text-red-700 border border-red-200"
                                : "bg-blue-50 text-blue-700 border border-blue-200"
                            )}
                          >
                            {item.priority}
                          </span>
                        )}
                        <span className="text-xs text-charcoal/60 font-manrope">
                          • {item.date}
                        </span>
                      </div>

                      <h3 className="font-playfair text-lg sm:text-xl font-bold text-navy-900 group-hover:text-gold-600 transition-colors leading-snug">
                        {item.title}
                      </h3>

                      <p className="text-xs text-charcoal/70 font-manrope line-clamp-2 leading-relaxed">
                        {item.summary}
                      </p>

                      <div className="text-[11px] text-charcoal/60 font-manrope pt-1 flex items-center gap-2">
                        <span className="font-medium text-navy-900">{item.department}</span>
                        <span>|</span>
                        <span>Signatory Persona: {item.author}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Action Button */}
                  <div className="self-end md:self-center shrink-0">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={(e) => handleOpenItem(item, e)}
                      className="border-gold-500/60 text-navy-900 hover:bg-gold-500/10 text-xs font-bold cursor-pointer"
                    >
                      <span>Read Publication</span>
                      <ChevronRight className="h-3.5 w-3.5 ml-1" />
                    </Button>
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
                Institutional Circular & Bulletin Notice
              </span>
              <p className="text-amber-900/90 leading-relaxed">
                All bulletins, circular reference numbers (e.g. CIR-2027), publication dates, and administrative personas displayed on this page are illustrative demonstration content designed for system verification. Official school circulars and authenticated parent notices will be published via the secure administrative portal upon term inauguration.
              </p>
            </div>
          </div>
        </ContentContainer>
      </section>

      {/* 4. Publication Reader Dialog Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="publication-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-navy-950/80 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={handleCloseModal}
        >
          <div
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-border/80 overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="relative p-6 sm:p-8 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950 text-white">
              <button
                ref={modalCloseBtnRef}
                type="button"
                onClick={handleCloseModal}
                aria-label="Close reader"
                className="absolute top-5 right-5 h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-wrap items-center gap-2 mb-2">
                {selectedItem.circularNumber && (
                  <span className="font-mono text-xs font-bold text-gold-300 bg-gold-500/20 px-2.5 py-0.5 rounded border border-gold-500/40">
                    {selectedItem.circularNumber} • Demo Identifier
                  </span>
                )}
                <Badge variant="gold" className="text-[10px] uppercase font-bold tracking-wider">
                  {selectedItem.category}
                </Badge>
              </div>

              <h3 id="publication-modal-title" className="font-playfair text-xl sm:text-2xl font-bold leading-tight pr-6 text-white drop-shadow-xs">
                {selectedItem.title}
              </h3>
            </div>

            {/* Modal Body Scrollable */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm font-manrope">
              {/* Publication Details Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 bg-ivory p-4 rounded-2xl border border-border/60 text-xs text-navy-900">
                <div>
                  <span className="text-[10px] text-charcoal/60 uppercase block font-bold">Publication Date</span>
                  <span className="font-semibold">{selectedItem.date}</span>
                </div>
                <div>
                  <span className="text-[10px] text-charcoal/60 uppercase block font-bold">Issuing Department</span>
                  <span className="font-semibold">{selectedItem.department}</span>
                </div>
                <div>
                  <span className="text-[10px] text-charcoal/60 uppercase block font-bold">Signatory Persona</span>
                  <span className="font-semibold">{selectedItem.author}</span>
                </div>
                <div>
                  <span className="text-[10px] text-charcoal/60 uppercase block font-bold">Document Status</span>
                  <span className="font-semibold">Illustrative Demo Record</span>
                </div>
              </div>

              {/* Publication Full Body */}
              <div className="space-y-4 text-charcoal/80 leading-relaxed text-xs sm:text-sm">
                {selectedItem.body.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Formal Endorsement / Signature Block */}
              <div className="pt-6 border-t border-border/60 flex items-center justify-between text-xs font-manrope text-charcoal/70">
                <div>
                  <span className="block font-bold text-navy-900">{selectedItem.author}</span>
                  <span className="block text-[11px] text-charcoal/60">{selectedItem.department} (Illustrative Office)</span>
                  <span className="block text-[10px] text-charcoal/50">EduNova International School Prototype</span>
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-amber-800 bg-amber-50 px-2.5 py-1 rounded border border-amber-200 font-semibold">
                    <ShieldAlert className="h-3.5 w-3.5 text-amber-700" />
                    Illustrative Demo Record
                  </span>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 sm:p-6 bg-ivory border-t border-border/60 flex items-center justify-between">
              <Button
                variant="outline"
                size="sm"
                onClick={handleCloseModal}
                className="text-xs font-bold"
              >
                Close Reader
              </Button>
              <Button asChild variant="gold" size="sm" className="text-xs font-bold">
                <Link href="/admissions">Admissions Enquiry</Link>
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* 5. Admission CTA */}
      <div className="py-8 bg-white">
        <ContentContainer>
          <AdmissionCTA
            title="Join the EduNova Community"
            subtitle="Admissions for the 2027–28 academic session are now open. Experience academic distinction and holistic student development."
          />
        </ContentContainer>
      </div>
    </div>
  );
}