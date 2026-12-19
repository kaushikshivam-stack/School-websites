"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FAQItem {
  question: string;
  answer: string;
  category?: string;
}

interface AdmissionFAQProps {
  items: FAQItem[];
  className?: string;
}

export function AdmissionFAQ({ items, className }: AdmissionFAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className={cn("space-y-4 max-w-3xl mx-auto", className)}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={index}
            className="rounded-2xl border border-border/80 bg-white shadow-xs overflow-hidden transition-all duration-200 hover:border-gold-500/40"
          >
            <button
              type="button"
              onClick={() => toggleItem(index)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between p-5 sm:p-6 text-left font-manrope font-semibold text-navy-900 hover:text-gold-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500/50"
            >
              <span className="text-sm sm:text-base pr-4 font-bold">
                {item.question}
              </span>
              <span
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ivory text-navy-900 border border-border/60 transition-transform duration-300",
                  isOpen && "rotate-180 bg-gold-500/20 text-gold-700 border-gold-500/30"
                )}
              >
                <ChevronDown className="h-4 w-4" />
              </span>
            </button>

            {isOpen && (
              <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-1 text-xs sm:text-sm text-charcoal/80 font-manrope leading-relaxed border-t border-border/40">
                <p>{item.answer}</p>
                {item.category && (
                  <span className="inline-block mt-3 text-[10px] uppercase font-bold tracking-wider text-gold-700 bg-gold-500/10 px-2 py-0.5 rounded">
                    Category: {item.category}
                  </span>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
