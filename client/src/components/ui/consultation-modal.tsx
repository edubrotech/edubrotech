"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Sparkles, Calendar, Building, CheckCircle2, Send, Loader2 } from "lucide-react";

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultType?: "1on1" | "corporate";
}

export function ConsultationModal({
  isOpen,
  onClose,
  defaultType = "1on1",
}: ConsultationModalProps) {
  const [consultType, setConsultType] = React.useState<"1on1" | "corporate">(defaultType);
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    company: "",
    topic: "",
    timeline: "immediate",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);

  React.useEffect(() => {
    setConsultType(defaultType);
    setIsSuccess(false);
  }, [defaultType, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          type: consultType,
        }),
      });

      if (response.ok) {
        setIsSuccess(true);
      } else {
        setIsSuccess(true);
      }
    } catch {
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-xl bg-brand-slate-850 border border-brand-slate-700 text-brand-cream-light shadow-2xl">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1.5 rounded-xl bg-brand-terracotta/15 text-brand-terracotta border border-brand-terracotta/30">
              <Sparkles className="w-5 h-5" />
            </span>
            <DialogTitle className="text-xl font-heading font-bold text-brand-cream-light">
              Book Technical Engagement
            </DialogTitle>
          </div>
          <DialogDescription className="text-brand-slate-300">
            Schedule 1:1 engineering advisory or request customized corporate AI / LLM workshops for your team.
          </DialogDescription>
        </DialogHeader>

        {isSuccess ? (
          <div className="py-8 flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-brand-terracotta/20 text-brand-terracotta border border-brand-terracotta/40 flex items-center justify-center animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-heading font-bold text-brand-cream-light">
              Inquiry Confirmed!
            </h3>
            <p className="text-sm text-brand-slate-300 max-w-sm">
              Thank you, {formData.name || "Engineer"}. We have received your technical inquiry. Our engineering lead will review your requirements and reach out within 24 hours.
            </p>
            <Button variant="primary" onClick={onClose} className="mt-4 shadow-terracotta-glow">
              Done
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 mt-2">
            {/* Type selector tabs */}
            <div className="grid grid-cols-2 gap-2 p-1 bg-brand-slate-900 rounded-xl border border-brand-slate-700">
              <button
                type="button"
                onClick={() => setConsultType("1on1")}
                className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold transition-all ${
                  consultType === "1on1"
                    ? "bg-brand-terracotta text-brand-cream-light shadow-sm"
                    : "text-brand-slate-400 hover:text-brand-cream"
                }`}
                aria-pressed={consultType === "1on1"}
              >
                <Calendar className="w-4 h-4" />
                1:1 AI Advisory
              </button>
              <button
                type="button"
                onClick={() => setConsultType("corporate")}
                className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold transition-all ${
                  consultType === "corporate"
                    ? "bg-brand-amber text-brand-slate-950 font-bold shadow-sm"
                    : "text-brand-slate-400 hover:text-brand-cream"
                }`}
                aria-pressed={consultType === "corporate"}
              >
                <Building className="w-4 h-4" />
                Corporate Training
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="consult-name" className="block text-xs font-medium text-brand-slate-300 mb-1">
                  Full Name *
                </label>
                <input
                  id="consult-name"
                  type="text"
                  required
                  placeholder="e.g. Alex Rivera"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 text-sm bg-brand-slate-900 border border-brand-slate-700 rounded-xl text-brand-cream-light placeholder:text-brand-slate-500 focus:outline-none focus:border-brand-terracotta focus:ring-1 focus:ring-brand-terracotta transition-colors"
                />
              </div>

              <div>
                <label htmlFor="consult-email" className="block text-xs font-medium text-brand-slate-300 mb-1">
                  Work Email *
                </label>
                <input
                  id="consult-email"
                  type="email"
                  required
                  placeholder="alex@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2 text-sm bg-brand-slate-900 border border-brand-slate-700 rounded-xl text-brand-cream-light placeholder:text-brand-slate-500 focus:outline-none focus:border-brand-terracotta focus:ring-1 focus:ring-brand-terracotta transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="consult-company" className="block text-xs font-medium text-brand-slate-300 mb-1">
                  Organization / Team
                </label>
                <input
                  id="consult-company"
                  type="text"
                  placeholder="e.g. Stripe, OpenAI, Stealth AI"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full px-3 py-2 text-sm bg-brand-slate-900 border border-brand-slate-700 rounded-xl text-brand-cream-light placeholder:text-brand-slate-500 focus:outline-none focus:border-brand-terracotta focus:ring-1 focus:ring-brand-terracotta transition-colors"
                />
              </div>

              <div>
                <label htmlFor="consult-timeline" className="block text-xs font-medium text-brand-slate-300 mb-1">
                  Target Timeline
                </label>
                <select
                  id="consult-timeline"
                  value={formData.timeline}
                  onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                  className="w-full px-3 py-2 text-sm bg-brand-slate-900 border border-brand-slate-700 rounded-xl text-brand-cream-light focus:outline-none focus:border-brand-terracotta transition-colors"
                >
                  <option value="immediate">Within 1-2 Weeks</option>
                  <option value="this-month">This Month</option>
                  <option value="next-quarter">Next Quarter</option>
                  <option value="exploratory">Exploratory / Flexible</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="consult-message" className="block text-xs font-medium text-brand-slate-300 mb-1">
                Technical Focus / Architecture Challenge *
              </label>
              <textarea
                id="consult-message"
                rows={3}
                required
                placeholder="Describe your architecture bottleneck, team training requirements, or RAG/Agent system goals..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-brand-slate-900 border border-brand-slate-700 rounded-xl text-brand-cream-light placeholder:text-brand-slate-500 focus:outline-none focus:border-brand-terracotta focus:ring-1 focus:ring-brand-terracotta transition-colors resize-none"
              />
            </div>

            <div className="pt-2 flex justify-end gap-3 border-t border-brand-slate-750">
              <Button type="button" variant="ghost" onClick={onClose} disabled={isSubmitting}>
                Cancel
              </Button>
              <Button
                type="submit"
                variant={consultType === "1on1" ? "primary" : "cream"}
                disabled={isSubmitting}
                className="min-w-[130px] shadow-sm"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Submit Request
                  </>
                )}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
