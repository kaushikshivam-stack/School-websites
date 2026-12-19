import React from "react";
import { cn } from "@/lib/utils";
import { LoadingState } from "@/components/shared/loading-state";
import { EmptyState } from "@/components/shared/empty-state";

interface DataTableProps {
  title?: string;
  subtitle?: string;
  actions?: React.ReactNode;
  filterSlot?: React.ReactNode;
  children: React.ReactNode;
  isLoading?: boolean;
  isEmpty?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  pagination?: React.ReactNode;
  className?: string;
}

export function DataTable({
  title,
  subtitle,
  actions,
  filterSlot,
  children,
  isLoading,
  isEmpty,
  emptyTitle = "No records found",
  emptyDescription = "There are no records to display matching your criteria.",
  pagination,
  className,
}: DataTableProps) {
  return (
    <div className={cn("rounded-xl border border-border bg-white shadow-xs overflow-hidden", className)}>
      {/* Header & Actions Bar */}
      {(title || actions || filterSlot) && (
        <div className="p-5 border-b border-border/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-ivory/30">
          <div>
            {title && (
              <h3 className="font-playfair text-xl font-bold text-navy-900 leading-tight">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="text-xs sm:text-sm text-charcoal/60 font-manrope mt-0.5">
                {subtitle}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {filterSlot}
            {actions}
          </div>
        </div>
      )}

      {/* Main Content / Table Body */}
      {isLoading ? (
        <LoadingState message="Loading records..." />
      ) : isEmpty ? (
        <div className="p-8">
          <EmptyState title={emptyTitle} description={emptyDescription} />
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm font-manrope">
            {children}
          </table>
        </div>
      )}

      {/* Pagination Footer */}
      {pagination && (
        <div className="p-4 border-t border-border/80 bg-ivory/20 flex items-center justify-between">
          {pagination}
        </div>
      )}
    </div>
  );
}
