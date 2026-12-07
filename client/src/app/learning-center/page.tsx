"use client";

import * as React from "react";
import Link from "next/link";
import {
  Search,
  BookOpen,
  Star,
  Users,
  Clock,
  Download,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { courses, CourseCategory } from "@/data/courses";

const categories: ("All" | CourseCategory)[] = [
  "All",
  "System Design",
  "GenAI & LLMs",
  "Data Engineering",
  "Cloud & DevOps",
  "Architecture Guides",
];

export default function LearningCenterPage() {
  const [selectedCategory, setSelectedCategory] = React.useState<"All" | CourseCategory>("All");
  const [searchQuery, setSearchQuery] = React.useState("");

  const filteredCourses = courses.filter((course) => {
    const matchesCategory =
      selectedCategory === "All" || course.category === selectedCategory;

    const matchesSearch =
      searchQuery.trim() === "" ||
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.keyTakeaways.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  // Google Schema for Courses
  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "EduBroTech Engineering Curricula",
    "itemListElement": courses.map((course, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "item": {
        "@type": "Course",
        "name": course.title,
        "description": course.description,
        "provider": {
          "@type": "Organization",
          "name": "EduBroTech",
          "sameAs": "https://edubrotech.com",
        },
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12">
        {/* Header Banner */}
        <header className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="terracotta" className="px-3.5 py-1">
            LEARNING CENTER &amp; DIRECTORY
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-brand-cream-light tracking-tight">
            Curated Engineering Curricula &amp; System Guides
          </h1>
          <p className="text-base sm:text-lg text-brand-slate-300 leading-relaxed">
            Master the modern AI &amp; Data engineering stack. Comprehensive Udemy courses, free multi-hour crash courses, and production architectural cheat sheets.
          </p>
        </header>

        {/* Search and Category Filters */}
        <section aria-label="Course Search and Filters" className="space-y-6 max-w-4xl mx-auto">
          {/* Search input */}
          <div className="relative">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-brand-slate-400" />
            <input
              type="text"
              aria-label="Search courses by topic"
              placeholder="Search by topic (e.g., RAG, LangGraph, Kafka, vLLM, Distributed Cache)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-16 py-3.5 rounded-2xl bg-brand-slate-850 border border-brand-slate-700 text-sm text-brand-cream-light placeholder:text-brand-slate-500 focus:outline-none focus:border-brand-terracotta focus:ring-1 focus:ring-brand-terracotta transition-all shadow-glass"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-mono text-brand-slate-400 hover:text-brand-cream"
                aria-label="Clear search input"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Pills */}
          <div
            role="toolbar"
            aria-label="Filter courses by category"
            className="flex flex-wrap items-center justify-center gap-2"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-medium transition-all ${
                  selectedCategory === cat
                    ? "bg-brand-terracotta text-brand-cream-light font-semibold shadow-terracotta-glow"
                    : "bg-brand-slate-850 text-brand-slate-300 hover:text-brand-cream border border-brand-slate-700"
                }`}
                aria-pressed={selectedCategory === cat}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Courses & Guides Directory Grid */}
        {filteredCourses.length === 0 ? (
          <div className="text-center py-16 space-y-3 bg-brand-slate-850/40 rounded-2xl border border-brand-slate-700">
            <BookOpen className="w-10 h-10 text-brand-slate-400 mx-auto" />
            <h2 className="text-lg font-heading font-bold text-brand-cream-light">
              No matching resources found
            </h2>
            <p className="text-sm text-brand-slate-300 max-w-md mx-auto">
              Try searching for broader keywords like &quot;RAG&quot;, &quot;System Design&quot;, or select &quot;All&quot; in the category filter.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <article
                key={course.id}
                className="rounded-2xl border border-brand-slate-700 bg-brand-slate-850/90 backdrop-blur-md p-6 flex flex-col justify-between hover:border-brand-terracotta/50 transition-all duration-300 shadow-glass group"
              >
                <div>
                  {/* Card Top Badges */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-brand-slate-900 text-brand-terracotta border border-brand-terracotta/30">
                      {course.category}
                    </span>
                    {course.badge && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono uppercase bg-brand-amber/15 text-brand-amber border border-brand-amber/30">
                        {course.badge}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h2 className="text-xl font-heading font-bold text-brand-cream-light group-hover:text-brand-terracotta transition-colors leading-snug mb-3">
                    {course.title}
                  </h2>

                  {/* Rating & Metrics */}
                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-brand-slate-400 mb-4 py-2 border-y border-brand-slate-750">
                    <span className="flex items-center gap-1 text-yellow-400 font-semibold">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      {course.rating.toFixed(1)}
                    </span>
                    <span aria-hidden="true">•</span>
                    <span className="flex items-center gap-1 text-brand-cream">
                      <Users className="w-3.5 h-3.5 text-brand-amber" />
                      {course.studentsCount}
                    </span>
                    <span aria-hidden="true">•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-brand-terracotta" />
                      {course.duration}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-brand-slate-300 leading-relaxed mb-5">
                    {course.description}
                  </p>

                  {/* Key Takeaways */}
                  <div className="space-y-2 mb-6">
                    <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-brand-cream-light">
                      Key Modules &amp; Deliverables:
                    </p>
                    <ul className="space-y-2 list-none p-0 m-0">
                      {course.keyTakeaways.map((takeaway, tIdx) => (
                        <li key={tIdx} className="flex items-start gap-2 text-xs text-brand-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-brand-terracotta shrink-0 mt-0.5" />
                          <span>{takeaway}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="pt-4 border-t border-brand-slate-750 flex items-center justify-between gap-3">
                  <span className="text-xs font-mono text-brand-slate-400">
                    Platform: <strong className="text-brand-cream-light">{course.platform}</strong>
                  </span>

                  <div className="flex items-center gap-2">
                    {course.resourcesUrl && (
                      <a
                        href={course.resourcesUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl bg-brand-slate-900 hover:bg-brand-slate-800 border border-brand-slate-700 text-brand-slate-300 hover:text-brand-cream text-xs transition-colors"
                        title="Download Resources"
                        aria-label={`Download resources for ${course.title}`}
                      >
                        <Download className="w-4 h-4" />
                      </a>
                    )}

                    <Button
                      variant="primary"
                      size="sm"
                      asChild
                      className="text-xs h-9 px-4 shadow-terracotta-glow"
                    >
                      <a
                        href={course.enrollUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Enroll or access ${course.title}`}
                      >
                        <span>Enroll / Access</span>
                        <ArrowRight className="w-3.5 h-3.5 ml-1" />
                      </a>
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Bottom CTA Card */}
        <section
          aria-label="Enterprise Training Request"
          className="rounded-2xl border border-brand-terracotta/40 bg-gradient-to-r from-brand-slate-850 via-brand-slate-900 to-brand-slate-850 p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-2xl font-heading font-bold text-brand-cream-light">
              Need Customized Enterprise Training for Your Engineering Squad?
            </h2>
            <p className="text-sm text-brand-slate-300 max-w-xl">
              We deliver private multi-day AI architecture bootcamps, code review sessions, and turnkey lab templates tailored to your company&apos;s tech stack.
            </p>
          </div>
          <Button variant="primary" size="lg" asChild className="shrink-0 shadow-terracotta-glow">
            <Link href="/#services">
              <Sparkles className="w-4 h-4 mr-2 text-brand-cream" />
              Request Corporate Workshop
            </Link>
          </Button>
        </section>
      </div>
    </>
  );
}
