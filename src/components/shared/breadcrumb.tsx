import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
  theme?: "light" | "dark";
}

export function Breadcrumb({ items, className, theme = "light" }: BreadcrumbProps) {
  const isDark = theme === "dark";

  return (
    <nav
      aria-label="Breadcrumb"
      className={cn("flex items-center space-x-1.5 text-xs sm:text-sm font-manrope", className)}
    >
      <Link
        href="/"
        className={cn(
          "flex items-center gap-1 transition-colors hover:text-gold-500",
          isDark ? "text-white/70" : "text-charcoal/60"
        )}
      >
        <Home className="h-3.5 w-3.5" />
        <span className="sr-only">Home</span>
      </Link>

      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <React.Fragment key={index}>
            <ChevronRight
              className={cn(
                "h-3.5 w-3.5 shrink-0",
                isDark ? "text-white/40" : "text-charcoal/40"
              )}
            />
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className={cn(
                  "transition-colors hover:text-gold-500 truncate max-w-[150px] sm:max-w-xs",
                  isDark ? "text-white/70" : "text-charcoal/70"
                )}
              >
                {item.label}
              </Link>
            ) : (
              <span
                className={cn(
                  "font-semibold truncate max-w-[150px] sm:max-w-xs",
                  isDark ? "text-gold-400" : "text-navy-900"
                )}
                aria-current={isLast ? "page" : undefined}
              >
                {item.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
