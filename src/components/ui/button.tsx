import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex max-w-full items-center justify-center gap-2 whitespace-normal sm:whitespace-nowrap text-center leading-tight rounded-xl text-sm font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 cursor-pointer active:scale-[0.98] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // Primary button on light surfaces: white text on plum
        primary:
          "bg-[var(--plum-700)] text-white hover:bg-[var(--plum-900)] shadow-sm",
        // Button on plum sections: dark text on gold
        gold:
          "bg-[var(--gold-500)] text-[var(--plum-900)] hover:bg-[var(--gold-300)] shadow-sm",
        // Deep plum secondary dark button
        plumDark:
          "bg-[var(--plum-900)] text-white hover:bg-[var(--plum-700)] shadow-sm",
        // Subtle plum-tinted surface button
        plumTint:
          "bg-[var(--plum-50)] text-[var(--plum-700)] border border-[var(--plum-100)] hover:bg-[var(--plum-100)]",
        outline:
          "border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:bg-[var(--plum-50)] hover:border-[var(--plum-300)]",
        ghost:
          "text-[var(--text)] hover:bg-[var(--plum-50)]",
        whatsapp:
          "bg-[var(--accent-whatsapp)] text-white hover:brightness-95 shadow-sm",
      },
      size: {
        default: "min-h-11 px-5 py-2.5",
        sm: "min-h-9 px-3.5 py-2 text-xs",
        lg: "min-h-12 px-5 sm:px-7 py-2.5 text-sm sm:text-base",
        icon: "h-10 w-10 shrink-0",
      },
    },
    defaultVariants: {
      variant: "primary",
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
