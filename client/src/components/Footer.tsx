import Link from "next/link";
import { Heart, FileText, Mail, Phone, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon, YoutubeIcon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/logo";

export function Footer() {
  return (
    <footer role="contentinfo" className="border-t border-brand-slate-700 bg-brand-slate-950 text-brand-slate-400 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
          {/* Brand info */}
          <div className="md:col-span-2 space-y-4">
            <Logo href="/" size="lg" badgeText="LEAD // ARCHITECT" />
            <div className="space-y-1">
              <p className="text-base font-heading font-bold text-brand-cream-light">
                Rakesh Singh Bajetha
              </p>
              <p className="text-xs font-mono text-brand-terracotta">
                Engineering Manager | Technical Lead | Backend Architect
              </p>
            </div>
            <p className="text-sm text-brand-slate-300 leading-relaxed max-w-sm">
              10+ years delivering scalable SaaS and digital platforms across E-Commerce, Cybersecurity, PropTech, and Hospitality. Leading teams of 10–15 engineers and architecting systems handling 2M+ runtime concurrency.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://linkedin.com/in/rakeshbajetha"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-brand-slate-850 border border-brand-slate-700 flex items-center justify-center text-brand-slate-300 hover:text-brand-amber hover:border-brand-amber/50 transition-all shadow-sm"
                aria-label="Rakesh Singh Bajetha LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href="mailto:ritesh_rjit@yahoo.com"
                className="w-9 h-9 rounded-xl bg-brand-slate-850 border border-brand-slate-700 flex items-center justify-center text-brand-slate-300 hover:text-brand-terracotta hover:border-brand-terracotta/50 transition-all shadow-sm"
                aria-label="Email Rakesh Singh Bajetha"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com/@edubrotech"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-brand-slate-850 border border-brand-slate-700 flex items-center justify-center text-brand-slate-300 hover:text-brand-terracotta hover:border-brand-terracotta/50 transition-all shadow-sm"
                aria-label="EduBroTech YouTube Channel"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/edubrotech"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-brand-slate-850 border border-brand-slate-700 flex items-center justify-center text-brand-slate-300 hover:text-brand-cream hover:border-brand-cream/50 transition-all shadow-sm"
                aria-label="EduBroTech GitHub Repository"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-cream mb-4">
              Explore Portfolio
            </h3>
            <ul className="space-y-2.5 text-sm list-none p-0 m-0">
              <li>
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="hover:text-brand-cream text-brand-slate-300 transition-colors flex items-center gap-1.5 font-medium text-brand-terracotta">
                  <FileText className="w-3.5 h-3.5" />
                  Download Resume (PDF)
                </a>
              </li>
              <li>
                <Link href="/#experience" className="hover:text-brand-cream text-brand-slate-300 transition-colors">
                  Career Track &amp; Impact
                </Link>
              </li>
              <li>
                <Link href="/learning-center" className="hover:text-brand-cream text-brand-slate-300 transition-colors">
                  System Design Curricula
                </Link>
              </li>
              <li>
                <Link href="/ai-explorer" className="hover:text-brand-cream text-brand-slate-300 transition-colors flex items-center gap-1.5">
                  AI Architecture Sandbox
                  <span className="text-[10px] font-mono px-1 py-0.2 rounded bg-brand-terracotta/20 text-brand-terracotta border border-brand-terracotta/40">
                    LIVE
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/#videos" className="hover:text-brand-cream text-brand-slate-300 transition-colors">
                  Architecture Teardowns
                </Link>
              </li>
            </ul>
          </div>

          {/* Systems & Platforms */}
          <div>
            <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-cream mb-4">
              Signature Systems
            </h3>
            <ul className="space-y-2.5 text-sm list-none p-0 m-0">
              <li>
                <span className="text-brand-cream-light font-medium block">Estaie PropTech (estaie.com)</span>
                <span className="text-xs text-brand-slate-400">2M+ runtime reqs, 4 payment rails</span>
              </li>
              <li>
                <span className="text-brand-cream-light font-medium block">Human Firewall (humanfirewall.io)</span>
                <span className="text-xs text-brand-slate-400">10M+ emails/day, zero data loss</span>
              </li>
              <li>
                <span className="text-brand-cream-light font-medium block">Fada Trading Platform</span>
                <span className="text-xs text-brand-slate-400">10M+ SKU catalog, 500k orders/day</span>
              </li>
              <li>
                <span className="text-brand-cream-light font-medium block">Email Remediator</span>
                <span className="text-xs text-brand-slate-400">Cybersecurity incident triage SaaS</span>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-cream mb-4">
              Direct Contact
            </h3>
            <ul className="space-y-2.5 text-sm list-none p-0 m-0">
              <li className="flex items-center gap-2 text-brand-slate-300">
                <Mail className="w-3.5 h-3.5 text-brand-terracotta shrink-0" />
                <a href="mailto:ritesh_rjit@yahoo.com" className="hover:text-brand-cream truncate">
                  ritesh_rjit@yahoo.com
                </a>
              </li>
              <li className="flex items-center gap-2 text-brand-slate-300">
                <Phone className="w-3.5 h-3.5 text-brand-amber shrink-0" />
                <a href="tel:+918860371171" className="hover:text-brand-cream">
                  +91-8860371171
                </a>
              </li>
              <li className="flex items-center gap-2 text-brand-slate-300">
                <MapPin className="w-3.5 h-3.5 text-brand-cream shrink-0" />
                <span>Delhi, India</span>
              </li>
              <li className="pt-2">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-terracotta/15 border border-brand-terracotta/30 text-brand-terracotta text-xs font-mono font-medium">
                  <span className="w-2 h-2 rounded-full bg-brand-terracotta animate-pulse" />
                  Open to Tech Leadership
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-brand-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-brand-slate-400 gap-4">
          <p>© {new Date().getFullYear()} Rakesh Singh Bajetha • EduBroTech. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px] text-brand-slate-400">B.E. Information Technology (RJIT)</span>
            <span>•</span>
            <span className="flex items-center gap-1 font-mono text-[11px] text-brand-slate-400">
              Crafted with <Heart className="w-3 h-3 text-brand-terracotta inline fill-brand-terracotta" /> Next.js 14
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
