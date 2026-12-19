import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { ContentContainer } from "@/components/shared/content-container";
import { Button } from "@/components/ui/button";

export function NewsSection() {
  const notices = [
    {
      title: "Admission Guidelines 2027–28: Interactive Campus Tours & Registration",
      date: "Feb 10, 2027",
      category: "Admissions Circular",
      summary:
        "Comprehensive briefing regarding prospective enrollment protocols, student interaction schedules, and guided architectural campus tours for families.",
    },
    {
      title: "EduNova Inaugurates Modern Computational & Robotics Research Wing",
      date: "Jan 28, 2027",
      category: "Campus Milestone",
      summary:
        "State-of-the-art facility equipped with automated sensor calibration stations, microcontroller development suites, and student innovation incubators.",
    },
    {
      title: "Parent-Teacher Collaborative Learning Review — Term II Colloquium",
      date: "Jan 15, 2027",
      category: "Academic Notice",
      summary:
        "Structured individual conferences between parents and faculty mentors to review student analytical milestones, personal growth, and co-curricular pursuits.",
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-ivory border-b border-gold-500/20 relative">
      <ContentContainer>
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="w-6 h-px bg-gold-600" />
              <span className="text-xs font-mono uppercase tracking-widest text-gold-700 font-bold">
                CHAPTER XI // DISPATCHES & CIRCULARS
              </span>
            </div>
            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-950 tracking-tight leading-tight">
              Official Bulletins & Academic Notices
            </h2>
            <p className="text-sm sm:text-base text-charcoal/75 font-manrope leading-relaxed">
              Timely updates, institutional announcements, and administrative circulars for our student, parent, and faculty community.
            </p>
          </div>

          <Button asChild variant="outlineGold" size="default" className="shrink-0 self-start md:self-end">
            <Link href="/news" className="flex items-center gap-2">
              <span>View All Circulars</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* 3-Column Editorial Notices */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {notices.map((n) => (
            <div
              key={n.title}
              className="group relative flex flex-col justify-between rounded-xl p-7 bg-white border border-gold-500/25 hover:border-gold-500/60 shadow-sm hover:shadow-luxury transition-all duration-300 hover:-translate-y-1"
            >
              {/* Top Gold Accent Hairline */}
              <div className="absolute top-0 left-6 right-6 h-0.5 bg-gradient-to-r from-transparent via-gold-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="space-y-4">
                {/* Meta: Category & Date */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-gold-700 bg-gold-50 border border-gold-300/60 px-3 py-1 rounded-full">
                    {n.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-charcoal/60 font-mono">
                    <Calendar className="h-3.5 w-3.5 text-gold-600" />
                    <span>{n.date}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-playfair text-lg sm:text-xl font-bold text-navy-950 leading-snug group-hover:text-gold-700 transition-colors">
                  <Link href="/news">{n.title}</Link>
                </h3>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-charcoal/75 font-manrope leading-relaxed line-clamp-3">
                  {n.summary}
                </p>
              </div>

              {/* Footer */}
              <div className="pt-5 border-t border-border/60 mt-6 flex items-center justify-between">
                <Link
                  href="/news"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-950 hover:text-gold-700 transition-colors uppercase tracking-wider font-mono"
                >
                  <span>Read Full Notice</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>

                <span className="text-[10px] font-mono text-charcoal/40 uppercase tracking-widest">
                  Illustrative Notice
                </span>
              </div>
            </div>
          ))}
        </div>
      </ContentContainer>
    </section>
  );
}
