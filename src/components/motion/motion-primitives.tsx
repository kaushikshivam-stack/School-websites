"use client";

import React, { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Phase 03.3 Luxury Motion System Tokens
 * Standard easing: cubic-bezier(0.22, 1, 0.36, 1)
 */
export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;
export const CAMERA_EASE = [0.45, 0.05, 0.55, 0.95] as const;
export const STANDARD_DURATION = 0.35; // 350ms

// ==========================================
// 1. Editorial Headline Reveal
// ==========================================
interface EditorialHeadlineRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "h1" | "h2" | "h3" | "div" | "span";
}

export function EditorialHeadlineReveal({
  children,
  delay = 0,
  className,
  as = "div",
}: EditorialHeadlineRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const Component = motion[as] || motion.div;

  if (shouldReduceMotion) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <Component
      initial={{ opacity: 0.92, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay,
        ease: LUXURY_EASE,
      }}
      className={className}
    >
      {children}
    </Component>
  );
}

// ==========================================
// 2. Section Entrance (Robust Semantic Container)
// ==========================================
interface SectionEntranceProps {
  children: React.ReactNode;
  id?: string;
  delay?: number;
  className?: string;
}

export function SectionEntrance({
  children,
  id,
  className,
}: SectionEntranceProps) {
  // Always render visible semantic <section> to prevent accidental hiding,
  // ensure optimal SEO, eliminate CLS, and guarantee reliable visual capture.
  return (
    <section id={id} className={className}>
      {children}
    </section>
  );
}

// ==========================================
// 3. Image Reveal
// ==========================================
interface ImageRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function ImageReveal({
  children,
  className,
}: ImageRevealProps) {
  return <div className={cn("overflow-hidden", className)}>{children}</div>;
}

// ==========================================
// 4. Staggered Card Grid (Robust Semantic Grid)
// ==========================================
interface StaggeredCardGridProps {
  children: React.ReactNode;
  className?: string;
}

export function StaggeredCardGrid({ children, className }: StaggeredCardGridProps) {
  // Always render visible, non-blocking semantic <div> grid for 100% reliable visual rendering
  return <div className={className}>{children}</div>;
}

export function StaggeredCardItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}

// ==========================================
// 5. Card Hover Lift
// ==========================================
interface CardHoverLiftProps {
  children: React.ReactNode;
  className?: string;
}

export function CardHoverLift({ children, className }: CardHoverLiftProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      whileHover={{ y: -4, transition: { duration: 0.25, ease: LUXURY_EASE } }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ==========================================
// 6. Subtle Magnetic Microinteraction
// ==========================================
interface MagneticWrapperProps {
  children: React.ReactNode;
  className?: string;
  maxOffset?: number; // max pixels offset, defaults to subtle 4px
}

export function MagneticWrapper({
  children,
  className,
  maxOffset = 4,
}: MagneticWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = ((clientX - (left + width / 2)) / (width / 2)) * maxOffset;
    const y = ((clientY - (top + height / 2)) / (height / 2)) * maxOffset;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 350, damping: 25, mass: 0.5 }}
      className={cn("inline-block", className)}
    >
      {children}
    </motion.div>
  );
}
