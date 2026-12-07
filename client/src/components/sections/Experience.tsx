"use client";

import * as React from "react";
import {
  MapPin,
  Calendar,
  CheckCircle2,
  TrendingUp,
  Layers,
  GraduationCap,
  Download,
  Cpu,
  Database,
  Cloud,
  CreditCard,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { experiences, education } from "@/data/experience";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-20 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <Badge variant="amber" className="px-3.5 py-1">
            CAREER &amp; ARCHITECTURAL TRACK RECORD
          </Badge>
          <h2
            id="experience-heading"
            className="text-3xl sm:text-4xl font-heading font-bold text-brand-cream-light tracking-tight"
          >
            Engineering Leadership &amp; High-Scale Impact
          </h2>
          <p className="text-base text-brand-slate-300 leading-relaxed">
            10+ years architecting high-concurrency microservices, real-time streaming pipelines, and multi-gateway fintech platforms.
          </p>
          <div className="pt-2">
            <Button variant="outline" asChild className="border-brand-terracotta/60 text-brand-cream hover:bg-brand-terracotta/10">
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                <Download className="w-4 h-4 mr-2 text-brand-terracotta" />
                Download Complete Verified Resume (PDF)
              </a>
            </Button>
          </div>
        </div>

        {/* Timeline Container */}
        <div className="relative border-l border-brand-slate-700/80 ml-4 md:ml-32 pl-6 md:pl-10 space-y-12">
          {experiences.map((exp) => (
            <article key={exp.id} className="relative group">
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-[31px] md:-left-[47px] top-1.5 flex items-center justify-center">
                <span className="w-5 h-5 rounded-full bg-brand-slate-900 border-2 border-brand-terracotta flex items-center justify-center group-hover:scale-125 transition-transform duration-300 shadow-terracotta-glow">
                  <span className="w-2 h-2 rounded-full bg-brand-terracotta animate-pulse" />
                </span>
              </div>

              {/* Company & Role Card */}
              <div className="rounded-2xl border border-brand-slate-700 bg-brand-slate-850/90 backdrop-blur-md p-6 sm:p-8 hover:border-brand-terracotta/40 transition-all duration-300 shadow-glass">
                {/* Header Info */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-brand-slate-750 pb-4 mb-6">
                  <div>
                    <span className="text-xs font-mono text-brand-amber font-semibold uppercase tracking-wider">
                      {exp.company}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-heading font-bold text-brand-cream-light mt-0.5">
                      {exp.role}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-brand-slate-300 font-mono">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-brand-terracotta" />
                      {exp.period}
                    </span>
                    <span aria-hidden="true">•</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-brand-amber" />
                      {exp.location}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-brand-slate-900 border border-brand-slate-700 text-brand-cream font-medium">
                      {exp.type}
                    </span>
                  </div>
                </div>

                {/* Key Scale Metrics Bar */}
                <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {exp.metrics.map((metric, mIdx) => (
                    <div
                      key={mIdx}
                      className="flex items-center gap-2 px-3 py-2 rounded-xl bg-brand-slate-900/80 border border-brand-slate-700 text-xs font-mono"
                    >
                      <TrendingUp className="w-3.5 h-3.5 text-brand-terracotta shrink-0" />
                      <span className="text-brand-cream-light font-medium">{metric}</span>
                    </div>
                  ))}
                </div>

                {/* Description */}
                <p className="text-sm text-brand-slate-300 leading-relaxed mb-5">
                  {exp.description}
                </p>

                {/* Detailed Achievements */}
                <ul className="space-y-2.5 mb-6 list-none p-0 m-0">
                  {exp.achievements.map((ach, aIdx) => (
                    <li key={aIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-brand-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-brand-terracotta shrink-0 mt-0.5" />
                      <span className="leading-normal">{ach}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack Pills */}
                <div className="pt-4 border-t border-brand-slate-750 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono text-brand-slate-400 uppercase tracking-wider mr-2 flex items-center gap-1">
                    <Layers className="w-3 h-3 text-brand-amber" />
                    Stack:
                  </span>
                  {exp.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono font-medium bg-brand-slate-900 text-brand-cream border border-brand-slate-700 hover:border-brand-terracotta/40 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Education & Core Competencies Bento Card */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Education Box */}
          <div className="rounded-2xl border border-brand-slate-700 bg-brand-slate-850/90 p-6 flex flex-col justify-between shadow-glass">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-terracotta/15 border border-brand-terracotta/30 flex items-center justify-center text-brand-terracotta">
                <GraduationCap className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono uppercase text-brand-amber font-semibold">
                Academic Background
              </span>
              <h3 className="text-lg font-heading font-bold text-brand-cream-light">
                {education.degree}
              </h3>
              <p className="text-sm text-brand-slate-300">
                {education.institution}
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-brand-slate-750 flex items-center justify-between text-xs font-mono text-brand-slate-400">
              <span>Duration:</span>
              <span className="text-brand-cream font-medium">{education.period}</span>
            </div>
          </div>

          {/* Core Technical Highlights (Col span 2) */}
          <div className="lg:col-span-2 rounded-2xl border border-brand-slate-700 bg-brand-slate-850/90 p-6 space-y-4 shadow-glass">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Cpu className="w-5 h-5 text-brand-terracotta" />
                <h3 className="text-lg font-heading font-bold text-brand-cream-light">
                  Architectural Competency Matrix
                </h3>
              </div>
              <span className="text-xs font-mono text-brand-amber font-semibold">10+ Years</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-3 rounded-xl bg-brand-slate-900 border border-brand-slate-750 space-y-1.5">
                <span className="text-xs font-mono text-brand-terracotta font-semibold flex items-center gap-1.5">
                  <Database className="w-3.5 h-3.5" /> High-Scale Databases &amp; Caching
                </span>
                <p className="text-xs text-brand-slate-300">
                  PostgreSQL, Redis, Elasticsearch, BigQuery, MongoDB, MySQL, OpenSearch, SQLAlchemy
                </p>
              </div>

              <div className="p-3 rounded-xl bg-brand-slate-900 border border-brand-slate-750 space-y-1.5">
                <span className="text-xs font-mono text-brand-cream font-semibold flex items-center gap-1.5">
                  <Cloud className="w-3.5 h-3.5 text-brand-cream" /> Cloud &amp; Streaming Mesh
                </span>
                <p className="text-xs text-brand-slate-300">
                  Apache Kafka, Celery, RabbitMQ, GCP, AWS, Docker, Kubernetes, CI/CD, Grafana, OpenTelemetry
                </p>
              </div>

              <div className="p-3 rounded-xl bg-brand-slate-900 border border-brand-slate-750 space-y-1.5">
                <span className="text-xs font-mono text-brand-amber font-semibold flex items-center gap-1.5">
                  <CreditCard className="w-3.5 h-3.5" /> Payment Rails &amp; E-Commerce
                </span>
                <p className="text-xs text-brand-slate-300">
                  Stripe (3DS), PayPal, Tamara BNPL (KSA/UAE), Triple-A Crypto (BTC, ETH, USDT), 10M+ Catalog
                </p>
              </div>

              <div className="p-3 rounded-xl bg-brand-slate-900 border border-brand-slate-750 space-y-1.5">
                <span className="text-xs font-mono text-brand-terracotta font-semibold flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5" /> Agentic AI &amp; LLM Orchestration
                </span>
                <p className="text-xs text-brand-slate-300">
                  LangGraph, LangChain, AutoGen, LlamaIndex, Qdrant Vector DB, Amazon Bedrock, Semantic Caching
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
