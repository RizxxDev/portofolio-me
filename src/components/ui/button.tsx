import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-[15px] font-medium transition-all duration-200 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        solid:
          "bg-white text-[#09090b] hover:bg-[#e4e4e7] hover:scale-[1.03] active:scale-[0.98]",
        ghost:
          "border border-white/10 bg-white/[0.05] text-white hover:bg-white/[0.12]",
        outlineGallery:
          "border border-[color-mix(in_srgb,var(--g-fg)_20%,transparent)] bg-transparent text-[var(--g-fg)] hover:bg-[color-mix(in_srgb,var(--g-fg)_8%,transparent)]",
      },
      size: {
        default: "px-[26px] py-[14px]",
        sm: "px-[18px] py-[10px] text-[14px]",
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
