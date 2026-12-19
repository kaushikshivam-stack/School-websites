"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, X, ChevronRight } from "lucide-react";
import { ContentContainer } from "@/components/shared/content-container";

interface AnnouncementBarProps {
  message?: string;
  badge?: string;
  linkText?: string;
  linkHref?: string;
}

export function AnnouncementBar({
  message = "Admissions Open for Academic Session 2027–28 — Nursery to Grade XII",
  badge = "Admissions Open",
  linkText = "Apply Online",
  linkHref = "/apply",
}: AnnouncementBarProps) {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) return null;

  return (
    <aside
      aria-label="Announcement"
      className="relative z-50 bg-navy-950 text-white border-b border-navy-800/80 py-2 px-2.5 sm:px-4 transition-all duration-300"
    >
      <ContentContainer className="flex items-center justify-between text-xs sm:text-sm font-manrope">
        <div className="flex items-center gap-1.5 sm:gap-2.5 mx-auto overflow-hidden text-center sm:text-left justify-center pr-1 sm:pr-0 min-w-0">
          <span className="hidden md:inline-flex items-center gap-1 rounded-full bg-gold-500/20 px-2 py-0.5 text-[10px] sm:text-xs font-semibold text-gold-400 border border-gold-500/30 shrink-0">
            <Sparkles className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-gold-400" />
            <span>{badge}</span>
          </span>
          <p className="min-w-0 text-white/90 text-[11px] sm:text-xs md:text-sm font-medium">
            <span className="hidden md:inline">{message}</span>
            <span className="hidden sm:inline md:hidden">Session 2027–28 • Admissions Open</span>
            <span className="sm:hidden">Admissions 2027–28</span>
          </p>
          {linkHref && (
            <Link
              href={linkHref}
              className="inline-flex items-center gap-0.5 sm:gap-1 font-bold text-gold-400 hover:text-gold-300 hover:underline shrink-0 text-[11px] sm:text-xs md:text-sm transition-colors ml-1"
            >
              <span>{linkText}</span>
              <ChevronRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            </Link>
          )}
        </div>

        <button
          onClick={() => setIsOpen(false)}
          className="text-white/60 hover:text-white transition-colors p-1 rounded-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-500 shrink-0 ml-1"
          aria-label="Dismiss announcement"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </ContentContainer>
    </aside>
  );
}
