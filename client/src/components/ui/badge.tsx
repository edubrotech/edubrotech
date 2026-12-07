import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "emerald" | "terracotta" | "cyan" | "cream" | "mint" | "amber" | "slate" | "outline";
}

function Badge({
  className,
  variant = "terracotta",
  ...props
}: BadgeProps) {
  const variantStyles = {
    emerald:
      "bg-brand-terracotta/15 text-brand-terracotta border-brand-terracotta/30 border",
    terracotta:
      "bg-brand-terracotta/15 text-brand-terracotta border-brand-terracotta/30 border",
    cyan:
      "bg-brand-cream/15 text-brand-cream border-brand-cream/30 border",
    cream:
      "bg-brand-cream/15 text-brand-cream border-brand-cream/30 border",
    mint:
      "bg-brand-amber/15 text-brand-amber border-brand-amber/30 border",
    amber:
      "bg-brand-amber/15 text-brand-amber border-brand-amber/30 border",
    slate:
      "bg-obsidian-surface text-cyber-muted border-obsidian-border border",
    outline:
      "bg-transparent text-brand-cream-light border-obsidian-borderLight border",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-mono font-medium transition-colors",
        variantStyles[variant],
        className
      )}
      {...props}
    />
  );
}

export { Badge };
