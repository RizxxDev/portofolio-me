import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[8px] text-[14px] font-medium transition-[background-color,border-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        solid:
          "bg-[#efece6] text-[#111110] hover:bg-[#ded9ce] active:scale-[0.98]",
        ghost:
          "border border-[rgba(239,236,230,0.12)] bg-[#181816] text-[#efece6] hover:border-[rgba(239,236,230,0.24)] hover:bg-[#22211e] active:scale-[0.98]",
        outlineGallery:
          "border border-[rgba(239,236,230,0.16)] bg-transparent text-[var(--g-fg)] hover:border-[rgba(239,236,230,0.28)] hover:bg-[#181816] active:scale-[0.98]",
      },
      size: {
        default: "h-11 px-5 text-[14px]",
        sm: "h-9 px-4 text-[14px]",
        icon: "h-10 w-10 p-0",
      },
    },
    defaultVariants: {
      variant: "solid",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
);
Button.displayName = "Button";

export { Button, buttonVariants };
