"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full border text-sm font-medium whitespace-nowrap transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(201,168,76,0.5)] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "border-[var(--color-gold)] bg-[linear-gradient(135deg,#e8c97a_0%,#c9a84c_48%,#8a6a1f_100%)] text-[#0A0E1A] shadow-[0_18px_40px_rgba(201,168,76,0.2)] hover:-translate-y-0.5",
        secondary:
          "border-[rgba(201,168,76,0.45)] bg-transparent text-[var(--color-text)] hover:bg-[rgba(201,168,76,0.08)]",
        ghost:
          "border-transparent bg-transparent text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-white/5",
        success:
          "border-[rgba(46,204,113,0.35)] bg-[rgba(46,204,113,0.14)] text-[var(--color-success)] hover:bg-[rgba(46,204,113,0.2)]",
        danger:
          "border-[rgba(231,76,60,0.35)] bg-[rgba(231,76,60,0.14)] text-[var(--color-rejected)] hover:bg-[rgba(231,76,60,0.2)]",
      },
      size: {
        sm: "h-10 px-4",
        md: "h-12 px-6",
        lg: "h-14 px-7 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, children, ...props }, ref) => {
    if (asChild && React.isValidElement(children)) {
      const child = children as React.ReactElement<{ className?: string }>;
      return React.cloneElement(
        child,
        {
          className: cn(buttonVariants({ variant, size }), child.props.className, className),
        },
      );
    }

    return (
      <button ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props}>
        {children}
      </button>
    );
  },
);

Button.displayName = "Button";
