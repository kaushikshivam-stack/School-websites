"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkles, CheckCircle2 } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

// =========================================================================
// A. EDITORIAL LUXURY CARD
// =========================================================================
export interface EditorialLuxuryCardProps {
  chapter?: string; // Roman numeral e.g. "I", "II", "III"
  kicker?: string;
  title: string;
  description: string;
  tags?: string[];
  actionText?: string;
  actionHref?: string;
  theme?: "navy" | "ivory";
  className?: string;
  children?: React.ReactNode;
}

export function EditorialLuxuryCard({
  chapter,
  kicker,
  title,
  description,
  tags,
  actionText,
  actionHref,
  theme = "navy",
  className,
  children,
}: EditorialLuxuryCardProps) {
  const isIvory = theme === "ivory";

  return (
    <div
      className={cn(
        "group relative flex flex-col justify-between rounded-xl p-7 sm:p-8 transition-all duration-300",
        "border shadow-sm hover:shadow-luxury hover:-translate-y-1",
        isIvory
          ? "bg-ivory border-gold-500/30 text-charcoal"
          : "bg-navy-900 border-gold-500/25 text-white",
        className
      )}
    >
      {/* Top Gold Foil Accent Bar on Hover */}
      <div className="absolute top-0 left-8 right-8 h-0.5 bg-gradient-to-r from-transparent via-gold-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div>
        {/* Header: Roman Numeral & Kicker */}
        <div className="flex items-center justify-between gap-4 mb-4">
          {chapter && (
            <span
              className={cn(
                "font-playfair italic font-bold text-2xl tracking-widest",
                isIvory ? "text-gold-600" : "text-gold-400"
              )}
            >
              {chapter}
            </span>
          )}
          {kicker && (
            <span
              className={cn(
                "text-xs font-mono uppercase tracking-widest font-semibold",
                isIvory ? "text-charcoal/60" : "text-gold-300/80"
              )}
            >
              {kicker}
            </span>
          )}
        </div>

        {/* Title */}
        <h3
          className={cn(
            "font-playfair text-xl sm:text-2xl font-bold leading-snug tracking-tight mb-3 transition-colors duration-200",
            isIvory
              ? "text-navy-950 group-hover:text-navy-800"
              : "text-white group-hover:text-gold-300"
          )}
        >
          {title}
        </h3>

        {/* Narrative Description */}
        <p
          className={cn(
            "text-sm font-manrope leading-relaxed mb-6",
            isIvory ? "text-charcoal/75" : "text-white/75"
          )}
        >
          {description}
        </p>

        {children}

        {/* Optional Tag Pills */}
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {tags.map((tag, idx) => (
              <span
                key={idx}
                className={cn(
                  "text-xs px-2.5 py-1 rounded-full border font-mono tracking-wide",
                  isIvory
                    ? "bg-white/80 text-navy-900 border-gold-500/20"
                    : "bg-navy-800/80 text-white/90 border-gold-500/20"
                )}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Footer CTA Link */}
      {actionText && (
        <div className="pt-4 border-t border-gold-500/20 mt-auto">
          {actionHref ? (
            <Link
              href={actionHref}
              className={cn(
                "inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider transition-colors duration-200 group-hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded",
                isIvory ? "text-navy-900 hover:text-gold-600" : "text-gold-400 hover:text-gold-300"
              )}
            >
              <span>{actionText}</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          ) : (
            <span
              className={cn(
                "inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider",
                isIvory ? "text-navy-900" : "text-gold-400"
              )}
            >
              <span>{actionText}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          )}
        </div>
      )}
    </div>
  );
}

// =========================================================================
// B. CINEMATIC IMAGE CARD
// =========================================================================
export interface CinematicImageCardProps {
  src: string;
  alt: string;
  title: string;
  category?: string;
  caption?: string;
  aspectRatio?: "video" | "square" | "portrait" | "wide";
  goldBorder?: boolean;
  href?: string;
  className?: string;
}

export function CinematicImageCard({
  src,
  alt,
  title,
  category,
  caption,
  aspectRatio = "video",
  goldBorder = true,
  href,
  className,
}: CinematicImageCardProps) {
  const aspectClasses = {
    video: "aspect-[16/9]",
    square: "aspect-square",
    portrait: "aspect-[4/5]",
    wide: "aspect-[21/9]",
  }[aspectRatio];

  const content = (
    <div
      className={cn(
        "group relative overflow-hidden rounded-xl bg-navy-950 transition-all duration-300",
        goldBorder && "border border-gold-500/35 shadow-sm hover:shadow-luxury hover:border-gold-500/60",
        aspectClasses,
        className
      )}
    >
      {/* Background Image with Zoom on Hover */}
      <div className="absolute inset-0">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
        />
      </div>

      {/* Cinematic Vignette Gradient Overlay for WCAG AA Contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/40 to-transparent transition-opacity duration-300 group-hover:opacity-90" />

      {/* Decorative Gold Corner Hairline */}
      <div className="absolute top-4 right-4 w-6 h-6 border-t border-r border-gold-400/40 pointer-events-none transition-all duration-300 group-hover:w-8 group-hover:h-8 group-hover:border-gold-400" />

      {/* Text Content */}
      <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end text-white">
        {category && (
          <div className="flex items-center gap-2 mb-2">
            <span className="w-4 h-px bg-gold-400" />
            <span className="text-xs font-mono uppercase tracking-widest text-gold-300 font-semibold">
              {category}
            </span>
          </div>
        )}

        <h3 className="font-playfair text-xl sm:text-2xl font-bold leading-tight mb-2 text-white group-hover:text-gold-200 transition-colors">
          {title}
        </h3>

        {caption && (
          <p className="text-xs sm:text-sm text-white/80 line-clamp-2 font-manrope leading-relaxed">
            {caption}
          </p>
        )}
      </div>
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded-xl">
        {content}
      </Link>
    );
  }

  return content;
}

// =========================================================================
// C. GLASSMORPHIC PERSPECTIVE CARD (Interactive 3D Tilt)
// =========================================================================
export interface GlassmorphicPerspectiveCardProps {
  title: string;
  badge?: string;
  description: string;
  icon?: React.ReactNode;
  specs?: { label: string; value: string }[];
  enableTilt?: boolean;
  maxTilt?: number; // max tilt degrees (default: 8)
  href?: string;
  className?: string;
  children?: React.ReactNode;
}

export function GlassmorphicPerspectiveCard({
  title,
  badge,
  description,
  icon,
  specs,
  enableTilt = true,
  maxTilt = 8,
  href,
  className,
  children,
}: GlassmorphicPerspectiveCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [canHover, setCanHover] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    // Check if device supports true hover/mouse pointers
    setCanHover(window.matchMedia("(hover: hover)").matches);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableTilt || shouldReduceMotion || !canHover || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -maxTilt;
    const rotateY = ((x - centerX) / centerX) * maxTilt;

    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseEnter = () => {
    if (canHover && !shouldReduceMotion) setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  const cardStyle =
    enableTilt && !shouldReduceMotion && canHover
      ? {
          transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: isHovered ? "transform 0.1s ease-out" : "transform 0.4s ease-luxury",
        }
      : undefined;

  const inner = (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={cardStyle}
      className={cn(
        "group relative rounded-xl p-7 sm:p-8 text-white transition-all duration-300",
        "bg-navy-900/85 backdrop-blur-md border border-gold-500/30",
        "shadow-luxury hover:border-gold-500/60 hover:shadow-gold-glow",
        className
      )}
    >
      {/* Subtle Gold Rim Highlight */}
      <div className="absolute -inset-px rounded-xl border border-gold-400/20 pointer-events-none group-hover:border-gold-400/50 transition-colors" />

      {/* Top Row: Icon & Badge */}
      <div className="flex items-center justify-between mb-5">
        <div className="w-10 h-10 rounded-lg bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400">
          {icon || <Sparkles className="w-5 h-5" />}
        </div>
        {badge && (
          <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-navy-800 text-gold-300 border border-gold-500/30 uppercase tracking-wider">
            {badge}
          </span>
        )}
      </div>

      {/* Title */}
      <h3 className="font-playfair text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-gold-300 transition-colors">
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm font-manrope text-white/75 leading-relaxed mb-6">
        {description}
      </p>

      {/* Qualitative Technical Specs */}
      {specs && specs.length > 0 && (
        <ul className="space-y-2.5 border-t border-gold-500/20 pt-4 mb-4">
          {specs.map((item, idx) => (
            <li key={idx} className="flex items-center justify-between text-xs font-mono">
              <span className="text-white/60">{item.label}</span>
              <span className="text-gold-300 font-semibold">{item.value}</span>
            </li>
          ))}
        </ul>
      )}

      {children}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded-xl">
        {inner}
      </Link>
    );
  }

  return inner;
}

// =========================================================================
// D. EDITORIAL INFORMATION / METRIC CARD (Qualitative Focus)
// =========================================================================
export interface EditorialMetricCardProps {
  category?: string;
  title: string;
  narrative: string;
  milestone?: string;
  icon?: React.ReactNode;
  isDemonstration?: boolean;
  variant?: "light" | "dark";
  className?: string;
}

export function EditorialMetricCard({
  category = "CURRICULAR PILLAR",
  title,
  narrative,
  milestone,
  icon,
  isDemonstration = true,
  variant = "light",
  className,
}: EditorialMetricCardProps) {
  const isDark = variant === "dark" || Boolean(className && (className.includes("bg-navy") || className.includes("bg-[#10243A]")));

  return (
    <div
      className={cn(
        "relative flex flex-col justify-between rounded-xl p-6 sm:p-7 transition-all duration-300",
        isDark
          ? "bg-[#10243A] border border-[#C6A15B]/30 text-white shadow-luxury hover:border-[#C6A15B]/60"
          : "bg-white border border-border/80 text-navy-950 shadow-sm hover:border-gold-500/40",
        "hover:shadow-luxury hover:-translate-y-0.5",
        className
      )}
    >
      <div>
        {/* Top Kicker & Category */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span
            className={cn(
              "text-xs font-mono uppercase tracking-widest font-bold",
              isDark ? "text-[#D4B476]" : "text-gold-600"
            )}
          >
            {category}
          </span>
          {icon ? (
            <div className={isDark ? "text-[#D4B476]" : "text-navy-900"}>{icon}</div>
          ) : (
            <CheckCircle2 className={cn("w-4 h-4", isDark ? "text-[#D4B476]" : "text-gold-500")} />
          )}
        </div>

        {/* Title */}
        <h3
          className={cn(
            "font-playfair text-xl sm:text-2xl font-bold mb-2.5 leading-snug",
            isDark ? "text-[#FFFFFF]" : "text-navy-950"
          )}
        >
          {title}
        </h3>

        {/* Qualitative Narrative */}
        <p
          className={cn(
            "text-xs sm:text-sm font-manrope leading-relaxed mb-4",
            isDark ? "text-[#F8F6F0]" : "text-charcoal/75"
          )}
        >
          {narrative}
        </p>
      </div>

      {/* Footer Milestone & Demo Disclaimer */}
      <div
        className={cn(
          "pt-3.5 border-t",
          isDark ? "border-[#C6A15B]/20" : "border-border/60"
        )}
      >
        {milestone && (
          <div
            className={cn(
              "text-xs font-mono font-semibold mb-1.5 flex items-center gap-1.5",
              isDark ? "text-[#E6CA85]" : "text-navy-900"
            )}
          >
            <span className={cn("w-1.5 h-1.5 rounded-full shrink-0", isDark ? "bg-[#D4B476]" : "bg-gold-500")} />
            <span>{milestone}</span>
          </div>
        )}
        {isDemonstration && (
          <span
            className={cn(
              "inline-block text-[10px] sm:text-[11px] font-mono uppercase tracking-wider",
              isDark ? "text-[#A0AAB5]" : "text-muted-grey"
            )}
          >
            Demonstration Qualitative Benchmark
          </span>
        )}
      </div>
    </div>
  );
}
