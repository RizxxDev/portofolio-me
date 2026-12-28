import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[10px] text-[14px] font-medium transition-[background-color,border-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        solid:
          "bg-[#fafafa] text-[#09090b] hover:bg-[#e4e4e7] active:scale-[0.98]",
        ghost:
          "border border-white/[0.09] bg-[#1a1a1f] text-[#fafafa] shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] hover:border-white/[0.18] hover:bg-[#232329] active:scale-[0.98]",
        outlineGallery:
          "border border-white/[0.12] bg-transparent text-[var(--g-fg)] hover:border-white/[0.22] hover:bg-[#1a1a1f] active:scale-[0.98]",
      },
      size: {
        default: "h-11 px-5 text-[14px]",
        sm: "h-9 rounded-[8px] px-4 text-[14px]",
        icon: "h-10 w-10 rounded-[8px] p-0",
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
