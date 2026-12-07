"use client";

import * as React from "react";
import {
  Sparkles,
  Calendar,
  Building2,
  CheckCircle,
  Zap,
  Users,
  FileText,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ConsultationModal } from "@/components/ui/consultation-modal";

export function Services() {
  const [modalOpen, setModalOpen] = React.useState(false);
  const [modalType, setModalType] = React.useState<"1on1" | "corporate">("1on1");

  const openBooking = (type: "1on1" | "corporate") => {
    setModalType(type);
    setModalOpen(true);
  };

  return (
    <>
      <section
        id="services"
        aria-labelledby="services-heading"
        className="py-20 relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <Badge variant="terracotta" className="px-3.5 py-1">
              CONSULTING &amp; ADVISORY
            </Badge>
            <h2
              id="services-heading"
              className="text-3xl sm:text-4xl font-heading font-bold text-brand-cream-light tracking-tight"
            >
              Architectural Advisory &amp; Engineering Squad Leadership
            </h2>
            <p className="text-base text-brand-slate-300 leading-relaxed">
              Partner directly with Rakesh Singh Bajetha for high-scale microservices design, payment gateway integrations, zero-loss Kafka pipelines, or building high-performing engineering squads.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* 1:1 Consultation Card */}
            <div className="relative group">
              <div
                className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-brand-terracotta/40 to-brand-amber/30 opacity-40 group-hover:opacity-75 blur-md transition duration-500"
                aria-hidden="true"
              />
              
              <Card className="relative h-full flex flex-col justify-between border-brand-slate-700 bg-brand-slate-850/90 hover:border-brand-terracotta/50 transition-all duration-300">
                <CardHeader className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-brand-terracotta/15 border border-brand-terracotta/30 flex items-center justify-center text-brand-terracotta">
                      <Calendar className="w-6 h-6" />
                    </div>
                    <Badge variant="terracotta">1:1 TECHNICAL ADVISORY</Badge>
                  </div>

                  <div>
                    <CardTitle className="text-2xl font-heading font-bold text-brand-cream-light">
                      System Architecture &amp; Tech Lead Advisory
                    </CardTitle>
                    <CardDescription className="mt-2 text-brand-slate-300">
                      Confidential architectural audit, scaling consultation, or technical hiring consultation for engineering founders and executives.
                    </CardDescription>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <p className="text-xs font-mono uppercase text-brand-cream tracking-wider font-semibold">
                      Advisory Focus Areas:
                    </p>
                    <ul className="space-y-2.5 text-sm text-brand-slate-300 list-none p-0 m-0">
                      <li className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-brand-terracotta shrink-0 mt-0.5" />
                        <span><strong className="text-brand-cream-light">High-Concurrency Architecture:</strong> Scaling microservices to 2M+ runtime requests with sub-50ms P99 latency on GCP/AWS.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-brand-terracotta shrink-0 mt-0.5" />
                        <span><strong className="text-brand-cream-light">Multi-Gateway Fintech:</strong> End-to-end integration of Stripe 3DS, PayPal, Tamara BNPL, and cryptocurrency settlement.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-brand-terracotta shrink-0 mt-0.5" />
                        <span><strong className="text-brand-cream-light">Event-Driven Streaming:</strong> Designing zero-loss Kafka, RabbitMQ, and Celery worker topologies.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-brand-terracotta shrink-0 mt-0.5" />
                        <span><strong className="text-brand-cream-light">Engineering Management &amp; Hiring:</strong> Structuring squads of 10–15 engineers, sprint planning, and CI/CD go-live roadmaps.</span>
                      </li>
                    </ul>
                  </div>

                  <div className="p-3.5 rounded-xl bg-brand-slate-900/90 border border-brand-slate-700 text-xs flex items-center justify-between">
                    <div className="flex items-center gap-2 text-brand-cream-light">
                      <Zap className="w-4 h-4 text-brand-amber" />
                      <span>Format: 60-min Deep-Dive Video Session</span>
                    </div>
                    <span className="font-mono text-brand-terracotta font-semibold">Direct Access</span>
                  </div>
                </CardContent>

                <CardFooter className="pt-2 flex flex-col sm:flex-row gap-3">
                  <Button
                    variant="primary"
                    className="w-full justify-center h-11 shadow-terracotta-glow"
                    onClick={() => openBooking("1on1")}
                  >
                    <Sparkles className="w-4 h-4 text-brand-cream" />
                    Book Advisory Session
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full sm:w-auto h-11 border-brand-slate-600 text-brand-cream"
                    asChild
                  >
                    <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                      <FileText className="w-4 h-4 mr-1 text-brand-terracotta" />
                      Resume
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            </div>

            {/* Corporate Training Card */}
            <div className="relative group">
              <div
                className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-brand-amber/35 to-brand-cream/25 opacity-40 group-hover:opacity-75 blur-md transition duration-500"
                aria-hidden="true"
              />
              
              <Card className="relative h-full flex flex-col justify-between border-brand-slate-700 bg-brand-slate-850/90 hover:border-brand-amber/50 transition-all duration-300">
                <CardHeader className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-brand-amber/15 border border-brand-amber/30 flex items-center justify-center text-brand-amber">
                      <Building2 className="w-6 h-6" />
                    </div>
                    <Badge variant="amber">CORPORATE SQUADS</Badge>
                  </div>

                  <div>
                    <CardTitle className="text-2xl font-heading font-bold text-brand-cream-light">
                      Engineering Squad Upskilling &amp; Tech Lead Retainers
                    </CardTitle>
                    <CardDescription className="mt-2 text-brand-slate-300">
                      Tailored multi-day bootcamps or fractional engineering management transforming development teams into high-velocity backend builders.
                    </CardDescription>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <p className="text-xs font-mono uppercase text-brand-cream tracking-wider font-semibold">
                      Curriculum &amp; Squad Modules:
                    </p>
                    <ul className="space-y-2.5 text-sm text-brand-slate-300 list-none p-0 m-0">
                      <li className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-brand-amber shrink-0 mt-0.5" />
                        <span><strong className="text-brand-cream-light">Event-Driven Microservices at Scale:</strong> Kafka topic partitioning, consumer group rebalancing, and dead-letter queues.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-brand-amber shrink-0 mt-0.5" />
                        <span><strong className="text-brand-cream-light">Fintech &amp; E-Commerce Reliability:</strong> Idempotent webhooks, distributed saga state machines, and failed payment recovery.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-brand-amber shrink-0 mt-0.5" />
                        <span><strong className="text-brand-cream-light">Agentic AI &amp; LangGraph Ingestion:</strong> Stateful agent graphs, dense vector search, and Amazon Bedrock integration.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-brand-amber shrink-0 mt-0.5" />
                        <span><strong className="text-brand-cream-light">Code Review &amp; Architecture Modernization:</strong> Refactoring monolithic legacy systems into testable domain services.</span>
                      </li>
                    </ul>
                  </div>

                  <div className="p-3.5 rounded-xl bg-brand-slate-900/90 border border-brand-slate-700 text-xs flex items-center justify-between">
                    <div className="flex items-center gap-2 text-brand-cream-light">
                      <Users className="w-4 h-4 text-brand-amber" />
                      <span>Format: Fractional Leadership or Intensive Workshops</span>
                    </div>
                    <span className="font-mono text-brand-amber font-semibold">Custom Program</span>
                  </div>
                </CardContent>

                <CardFooter className="pt-2">
                  <Button
                    variant="cream"
                    className="w-full justify-center h-11"
                    onClick={() => openBooking("corporate")}
                  >
                    <Users className="w-4 h-4" />
                    Request Engineering Squad Proposal
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <ConsultationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultType={modalType}
      />
    </>
  );
}
