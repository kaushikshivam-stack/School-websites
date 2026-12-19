import React from "react";
import { cn } from "@/lib/utils";

interface LoadingStateProps {
  message?: string;
  className?: string;
}

export function LoadingState({
  message = "Loading...",
  className,
}: LoadingStateProps) {
  return (
    <div
      className={cn(
        "flex min-h-[220px] flex-col items-center justify-center p-8 space-y-4",
        className
      )}
      role="status"
      aria-live="polite"
    >
      <div className="relative h-12 w-12">
        <div className="absolute inset-0 rounded-full border-3 border-navy-900/15" />
        <div className="absolute inset-0 animate-spin rounded-full border-3 border-gold-500 border-t-transparent" />
      </div>
      <p className="text-sm font-manrope font-medium text-charcoal/70">
        {message}
      </p>
    </div>
  );
}
