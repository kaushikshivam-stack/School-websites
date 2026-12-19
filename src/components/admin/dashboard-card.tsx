import React from "react";
import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface DashboardCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: string;
    isPositive?: boolean;
  };
  className?: string;
}

export function DashboardCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  className,
}: DashboardCardProps) {
  return (
    <Card className={cn("hover:border-gold-500/40 transition-all duration-200", className)}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold tracking-wide uppercase text-charcoal/60 font-manrope">
            {title}
          </p>
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900/5 text-navy-900">
            <Icon className="h-5 w-5 text-navy-900" />
          </div>
        </div>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="font-playfair text-3xl font-bold text-navy-900">
            {value}
          </span>
          {trend && (
            <span
              className={cn(
                "text-xs font-semibold font-manrope",
                trend.isPositive ? "text-emerald-700" : "text-rose-700"
              )}
            >
              {trend.value}
            </span>
          )}
        </div>

        {subtitle && (
          <p className="mt-1 text-xs text-charcoal/60 font-manrope">
            {subtitle}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
