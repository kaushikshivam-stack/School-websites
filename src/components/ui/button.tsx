import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] cursor-pointer",
  {
    variants: {
      variant: {
        // 1. Primary Button: Midnight Navy with Gold hover border/glow
        default:
          "bg-navy-900 text-white shadow-sm hover:bg-navy-800 hover:shadow-luxury border border-navy-900 hover:border-gold-500/50 transition-luxury",
        primary:
          "bg-navy-900 text-white shadow-sm hover:bg-navy-800 hover:shadow-luxury border border-navy-900 hover:border-gold-500/50 transition-luxury",
        navy:
          "bg-navy-900 text-white shadow-sm hover:bg-navy-800 hover:shadow-luxury border border-navy-900 hover:border-gold-500/50 transition-luxury",
        
        // 2. Secondary Button: Warm Ivory background with Navy text
        secondary:
          "bg-ivory text-navy-900 border border-ivory-300 hover:bg-ivory-200 hover:text-navy-950 shadow-xs transition-luxury",
        
        // 3. Outline Button: Navy border on light surface
        outline:
          "border border-navy-800/20 bg-transparent text-navy-900 hover:bg-navy-900/5 hover:border-navy-900 transition-luxury",
        outlineGold:
          "border border-gold-500/60 bg-transparent text-navy-900 dark:text-white hover:bg-gold-500/10 hover:border-gold-500 hover:text-gold-600 transition-luxury",
        
        // 4. Gold / Luxury Accent Button (Champagne Gold Primary CTA)
        gold:
          "bg-gold-500 text-navy-950 font-bold hover:bg-gold-400 shadow-sm hover:shadow-luxury border border-gold-600/30 transition-luxury",
        
        // 5. Frosted Glass CTA
        frosted:
          "bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-gold-500 hover:text-navy-950 hover:border-gold-500 shadow-sm transition-luxury",
        
        // 6. Minimal Editorial Text Link
        editorial:
          "text-navy-900 hover:text-gold-600 p-0 h-auto font-serif italic text-base underline-offset-4 hover:underline transition-colors duration-200",
        
        // 7. Destructive Button
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-xs",
        
        // 8. Ghost Button
        ghost:
          "text-navy-900 hover:bg-navy-900/10 hover:text-navy-950 transition-luxury",
        
        // 9. Link Button
        link:
          "text-navy-900 underline-offset-4 hover:underline hover:text-gold-600 p-0 h-auto font-medium transition-colors",
      },
      size: {
        default: "h-11 px-5 py-2.5",
        sm: "h-9 rounded-md px-3.5 text-xs",
        lg: "h-13 rounded-md px-7 text-base font-semibold",
        icon: "h-10 w-10",
        pill: "h-11 px-6 py-2.5 rounded-full text-sm",
        pillSm: "h-8 px-4 py-1.5 rounded-full text-xs",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  isLoading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, isLoading = false, children, disabled, ...props }, ref) => {
    if (asChild) {
      return (
        <Slot
          className={cn(buttonVariants({ variant, size, className }))}
          ref={ref}
          {...props}
        >
          {children}
        </Slot>
      );
    }

    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin text-current" aria-hidden="true" />}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
