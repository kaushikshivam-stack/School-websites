import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  tagline?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  tagline,
  title,
  subtitle,
  align = "center",
  theme = "light",
  className,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        "flex flex-col space-y-3 mb-10 sm:mb-14",
        isCenter ? "items-center text-center max-w-2xl mx-auto" : "items-start text-left max-w-3xl",
        className
      )}
    >
      {tagline && (
        <div className="flex items-center gap-2">
          <span className="h-px w-6 bg-gold-500 inline-block" />
          <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-gold-600 font-manrope">
            {tagline}
          </span>
          {isCenter && <span className="h-px w-6 bg-gold-500 inline-block" />}
        </div>
      )}

      <h2
        className={cn(
          "font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight",
          isDark ? "text-white" : "text-navy-900"
        )}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={cn(
            "text-base sm:text-lg font-manrope leading-relaxed",
            isDark ? "text-white/80" : "text-charcoal/75"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
