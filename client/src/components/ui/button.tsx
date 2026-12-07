import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "cyan" | "cream" | "danger";
  size?: "sm" | "md" | "lg" | "icon";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    const variantClasses = {
      primary:
        "bg-brand-terracotta text-brand-cream-light font-semibold hover:bg-brand-terracotta-hover shadow-terracotta-glow active:scale-[0.98] transition-all duration-200",
      cream:
        "bg-brand-cream text-brand-slate-900 font-bold hover:bg-white shadow-cream-glow active:scale-[0.98] transition-all duration-200",
      secondary:
        "bg-obsidian-surface text-brand-cream-light border border-obsidian-border hover:border-brand-terracotta/50 hover:bg-obsidian-hover active:scale-[0.98] transition-all duration-200",
      outline:
        "border border-brand-terracotta/70 text-brand-cream-light hover:text-brand-terracotta hover:bg-brand-terracotta/10 active:scale-[0.98] transition-all duration-200",
      cyan:
        "bg-brand-cream text-brand-slate-900 font-semibold hover:bg-white shadow-cream-glow active:scale-[0.98] transition-all duration-200",
      ghost:
        "text-cyber-muted hover:text-brand-cream-light hover:bg-obsidian-surface/60 active:scale-[0.98] transition-all duration-200",
      danger:
        "bg-red-500/15 text-red-400 border border-red-500/30 hover:bg-red-500/25 transition-all duration-200",
    };

    const sizeClasses = {
      sm: "h-8 px-3 text-xs rounded-md",
      md: "h-10 px-4 py-2 text-sm rounded-lg",
      lg: "h-12 px-6 text-base rounded-xl font-medium",
      icon: "h-10 w-10 p-2 rounded-lg flex items-center justify-center",
    };

    return (
      <Comp
        className={cn(
          "inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer disabled:pointer-events-none disabled:opacity-50 select-none",
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
