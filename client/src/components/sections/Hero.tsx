"use client";

import * as React from "react";
import {
  Sparkles,
  ArrowRight,
  FileText,
  Terminal,
  MapPin,
  Mail,
  Phone,
  Briefcase,
} from "lucide-react";
import { LinkedinIcon } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { ConsultationModal } from "@/components/ui/consultation-modal";

const roles = [
  "Engineering Manager | Technical Lead",
  "Backend & Distributed Systems Architect",
  "Agentic AI & Event-Driven Specialist",
  "10+ Years Delivering High-Scale SaaS",
];

export function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = React.useState(0);
  const [currentText, setCurrentText] = React.useState("");
  const [isDeleting, setIsDeleting] = React.useState(false);
  const [isConsultOpen, setIsConsultOpen] = React.useState(false);

  // Typewriter effect
  React.useEffect(() => {
    const fullText = roles[currentRoleIndex];
    const typingSpeed = isDeleting ? 35 : 75;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText === fullText) {
          setTimeout(() => setIsDeleting(true), 1900);
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText === "") {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex]);

  return (
    <>
      <section
        id="hero"
        aria-labelledby="hero-heading"
        className="relative pt-10 pb-16 md:pt-16 md:pb-24 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Heading, Typewriter, CTAs */}
            <div className="lg:col-span-7 space-y-7">
              {/* Status Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-slate-850/90 border border-brand-terracotta/40 text-brand-cream-light text-xs font-mono backdrop-blur-md shadow-terracotta-glow">
                <span className="flex h-2 w-2 relative" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-terracotta opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-terracotta"></span>
                </span>
                <span className="text-brand-terracotta font-semibold">AVAILABLE</span>
                <span className="text-brand-slate-500">|</span>
                <span className="text-brand-slate-300">Engineering Leadership &amp; Backend Advisory</span>
              </div>

              {/* Main Heading */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono uppercase tracking-widest text-brand-amber font-semibold bg-brand-amber/15 px-2.5 py-0.5 rounded-md border border-brand-amber/30">
                    Lead Portfolio
                  </span>
                  <span className="text-xs font-mono text-brand-slate-400">Delhi, India • Open to Global Leadership</span>
                </div>

                <h1
                  id="hero-heading"
                  className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-brand-cream-light tracking-tight leading-[1.1]"
                >
                  Rakesh Singh Bajetha <br />
                  <span className="text-gradient-terracotta">Engineering Manager</span> <br />
                  &amp; Backend Architect.
                </h1>

                {/* Animated Role Switcher */}
                <div
                  className="h-9 flex items-center font-mono text-base sm:text-lg text-brand-cream font-medium"
                  aria-live="polite"
                  aria-label={`Role: ${currentText}`}
                >
                  <span className="text-brand-terracotta font-bold mr-2" aria-hidden="true">&gt;</span>
                  <span>{currentText}</span>
                  <span className="w-2.5 h-5 ml-1 bg-brand-terracotta animate-pulse inline-block" aria-hidden="true" />
                </div>
              </div>

              {/* Body description */}
              <p className="text-base sm:text-lg text-brand-slate-300 leading-relaxed max-w-xl">
                10+ years delivering scalable SaaS and digital platforms across E-Commerce, Cybersecurity, PropTech, and Hospitality. Leading squads of 10–15 engineers, architecting event-driven microservices handling 2M+ runtime concurrency, and integrating production Agentic AI workflows.
              </p>

              {/* Dual CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Button
                  size="lg"
                  variant="primary"
                  onClick={() => setIsConsultOpen(true)}
                  className="font-medium shadow-terracotta-glow"
                  aria-label="Book Consultation with Rakesh Singh Bajetha"
                >
                  <Sparkles className="w-4 h-4 text-brand-cream" />
                  Schedule Advisory / Hire
                </Button>

                <Button size="lg" variant="secondary" asChild>
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-brand-cream hover:text-brand-terracotta transition-colors"
                  >
                    <FileText className="w-4 h-4 text-brand-terracotta" />
                    Download Resume (PDF)
                  </a>
                </Button>
              </div>

              {/* Quick Contact & Social Pills */}
              <div className="pt-4 border-t border-brand-slate-700/80 flex flex-wrap items-center gap-3">
                <a
                  href="https://linkedin.com/in/rakeshbajetha"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-slate-850 hover:bg-brand-slate-800 border border-brand-slate-700 text-xs text-brand-slate-200 transition-all hover:border-brand-amber/50 hover:text-brand-amber"
                  aria-label="Rakesh Singh Bajetha LinkedIn"
                >
                  <LinkedinIcon className="w-3.5 h-3.5 text-brand-amber" />
                  <span>linkedin.com/in/rakeshbajetha</span>
                </a>

                <a
                  href="mailto:ritesh_rjit@yahoo.com"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-slate-850 hover:bg-brand-slate-800 border border-brand-slate-700 text-xs text-brand-slate-200 transition-all hover:border-brand-terracotta/50 hover:text-brand-terracotta"
                  aria-label="Email Rakesh Singh Bajetha"
                >
                  <Mail className="w-3.5 h-3.5 text-brand-terracotta" />
                  <span>ritesh_rjit@yahoo.com</span>
                </a>

                <a
                  href="tel:+918860371171"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-slate-850 hover:bg-brand-slate-800 border border-brand-slate-700 text-xs text-brand-slate-200 transition-all hover:border-brand-cream/50 hover:text-brand-cream"
                  aria-label="Call Rakesh Singh Bajetha"
                >
                  <Phone className="w-3.5 h-3.5 text-brand-cream" />
                  <span>+91-8860371171</span>
                </a>

                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-slate-900 border border-brand-slate-750 text-xs text-brand-slate-400 font-mono">
                  <MapPin className="w-3.5 h-3.5 text-brand-amber" />
                  <span>Delhi, India</span>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Terminal Preview of Rakesh's Systems */}
            <div className="lg:col-span-5">
              <div className="relative">
                {/* Glow backdrop */}
                <div
                  className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-brand-terracotta/30 to-brand-amber/20 blur-xl opacity-60"
                  aria-hidden="true"
                />

                <div className="relative rounded-2xl border border-brand-slate-700 bg-brand-slate-850/95 backdrop-blur-xl p-5 shadow-2xl">
                  {/* Terminal Header */}
                  <div className="flex items-center justify-between border-b border-brand-slate-700 pb-3 mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-brand-terracotta/90" />
                      <div className="w-3 h-3 rounded-full bg-brand-amber/90" />
                      <div className="w-3 h-3 rounded-full bg-brand-cream/80" />
                      <span className="ml-2 font-mono text-xs text-brand-slate-400">
                        estaie_microservice_mesh.py
                      </span>
                    </div>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-brand-terracotta/15 text-brand-terracotta border border-brand-terracotta/30">
                      GCP // PROD
                    </span>
                  </div>

                  {/* Code snippet simulation */}
                  <div className="font-mono text-xs space-y-1.5 text-brand-slate-400">
                    <p className="text-brand-slate-500"># Estaie Holdings Multi-Gateway &amp; Concurrency Engine</p>
                    <p>
                      <span className="text-brand-amber">from</span> <span className="text-brand-cream-light">estaie.gateways</span> <span className="text-brand-amber">import</span> <span className="text-brand-terracotta">PaymentOrchestrator</span>
                    </p>
                    <p>
                      <span className="text-brand-amber">from</span> <span className="text-brand-cream-light">infosec.streaming</span> <span className="text-brand-amber">import</span> <span className="text-brand-terracotta">ZeroLossKafkaPipeline</span>
                    </p>

                    <div className="my-2 p-2.5 rounded-xl bg-brand-slate-900/95 border border-brand-slate-700 text-[11px] space-y-1">
                      <p className="text-brand-terracotta font-semibold flex items-center gap-1.5">
                        <Terminal className="w-3.5 h-3.5" /> High-Scale Production Clusters
                      </p>
                      <p className="text-brand-slate-300 flex justify-between">
                        <span>Estaie Runtime Concurrency:</span>
                        <span className="text-brand-cream font-mono">2,000,000+ req/rt</span>
                      </p>
                      <p className="text-brand-slate-300 flex justify-between">
                        <span>InfoSec Kafka Email Throughput:</span>
                        <span className="text-brand-amber font-mono">10,000,000+ msgs/day</span>
                      </p>
                      <p className="text-brand-slate-300 flex justify-between">
                        <span>Fada E-Commerce Catalog &amp; Orders:</span>
                        <span className="text-brand-terracotta font-mono">10M+ SKU | 500k ord/day</span>
                      </p>
                      <p className="text-brand-slate-300 flex justify-between">
                        <span>Integrated Payment Rail:</span>
                        <span className="text-brand-cream-light font-mono">Stripe • PayPal • Tamara • Triple-A</span>
                      </p>
                    </div>

                    <p className="text-brand-slate-400">
                      <span className="text-brand-cream">payment_hub</span> = <span className="text-brand-terracotta">PaymentOrchestrator</span>(
                    </p>
                    <p className="pl-4 text-brand-slate-400">
                      providers=[<span className="text-brand-cream-light">&quot;stripe_3ds&quot;</span>, <span className="text-brand-cream-light">&quot;tamara_bnpl&quot;</span>, <span className="text-brand-cream-light">&quot;triple_a_crypto&quot;</span>],
                    </p>
                    <p className="pl-4 text-brand-slate-400">
                      retry_strategy=<span className="text-brand-amber">&quot;idempotent_saga_recovery&quot;</span>,
                    </p>
                    <p className="pl-4 text-brand-slate-400">
                      telemetry=<span className="text-brand-cream-light">&quot;opentelemetry_gcp&quot;</span>
                    </p>
                    <p className="text-brand-cream">) =&gt; Health: 99.9% Uptime Verified</p>
                  </div>

                  {/* Interactive card footer */}
                  <div className="mt-5 pt-4 border-t border-brand-slate-700 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-brand-terracotta" />
                      <span className="text-xs text-brand-cream-light font-medium">Estaie • InfoSec • Fada</span>
                    </div>
                    <a
                      href="/resume.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-brand-terracotta hover:text-brand-amber font-mono flex items-center gap-1 group"
                    >
                      View Verified Resume PDF
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Scale Proof Stats Bar from Rakesh's Resume */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-2xl bg-brand-slate-850/80 border border-brand-slate-700 backdrop-blur-md">
            <div className="text-center sm:text-left space-y-1">
              <p className="text-2xl sm:text-3xl font-heading font-bold text-brand-terracotta">10+ Years</p>
              <p className="text-xs text-brand-slate-400 font-mono uppercase tracking-wider">Engineering Leadership</p>
            </div>
            <div className="text-center sm:text-left space-y-1">
              <p className="text-2xl sm:text-3xl font-heading font-bold text-brand-cream">2M+ Concurrency</p>
              <p className="text-xs text-brand-slate-400 font-mono uppercase tracking-wider">Estaie GCP Uptime 99.9%</p>
            </div>
            <div className="text-center sm:text-left space-y-1">
              <p className="text-2xl sm:text-3xl font-heading font-bold text-brand-cream-light">10M+ Emails/Day</p>
              <p className="text-xs text-brand-slate-400 font-mono uppercase tracking-wider">Zero-Loss Kafka Pipeline</p>
            </div>
            <div className="text-center sm:text-left space-y-1">
              <p className="text-2xl sm:text-3xl font-heading font-bold text-brand-amber">500K+ Orders/Day</p>
              <p className="text-xs text-brand-slate-400 font-mono uppercase tracking-wider">E-Commerce Catalog 10M+ SKU</p>
            </div>
          </div>
        </div>
      </section>

      <ConsultationModal
        isOpen={isConsultOpen}
        onClose={() => setIsConsultOpen(false)}
        defaultType="1on1"
      />
    </>
  );
}
