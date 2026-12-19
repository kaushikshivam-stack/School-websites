import React from "react";
import Link from "next/link";
import { ArrowRight, PhoneCall, Sparkles } from "lucide-react";
import { ContentContainer } from "@/components/shared/content-container";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface AdmissionCTAProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

export function AdmissionCTA({
  title = "Begin Your Child's Journey at EduNova",
  subtitle = "Discover an international educational environment that nurtures intellectual curiosity, ethical character, and lifelong leadership.",
  className,
}: AdmissionCTAProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950 text-white py-18 sm:py-24 my-10 sm:my-14 rounded-2xl shadow-luxury gold-double-border",
        className
      )}
    >
      {/* Decorative Glow Elements */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-gold-500/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-navy-800/40 blur-3xl pointer-events-none" />

      {/* Decorative Corner Hairlines */}
      <div className="absolute top-4 left-4 w-6 h-6 border-t border-l border-gold-400/50 pointer-events-none" />
      <div className="absolute bottom-4 right-4 w-6 h-6 border-b border-r border-gold-400/50 pointer-events-none" />

      <ContentContainer className="relative z-10 text-center max-w-4xl mx-auto space-y-6">
        {/* Kicker Pill */}
        <div className="inline-flex items-center gap-2 rounded-full bg-gold-500/15 px-4 py-1.5 text-xs font-mono font-semibold uppercase tracking-widest text-gold-300 border border-gold-500/35 backdrop-blur-xs">
          <Sparkles className="h-3.5 w-3.5 text-gold-400" />
          <span>Admissions Open // Academic Session 2027–2028</span>
        </div>

        {/* Headline */}
        <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
          {title}
        </h2>

        {/* Narrative Subtitle */}
        <p className="text-base sm:text-lg text-white/80 font-manrope font-normal leading-relaxed max-w-2xl mx-auto">
          {subtitle}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-3">
          <Button
            asChild
            variant="gold"
            size="lg"
            className="w-full sm:w-auto text-xs font-mono uppercase tracking-widest font-bold shadow-lg h-12 px-8"
          >
            <Link href="/apply" className="flex items-center gap-2">
              <span>Apply for Admission</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>

          <Button
            asChild
            variant="frosted"
            size="lg"
            className="w-full sm:w-auto text-xs font-mono uppercase tracking-widest font-semibold h-12 px-7"
          >
            <Link href="/contact" className="flex items-center gap-2">
              <PhoneCall className="h-4 w-4 text-gold-400" />
              <span>Contact Admissions Desk</span>
            </Link>
          </Button>
        </div>

        {/* Micro-Disclaimer */}
        <div className="pt-3">
          <span className="text-[10px] font-mono uppercase tracking-widest text-white/40">
            Institutional Demonstration Project // Admissions Desk Inquiry Prototype
          </span>
        </div>
      </ContentContainer>
    </section>
  );
}
