"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import { ContentContainer } from "@/components/shared/content-container";
import { Button } from "@/components/ui/button";
import { SectionEntrance } from "@/components/motion/motion-primitives";

export function PrincipalSection() {
  return (
    <SectionEntrance className="py-20 sm:py-28 bg-ivory border-b border-gold-500/20 relative overflow-hidden">
      <ContentContainer>
        <div className="rounded-3xl bg-white border border-gold-500/30 p-8 sm:p-12 lg:p-16 shadow-luxury relative overflow-hidden">
          {/* Subtle Background Watermark */}
          <div className="absolute top-6 right-8 text-gold-500/10 pointer-events-none">
            <Quote className="h-36 sm:h-48 w-36 sm:w-48" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center relative z-10">
            {/* Principal Portrait (4 cols) */}
            <div className="lg:col-span-4 flex flex-col items-center sm:items-start text-center sm:text-left">
              <div className="relative w-52 h-64 sm:w-64 sm:h-80 rounded-2xl overflow-hidden shadow-luxury border-2 border-gold-500/40 bg-navy-950">
                <Image
                  src="/images/home/principal-portrait.jpg"
                  alt="Dr. Evelyn Vance, Academic Director & Head of School at EduNova International School"
                  fill
                  sizes="(max-width: 768px) 100vw, 30vw"
                  className="object-cover object-top transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div className="mt-5 space-y-1">
                <h4 className="font-playfair text-xl sm:text-2xl font-bold text-navy-950 leading-tight">
                  Dr. Evelyn Vance
                </h4>
                <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-gold-600 font-manrope">
                  Academic Director & Head of School
                </p>
                <p className="text-[10px] font-mono text-charcoal/50 pt-0.5">
                  DEMO ACADEMIC LEADERSHIP PERSONA • ILLUSTRATIVE PROFILE
                </p>
              </div>
            </div>

            {/* Message Excerpt (8 cols) */}
            <div className="lg:col-span-8 space-y-5 sm:space-y-6">
              <div className="flex items-center gap-2">
                <span className="font-playfair italic font-bold text-gold-600 text-sm tracking-wider">
                  EDITORIAL //
                </span>
                <span className="text-xs font-mono font-bold tracking-widest uppercase text-navy-900/70">
                  FROM THE PRINCIPAL&apos;S DESK
                </span>
              </div>

              <h3 className="font-playfair text-2xl sm:text-3xl lg:text-4xl font-bold text-navy-950 leading-snug">
                &ldquo;We do not merely educate students for examinations; we prepare visionary leaders for life.&rdquo;
              </h3>

              <div className="space-y-4 text-sm sm:text-base text-charcoal/80 font-manrope leading-relaxed">
                <p>
                  Welcome to EduNova International School. In an era transformed by computational acceleration
                  and global interconnection, our mission is to provide an educational space that balances
                  uncompromising intellectual rigor with enduring human values.
                </p>
                <p>
                  Here, scholarship is not measured solely by examination percentages, but by the depth
                  of a student&apos;s analytical curiosity, their resilience in solving complex challenges,
                  and their capacity to lead with empathy and moral clarity.
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-gold-500/20">
                <div className="font-serif italic text-navy-900 font-bold text-lg">
                  Evelyn Vance, Ph.D.
                </div>
                <Button asChild variant="outlineGold" size="default">
                  <Link href="/principal-message" className="flex items-center gap-2">
                    <span>Read Complete Welcome Address</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </ContentContainer>
    </SectionEntrance>
  );
}
