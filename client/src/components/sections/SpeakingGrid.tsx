"use client";

import * as React from "react";
import { Users, MapPin, Calendar, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { speakingEvents, EventBadgeType } from "@/data/events";

export function SpeakingGrid() {
  const [activeFilter, setActiveFilter] = React.useState<string>("All");

  const filterOptions = ["All", "Keynote", "Workshop", "Panel", "Guest Lecture"];

  const filteredEvents = activeFilter === "All"
    ? speakingEvents
    : speakingEvents.filter((ev) => ev.type === activeFilter);

  const getBadgeVariant = (type: EventBadgeType) => {
    switch (type) {
      case "Keynote":
        return "terracotta";
      case "Workshop":
        return "amber";
      case "Panel":
        return "cream";
      default:
        return "slate";
    }
  };

  return (
    <section
      id="speaking"
      aria-labelledby="speaking-heading"
      className="py-20 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-4 max-w-2xl">
            <Badge variant="terracotta" className="px-3.5 py-1">
              COMMUNITY &amp; INDUSTRY PROOF
            </Badge>
            <h2
              id="speaking-heading"
              className="text-3xl sm:text-4xl font-heading font-bold text-brand-cream-light tracking-tight"
            >
              Keynotes, Global Summits &amp; Workshops
            </h2>
            <p className="text-base text-brand-slate-300 leading-relaxed">
              Delivering high-signal keynotes, hands-on architectural masterclasses, and executive panels across the world.
            </p>
          </div>

          {/* Filter Pills */}
          <div
            role="toolbar"
            aria-label="Filter speaking events by type"
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-brand-slate-850 border border-brand-slate-700 self-start md:self-auto"
          >
            {filterOptions.map((opt) => (
              <button
                key={opt}
                onClick={() => setActiveFilter(opt)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
                  activeFilter === opt
                    ? "bg-brand-terracotta text-brand-cream-light font-semibold shadow-sm"
                    : "text-brand-slate-300 hover:text-brand-cream hover:bg-brand-slate-800"
                }`}
                aria-pressed={activeFilter === opt}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event, idx) => {
            const isWide = event.featured && idx === 0;
            return (
              <article
                key={event.id}
                className={`relative group rounded-2xl border border-brand-slate-700 bg-brand-slate-850/90 backdrop-blur-md p-6 hover:border-brand-terracotta/50 transition-all duration-300 flex flex-col justify-between shadow-glass ${
                  isWide ? "md:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <Badge variant={getBadgeVariant(event.type)}>
                      {event.type.toUpperCase()}
                    </Badge>
                    <div className="flex items-center gap-2 text-xs font-mono text-brand-slate-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-brand-terracotta" />
                        {event.date}
                      </span>
                    </div>
                  </div>

                  {/* Conference & Title */}
                  <div className="space-y-1 mb-3">
                    <span className="text-xs font-mono text-brand-amber font-medium">
                      {event.conference}
                    </span>
                    <h3 className="text-lg sm:text-xl font-heading font-bold text-brand-cream-light leading-snug group-hover:text-brand-terracotta transition-colors">
                      {event.title}
                    </h3>
                  </div>

                  {/* Details Pill */}
                  <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-brand-slate-400 mb-4 py-2 border-y border-brand-slate-750">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-brand-amber" />
                      {event.location}
                    </span>
                    <span aria-hidden="true">•</span>
                    <span className="flex items-center gap-1.5 text-brand-cream">
                      <Users className="w-3.5 h-3.5 text-brand-terracotta" />
                      {event.attendees}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-brand-slate-300 leading-relaxed mb-6">
                    {event.description}
                  </p>
                </div>

                {/* Topics & Link */}
                <div className="pt-4 border-t border-brand-slate-750 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {event.topics.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-brand-slate-900 text-brand-cream border border-brand-slate-700"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>

                  {event.link && (
                    <a
                      href={event.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono font-medium text-brand-cream hover:text-brand-terracotta transition-colors shrink-0"
                    >
                      <span>Watch Talk</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
