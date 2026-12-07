"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Terminal,
  Menu,
  X,
  Sparkles,
  BookOpen,
  Cpu,
  Video,
  Calendar,
  Briefcase,
} from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { ConsultationModal } from "@/components/ui/consultation-modal";

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [isConsultModalOpen, setIsConsultModalOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/", icon: Terminal },
    { label: "Learning Center", href: "/learning-center", icon: BookOpen },
    { label: "AI Explorer", href: "/ai-explorer", icon: Cpu, isNew: true },
    { label: "Experience", href: "/#experience", icon: Briefcase },
    { label: "Speaking", href: "/#speaking", icon: Calendar },
    { label: "Video Hub", href: "/#videos", icon: Video },
  ];

  return (
    <>
      <header
        role="banner"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-brand-slate-900/90 backdrop-blur-md border-b border-brand-slate-700/80 py-3 shadow-glass"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo Brand matching edubrotech.jpg */}
          <Logo href="/" size="md" badgeText="AI // LAB" />

          {/* Desktop Navigation */}
          <nav
            role="navigation"
            aria-label="Main Navigation"
            className="hidden md:flex items-center gap-1 bg-brand-slate-850/80 border border-brand-slate-700/80 px-4 py-1.5 rounded-full backdrop-blur-md shadow-sm"
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-all flex items-center gap-1.5 ${
                    isActive
                      ? "text-brand-cream bg-brand-terracotta/20 font-semibold border border-brand-terracotta/40 shadow-sm"
                      : "text-brand-slate-300 hover:text-brand-cream hover:bg-brand-slate-750/70"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                  {link.isNew && (
                    <span className="flex h-1.5 w-1.5 relative" aria-hidden="true">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-terracotta opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-brand-terracotta"></span>
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              asChild
              className="text-xs border-brand-slate-600 text-brand-cream hover:text-brand-terracotta hover:border-brand-terracotta/60"
            >
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                Resume (PDF)
              </a>
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setIsConsultModalOpen(true)}
              className="text-xs shadow-terracotta-glow"
              aria-label="Book 1:1 Technical Advisory"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-cream" />
              Book Advisory
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <Button
              variant="primary"
              size="sm"
              onClick={() => setIsConsultModalOpen(true)}
              className="text-xs h-8 px-2.5 shadow-terracotta-glow"
              aria-label="Book Consultation"
            >
              Book
            </Button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-brand-slate-300 hover:text-brand-cream bg-brand-slate-800 border border-brand-slate-700 transition-colors"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="md:hidden border-b border-brand-slate-700 bg-brand-slate-950/95 backdrop-blur-xl px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top-4"
          >
            <ul className="space-y-1 list-none p-0 m-0">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = pathname === link.href;
                return (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between p-3 rounded-lg text-sm font-medium transition-all ${
                        isActive
                          ? "bg-brand-terracotta/15 text-brand-cream border border-brand-terracotta/30"
                          : "text-brand-slate-200 hover:bg-brand-slate-850 hover:text-brand-cream"
                      }`}
                      aria-current={isActive ? "page" : undefined}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-4 h-4 text-brand-terracotta" />
                        <span>{link.label}</span>
                      </div>
                      {link.isNew && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-brand-amber/15 text-brand-amber border border-brand-amber/30">
                          SANDBOX
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="pt-2">
              <Button
                variant="primary"
                className="w-full justify-center shadow-terracotta-glow"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsConsultModalOpen(true);
                }}
              >
                <Sparkles className="w-4 h-4 text-brand-cream" />
                Book 1:1 Consultation
              </Button>
            </div>
          </nav>
        )}
      </header>

      {/* Consultation Modal */}
      <ConsultationModal
        isOpen={isConsultModalOpen}
        onClose={() => setIsConsultModalOpen(false)}
      />
    </>
  );
}
