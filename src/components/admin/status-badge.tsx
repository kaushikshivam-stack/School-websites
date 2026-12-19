import React from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type AdmissionStatus =
  | "submitted"
  | "under_review"
  | "documents_required"
  | "approved"
  | "rejected";

export type PublishStatus = "published" | "draft" | "archived";

export type AdminRole = "super_admin" | "content_editor" | "admission_staff";

interface StatusBadgeProps {
  status: AdmissionStatus | PublishStatus | AdminRole | string;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const normalized = status.toLowerCase();

  switch (normalized) {
    // Admission Statuses
    case "submitted":
      return (
        <Badge
          variant="outline"
          className={cn("bg-sky-50 text-sky-800 border-sky-300 font-medium", className)}
        >
          Submitted
        </Badge>
      );
    case "under_review":
      return (
        <Badge
          variant="outline"
          className={cn("bg-amber-50 text-amber-800 border-amber-300 font-medium", className)}
        >
          Under Review
        </Badge>
      );
    case "documents_required":
      return (
        <Badge
          variant="outline"
          className={cn("bg-purple-50 text-purple-800 border-purple-300 font-medium", className)}
        >
          Documents Required
        </Badge>
      );
    case "approved":
      return (
        <Badge
          variant="success"
          className={cn("bg-emerald-50 text-emerald-800 border-emerald-300 font-semibold", className)}
        >
          Approved
        </Badge>
      );
    case "rejected":
      return (
        <Badge
          variant="destructive"
          className={cn("bg-rose-50 text-rose-800 border-rose-300 font-medium", className)}
        >
          Rejected
        </Badge>
      );

    // Publication Statuses
    case "published":
      return (
        <Badge
          variant="success"
          className={cn("bg-emerald-50 text-emerald-800 border-emerald-300 font-medium", className)}
        >
          Published
        </Badge>
      );
    case "draft":
      return (
        <Badge
          variant="outline"
          className={cn("bg-slate-50 text-slate-700 border-slate-300 font-medium", className)}
        >
          Draft
        </Badge>
      );
    case "archived":
      return (
        <Badge
          variant="outline"
          className={cn("bg-zinc-100 text-zinc-600 border-zinc-300 font-medium", className)}
        >
          Archived
        </Badge>
      );

    // Admin Roles
    case "super_admin":
      return (
        <Badge
          variant="gold"
          className={cn("bg-gold-50 text-gold-800 border-gold-400 font-bold", className)}
        >
          Super Admin
        </Badge>
      );
    case "content_editor":
      return (
        <Badge
          variant="outline"
          className={cn("bg-indigo-50 text-indigo-800 border-indigo-300 font-medium", className)}
        >
          Content Editor
        </Badge>
      );
    case "admission_staff":
      return (
        <Badge
          variant="outline"
          className={cn("bg-teal-50 text-teal-800 border-teal-300 font-medium", className)}
        >
          Admission Staff
        </Badge>
      );

    // Default Fallback
    default:
      return (
        <Badge variant="outline" className={className}>
          {status}
        </Badge>
      );
  }
}
