import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/helpers";
import { ArrowRight } from "lucide-react";
import { ButtonHTMLAttributes, forwardRef } from "react";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold text-xl cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
  {
    variants: {
      variant: {
        primary: "bg-orange-600 text-white hover:bg-orange-600/80",
        light: "bg-background text-primary hover:bg-background/80",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        outlinePrimary:
          "bg-transparent border border-primary text-primary hover:bg-primary/10",
        outlineSecondary:
          "bg-transparent border border-secondary text-secondary hover:bg-secondary/10",
      },
      size: {
        default: "px-5 py-2 text-xl",
        sm: "px-4 py-1.5 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  icon?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, icon, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      >
        {children}
        {icon && <ArrowRight className="w-5 h-5" />}
      </button>
    );
  },
);
Button.displayName = "Button";
