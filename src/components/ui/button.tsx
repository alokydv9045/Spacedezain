import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 cursor-pointer active:scale-[0.98]",
  {
    variants: {
      variant: {
        brass:
          "bg-[var(--accent-brass)] text-white hover:bg-[var(--accent-brass-hover)] shadow-sm",
        charcoal:
          "bg-[var(--bg-charcoal)] text-[var(--text-on-dark)] hover:bg-[var(--bg-charcoal-soft)] shadow-sm",
        outline:
          "border border-[var(--border-stone)] bg-transparent text-[var(--text-charcoal)] hover:bg-[var(--bg-stone)]",
        ghost:
          "text-[var(--text-charcoal)] hover:bg-[var(--bg-stone)]",
        whatsapp:
          "bg-[var(--accent-whatsapp)] text-white hover:brightness-95 shadow-sm",
        rainbow:
          "btn-rainbow-border text-white shadow-md",
      },
      size: {
        default: "h-11 px-5 py-2.5",
        sm: "h-9 px-3.5 text-xs",
        lg: "h-12 px-7 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "brass",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
