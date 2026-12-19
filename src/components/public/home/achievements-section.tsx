import React from "react";
import Link from "next/link";
import { Trophy, ArrowRight, Medal, Star, Sparkles } from "lucide-react";
import { ContentContainer } from "@/components/shared/content-container";
import { Button } from "@/components/ui/button";
import { EditorialMetricCard } from "@/components/ui/luxury-cards";

export function AchievementsSection() {
  const achievements = [
    {
      category: "SCHOLASTIC DISTINCTION",
      title: "Academic Rigor & Olympiad Inquiry",
      narrative:
        "Student cohorts celebrated for analytical problem-solving, bilingual literary synthesis, and empirical science research papers presented at youth colloquia.",
      milestone: "Regional Olympiad Honors",
      icon: <Trophy className="w-4 h-4 text-gold-600" />,
    },
    {
      category: "APPLIED SCIENCE",
      title: "Robotics & Autonomous Prototyping",
      narrative:
        "Senior engineering teams commended for automated environmental sensor models, microcontroller architecture, and student-designed robotics solutions.",
      milestone: "National STEM Commendation",
      icon: <Sparkles className="w-4 h-4 text-gold-600" />,
    },
    {
      category: "GLOBAL CITIZENSHIP",
      title: "Diplomatic Discourse & MUN Honors",
      narrative:
        "Student delegates recognized for articulate multilateral negotiation, collaborative policy drafting, and crisis resolution in regional Model United Nations conferences.",
      milestone: "Outstanding Delegation Citation",
      icon: <Star className="w-4 h-4 text-gold-600" />,
    },
    {
      category: "ARTISTIC & ATHLETIC MASTERY",
      title: "Symphonic Music & Aquatic Leadership",
      narrative:
        "Inter-collegiate accolades earned across competitive track and field meets, aquatic sprint relays, and classical instrumental orchestral performances.",
      milestone: "Inter-School Arts & Sports Laurel",
      icon: <Medal className="w-4 h-4 text-gold-600" />,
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
                CHAPTER IX // STUDENT PURSUITS & HONORS
              </span>
            </div>
            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-950 tracking-tight leading-tight">
              Pillars of Excellence & Accolades
            </h2>
            <p className="text-sm sm:text-base text-charcoal/75 font-manrope leading-relaxed">
              Qualitative milestones and student honors demonstrating intellectual depth, creative vision, and leadership across academic and co-curricular domains.
            </p>
          </div>

          <Button asChild variant="outlineGold" size="default" className="shrink-0 self-start md:self-end">
            <Link href="/achievements" className="flex items-center gap-2">
              <span>View All Honors</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* 4-Column Qualitative Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-6">
          {achievements.map((item) => (
            <EditorialMetricCard
              key={item.title}
              variant="light"
              category={item.category}
              title={item.title}
              narrative={item.narrative}
              milestone={item.milestone}
              icon={item.icon}
              isDemonstration={true}
              className="bg-white border-gold-500/25 hover:border-gold-500/60"
            />
          ))}
        </div>
      </ContentContainer>
    </section>
  );
}
