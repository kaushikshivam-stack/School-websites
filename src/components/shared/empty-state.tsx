import React from "react";
import { LucideIcon, FolderSearch } from "lucide-react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  icon: Icon = FolderSearch,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex min-h-[260px] flex-col items-center justify-center rounded-xl border border-dashed border-border bg-ivory/50 p-8 text-center",
        className
      )}
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-navy-900/5 text-navy-900 mb-4">
        <Icon className="h-7 w-7 text-navy-900" />
      </div>
      <h3 className="font-playfair text-xl font-bold text-navy-900 mb-2">
        {title}
      </h3>
      <p className="max-w-md text-sm text-charcoal/70 font-manrope leading-relaxed mb-6">
        {description}
      </p>
      {action && <div>{action}</div>}
    </div>
  );
}
