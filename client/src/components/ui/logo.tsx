"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  showText?: boolean;
  showBadge?: boolean;
  href?: string;
  badgeText?: string;
}

/**
 * EduBroTech Brand Icon (Vector recreation of the official logo mark)
 * Features the signature terracotta dual capsule petals and cream dot.
 */
export function LogoMark({ className, size = 32 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0 transition-transform duration-300", className)}
      aria-hidden="true"
    >
      {/* Background container with rounded corners */}
      <rect width="120" height="120" rx="26" fill="#131E2B" />
      <rect width="118" height="118" x="1" y="1" rx="25" stroke="#263B54" strokeWidth="2" strokeOpacity="0.8" />
      
      {/* Left Terracotta Lozenge / Capsule */}
      <path
        d="M49 22C41.82 22 36 28.5 36 38.5V70.5C36 82.5 42.5 94 49 94C55.5 94 62 82.5 62 70.5V38.5C62 28.5 56.18 22 49 22Z"
        fill="#D34A32"
      />
      
      {/* Right Top Dot (Warm Cream) */}
      <circle cx="84" cy="30" r="10" fill="#F6EEDA" />
      
      {/* Right Bottom Terracotta Droplet / Capsule */}
      <path
        d="M84 48C76.27 48 70 56.5 70 69C70 82 76.5 94 84 94C91.5 94 98 82 98 69C98 56.5 91.73 48 84 48Z"
        fill="#D34A32"
      />
    </svg>
  );
}

export function Logo({
  className,
  size = "md",
  showText = true,
  showBadge = true,
  href,
  badgeText = "AI // LAB",
}: LogoProps) {
  const sizeMap = {
    sm: { icon: 28, text: "text-base", badge: "text-[9px] px-1.5 py-0.2" },
    md: { icon: 36, text: "text-lg", badge: "text-[10px] px-1.5 py-0.5" },
    lg: { icon: 44, text: "text-2xl", badge: "text-[11px] px-2 py-0.5" },
    xl: { icon: 54, text: "text-3xl", badge: "text-xs px-2.5 py-1" },
  };

  const currentSize = sizeMap[size];

  const content = (
    <div className={cn("inline-flex items-center gap-2.5 group cursor-pointer", className)}>
      <div className="relative group-hover:scale-105 group-hover:shadow-terracotta-glow rounded-2xl transition-all duration-300">
        <LogoMark size={currentSize.icon} />
      </div>

      {showText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span
              className={cn(
                "font-heading font-extrabold tracking-tight text-brand-cream-light group-hover:text-brand-cream transition-colors",
                currentSize.text
              )}
            >
              edubro<span className="text-brand-terracotta">tech</span>
            </span>
            {showBadge && (
              <span
                className={cn(
                  "uppercase font-mono rounded bg-brand-terracotta/15 text-brand-terracotta border border-brand-terracotta/30 tracking-wider font-semibold",
                  currentSize.badge
                )}
              >
                {badgeText}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} aria-label="EduBroTech Home">
        {content}
      </Link>
    );
  }

  return content;
}
