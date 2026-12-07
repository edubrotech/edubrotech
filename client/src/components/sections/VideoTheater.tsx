"use client";

import * as React from "react";
import {
  Play,
  X,
  FileText,
  Clock,
  Eye,
  Calendar,
  Maximize2,
  ExternalLink,
  ChevronRight,
  Download,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { featuredVideos, VideoResource } from "@/data/videos";

export function VideoTheater() {
  const [selectedVideo, setSelectedVideo] = React.useState<VideoResource | null>(null);
  const videos = featuredVideos;

  // Esc key listener for theater mode
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedVideo(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // JSON-LD structured data for Google Video Indexing
  const videoSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "EduBroTech Architecture Masterclasses",
    "itemListElement": videos.map((vid, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "item": {
        "@type": "VideoObject",
        "name": vid.title,
        "description": vid.description,
        "thumbnailUrl": [
          "https://edubrotech.com/images/edubrotech.jpg",
          `https://img.youtube.com/vi/${vid.youtubeId}/hqdefault.jpg`,
        ],
        "uploadDate": "2024-01-15T08:00:00+00:00",
        "duration": "PT35M",
        "contentUrl": `https://www.youtube.com/watch?v=${vid.youtubeId}`,
        "embedUrl": `https://www.youtube-nocookie.com/embed/${vid.youtubeId}`,
      },
    })),
  };

  return (
    <>
      {/* Video Schema for Search Engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }}
      />

      <section
        id="videos"
        aria-labelledby="videos-heading"
        className="py-20 relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-4 max-w-2xl">
              <Badge variant="terracotta" className="px-3.5 py-1">
                AI ENGINEERING THEATER
              </Badge>
              <h2
                id="videos-heading"
                className="text-3xl sm:text-4xl font-heading font-bold text-brand-cream-light tracking-tight"
              >
                Architectural Teardowns & Deep-Dive Masterclasses
              </h2>
              <p className="text-base text-brand-slate-300 leading-relaxed">
                Complete walkthroughs with zero fluff. Every masterclass includes accompanying GitHub repositories, architecture diagrams, and Colab notebooks.
              </p>
            </div>

            <Button
              variant="outline"
              asChild
              className="border-brand-slate-700 text-brand-cream hover:text-brand-terracotta hover:border-brand-terracotta/60 self-start md:self-auto"
            >
              <a
                href="https://youtube.com/@edubrotech"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
                aria-label="Visit EduBroTech Official YouTube Channel"
              >
                <span>Visit YouTube Channel</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </Button>
          </div>

          {/* Videos Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {videos.map((vid) => (
              <article
                key={vid.id}
                className="group rounded-2xl border border-brand-slate-700 bg-brand-slate-850/90 backdrop-blur-md overflow-hidden hover:border-brand-terracotta/50 transition-all duration-300 shadow-glass flex flex-col justify-between"
              >
                {/* Video Preview / Mock Player Banner */}
                <div
                  onClick={() => setSelectedVideo(vid)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedVideo(vid);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Play video: ${vid.title}`}
                  className="relative aspect-video bg-brand-slate-900 cursor-pointer overflow-hidden flex items-center justify-center border-b border-brand-slate-700 group-hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
                >
                  {/* Subtle Grid Backdrop */}
                  <div className="absolute inset-0 brand-grid-bg opacity-40 group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-slate-900 via-transparent to-transparent opacity-80" />

                  {/* Play Button Trigger */}
                  <div className="relative z-10 w-16 h-16 rounded-full bg-brand-terracotta/20 border border-brand-terracotta/60 flex items-center justify-center text-brand-terracotta group-hover:scale-110 group-hover:bg-brand-terracotta group-hover:text-white group-hover:shadow-terracotta-glow transition-all duration-300">
                    <Play className="w-7 h-7 ml-1 fill-current" />
                  </div>

                  {/* Duration Pill */}
                  <div className="absolute bottom-3 right-3 z-10 px-2 py-0.5 rounded-lg bg-brand-slate-950/90 border border-brand-slate-700 text-[11px] font-mono text-brand-cream-light flex items-center gap-1">
                    <Clock className="w-3 h-3 text-brand-amber" />
                    {vid.duration}
                  </div>

                  {/* Category Pill */}
                  <div className="absolute top-3 left-3 z-10">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-brand-slate-900/90 text-brand-terracotta border border-brand-terracotta/30 backdrop-blur-sm">
                      {vid.category}
                    </span>
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    {/* Meta Info */}
                    <div className="flex items-center gap-3 text-xs font-mono text-brand-slate-400 mb-2">
                      <span className="flex items-center gap-1">
                        <Eye className="w-3.5 h-3.5 text-brand-amber" />
                        {vid.views} views
                      </span>
                      <span aria-hidden="true">•</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-brand-terracotta" />
                        {vid.date}
                      </span>
                    </div>

                    <h3
                      onClick={() => setSelectedVideo(vid)}
                      className="text-lg font-heading font-bold text-brand-cream-light cursor-pointer group-hover:text-brand-terracotta transition-colors leading-snug mb-3"
                    >
                      {vid.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-brand-slate-300 line-clamp-2 leading-relaxed mb-4">
                      {vid.description}
                    </p>
                  </div>

                  {/* Bottom: Resources CTA & Tags */}
                  <div className="pt-4 border-t border-brand-slate-750 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {vid.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-brand-slate-900 text-brand-cream border border-brand-slate-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => setSelectedVideo(vid)}
                      className="text-xs shadow-terracotta-glow"
                      aria-label={`Watch ${vid.title} and grab code`}
                    >
                      <Maximize2 className="w-3 h-3 text-brand-cream" />
                      Watch &amp; Grab Code
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Video Theater Modal */}
      {selectedVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Video player: ${selectedVideo.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-brand-slate-950/90 backdrop-blur-xl animate-in fade-in-0 duration-200"
        >
          <div className="relative w-full max-w-6xl max-h-[95vh] rounded-2xl border border-brand-slate-700 bg-brand-slate-850 shadow-2xl flex flex-col overflow-hidden">
            {/* Modal Top Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-brand-slate-700 bg-brand-slate-900">
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-brand-terracotta/15 text-brand-terracotta border border-brand-terracotta/30">
                  {selectedVideo.category}
                </span>
                <h3 className="font-heading font-bold text-base sm:text-lg text-brand-cream-light truncate max-w-xl">
                  {selectedVideo.title}
                </h3>
              </div>

              <button
                onClick={() => setSelectedVideo(null)}
                className="p-1.5 rounded-lg text-brand-slate-400 hover:text-brand-cream hover:bg-brand-slate-800 transition-colors"
                aria-label="Close video theater"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body: Player + Resource Sidebar */}
            <div className="grid grid-cols-1 lg:grid-cols-12 flex-grow overflow-y-auto">
              {/* Left: Embedded Video Player (8 cols) */}
              <div className="lg:col-span-8 p-4 sm:p-6 bg-black/60 flex flex-col justify-start">
                <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-black border border-brand-slate-700 shadow-2xl">
                  <iframe
                    className="w-full h-full"
                    src={`https://www.youtube-nocookie.com/embed/${selectedVideo.youtubeId}?autoplay=1&rel=0`}
                    title={selectedVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>

                <div className="mt-4 space-y-2">
                  <h3 className="text-xl font-heading font-bold text-brand-cream-light">
                    {selectedVideo.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-brand-slate-300 leading-relaxed">
                    {selectedVideo.description}
                  </p>
                </div>
              </div>

              {/* Right: Resources & Up Next Queue (4 cols) */}
              <div className="lg:col-span-4 p-4 sm:p-6 border-t lg:border-t-0 lg:border-l border-brand-slate-700 bg-brand-slate-900 flex flex-col justify-between space-y-6">
                {/* Grab Resources CTA Section */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-brand-terracotta" />
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-brand-cream-light">
                      Downloadable Resources
                    </h4>
                  </div>

                  <div className="space-y-2">
                    {selectedVideo.resources.map((res, rIdx) => (
                      <a
                        key={rIdx}
                        href={res.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-3 rounded-xl bg-brand-slate-850 border border-brand-slate-700 hover:border-brand-terracotta/50 hover:bg-brand-slate-800 transition-all text-xs group"
                      >
                        <div className="flex items-center gap-2.5">
                          {res.type === "github" ? (
                            <GithubIcon className="w-4 h-4 text-brand-cream-light group-hover:text-brand-terracotta" />
                          ) : (
                            <Download className="w-4 h-4 text-brand-amber group-hover:text-brand-terracotta" />
                          )}
                          <span className="font-medium text-brand-cream-light group-hover:text-brand-terracotta transition-colors">
                            {res.label}
                          </span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-brand-slate-400 group-hover:translate-x-1 transition-transform" />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Up Next in Theater */}
                <div className="space-y-3">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-brand-slate-400">
                    Up Next in Playlist
                  </h4>
                  <div className="space-y-2 max-h-56 overflow-y-auto">
                    {videos
                      .filter((v) => v.id !== selectedVideo.id)
                      .map((queueVid) => (
                        <div
                          key={queueVid.id}
                          onClick={() => setSelectedVideo(queueVid)}
                          className="p-2.5 rounded-xl bg-brand-slate-850 border border-brand-slate-700 hover:border-brand-terracotta/40 cursor-pointer flex items-center justify-between gap-3 text-xs transition-all"
                        >
                          <div className="space-y-0.5 truncate">
                            <p className="font-medium text-brand-cream-light truncate">
                              {queueVid.title}
                            </p>
                            <p className="text-[11px] font-mono text-brand-slate-400">
                              {queueVid.duration} • {queueVid.category}
                            </p>
                          </div>
                          <Play className="w-3.5 h-3.5 text-brand-terracotta shrink-0" />
                        </div>
                      ))}
                  </div>
                </div>

                {/* Footer note */}
                <div className="p-3 rounded-xl bg-brand-slate-850 border border-brand-slate-700 text-[11px] text-brand-slate-400 font-mono flex items-center justify-between">
                  <span>Press <kbd className="px-1.5 py-0.5 rounded bg-brand-slate-900 border border-brand-slate-700 text-brand-cream">Esc</kbd> to exit theater</span>
                  <button
                    onClick={() => setSelectedVideo(null)}
                    className="text-brand-terracotta hover:underline font-semibold"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
