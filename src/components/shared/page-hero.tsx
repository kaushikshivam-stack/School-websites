import React from "react";
import { ContentContainer } from "./content-container";
import { Breadcrumb, type BreadcrumbItem } from "./breadcrumb";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  badge?: string;
  title: string;
  description?: string;
  breadcrumbs: BreadcrumbItem[];
  className?: string;
  children?: React.ReactNode;
}

export function PageHero({
  badge,
  title,
  description,
  breadcrumbs,
  className,
  children,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 py-16 sm:py-24 text-white",
        className
      )}
    >
      {/* Decorative Gold Accent Lines */}
      <div className="absolute inset-0 pointer-events-none opacity-10 overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full border border-gold-500/30 blur-2xl" />
        <div className="absolute -bottom-20 left-0 w-72 sm:w-80 h-72 sm:h-80 rounded-full border border-gold-500/20 blur-xl" />
      </div>

      <ContentContainer className="relative z-10">
        <div className="max-w-3xl space-y-4">
          <Breadcrumb items={breadcrumbs} theme="dark" className="mb-6" />

          {badge && (
            <Badge
              variant="gold"
              className="bg-gold-500/10 text-gold-400 border-gold-500/30 px-3.5 py-1 text-xs uppercase tracking-wider"
            >
              {badge}
            </Badge>
          )}

          <h1 className="font-playfair text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.15]">
            {title}
          </h1>

          {description && (
            <p className="text-base sm:text-xl text-white/80 font-manrope font-normal leading-relaxed pt-2">
              {description}
            </p>
          )}

          {children && <div className="pt-4">{children}</div>}
        </div>
      </ContentContainer>
    </section>
  );
}
