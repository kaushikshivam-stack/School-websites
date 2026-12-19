import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold tracking-wide transition-colors font-manrope",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-navy-900 text-white shadow-xs",
        secondary:
          "border-ivory-300 bg-ivory text-navy-900",
        gold:
          "border-gold-500/30 bg-gold-50 text-gold-700 font-bold",
        outline:
          "text-navy-900 border-navy-900/20 bg-transparent",
        success:
          "border-emerald-200 bg-emerald-50 text-emerald-800",
        warning:
          "border-amber-200 bg-amber-50 text-amber-800",
        destructive:
          "border-rose-200 bg-rose-50 text-rose-800",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
