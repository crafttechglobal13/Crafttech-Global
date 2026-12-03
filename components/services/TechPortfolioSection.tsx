"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  MessageSquare,
  X,
  BarChart3,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import {
  PORTFOLIO_CATEGORIES,
  TECH_PORTFOLIO_DATA,
  PortfolioCategory,
  TechPortfolioProject,
} from "@/lib/database/techPortfolioData";

export default function TechPortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>("All");
  const [activeProject, setActiveProject] = useState<TechPortfolioProject | null>(null);

  const filteredProjects =
    selectedCategory === "All"
      ? TECH_PORTFOLIO_DATA
      : TECH_PORTFOLIO_DATA.filter((project) => project.category === selectedCategory);

  // Close modal cleanly with Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveProject(null);
      }
    };
    if (activeProject) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeProject]);

  return (
    <section
      id="portfolio"
      aria-labelledby="tech-portfolio-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 scroll-mt-24"
    >
      {/* Section Heading */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#D4A437] bg-[#0D2D5B] px-3.5 py-1 rounded-full border border-[#D4A437]/50">
          Selected Case Studies • Proven Impact
        </span>
        <h2
          id="tech-portfolio-heading"
          className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A]"
        >
          Digital &amp; Technology Portfolio
        </h2>
        <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-[#D4A437] to-transparent mx-auto" />
        <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-2xl mx-auto">
          Explore real-world platforms, custom Shopify experiences, SEO growth engines, and enterprise software systems crafted for ambitious brands.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter portfolio projects by category"
        className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
      >
        {PORTFOLIO_CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 border ${
                isActive
                  ? "bg-[#7A0D2E] text-white border-[#7A0D2E] shadow-sm"
                  : "bg-white text-neutral-700 border-[#D4A437]/40 hover:border-[#7A0D2E] hover:text-[#7A0D2E]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Responsive Project Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="group bg-white rounded-2xl border-2 border-[#D4A437]/30 shadow-xs hover:border-[#7A0D2E] hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
          >
            <div>
              {/* Interactive Browser Mockup Header */}
              <div
                className={`relative bg-gradient-to-br ${project.accentBg} p-5 text-white border-b border-[#D4A437]/30`}
              >
                {/* Browser Top Bar */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#D4A437]" />
                  </div>
                  <div className="bg-black/25 backdrop-blur-xs px-3 py-0.5 rounded-full text-[10px] font-mono text-[#F7F0E6]/85 truncate max-w-[170px] border border-white/10">
                    {project.previewDomain}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-[#D4A437] text-[#1A1A1A] px-2 py-0.5 rounded-full">
                    {project.year}
                  </span>
                </div>

                {/* Inner Preview Canvas */}
                <div className="bg-white/10 backdrop-blur-xs rounded-xl p-4 border border-white/15 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-widest text-[#D4A437] font-semibold">
                      {project.accentBadge}
                    </span>
                    <Terminal className="w-3.5 h-3.5 text-[#D4A437]/80" />
                  </div>
                  <p className="font-serif text-sm sm:text-base font-bold text-[#F7F0E6] leading-snug">
                    {project.previewHeadline}
                  </p>
                  {/* Key Metric Highlight Pills inside Preview */}
                  <div className="grid grid-cols-3 gap-1.5 pt-1">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="bg-black/25 rounded-lg p-1.5 text-center border border-white/10"
                      >
                        <div className="text-xs font-bold text-[#D4A437]">
                          {metric.value}
                        </div>
                        <div className="text-[9px] text-[#F7F0E6]/80 truncate">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 space-y-4">
                <div>
                  <span className="text-[10px] uppercase tracking-wider font-bold text-[#7A0D2E]">
                    {project.client} • {project.industry}
                  </span>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1A1A1A] group-hover:text-[#7A0D2E] transition-colors mt-1">
                    {project.title}
                  </h3>
                  <p className="text-xs text-neutral-600 leading-relaxed mt-2">
                    {project.summary}
                  </p>
                </div>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] bg-[#FAF5EE] text-[#0D2D5B] font-medium px-2 py-0.5 rounded border border-[#D4A437]/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Card Footer Actions */}
            <div className="px-6 pb-6 pt-3 border-t border-neutral-100 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setActiveProject(project)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A0D2E] hover:text-[#0D2D5B] transition-colors"
              >
                <span>View Case Study</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>

              <Link
                href={`/contact?service=${encodeURIComponent(project.serviceParam)}#consultation`}
                className="text-[11px] font-semibold bg-[#FAF5EE] hover:bg-[#7A0D2E] text-[#7A0D2E] hover:text-white border border-[#D4A437]/50 px-3.5 py-1.5 rounded-full transition-colors"
              >
                Request Similar Build
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* Bottom Portfolio Strip CTA */}
      <div className="bg-[#FAF5EE] rounded-2xl p-6 sm:p-8 border border-[#D4A437]/40 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center sm:text-left">
          <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1A1A1A]">
            Want to see a live walkthrough tailored to your industry?
          </h3>
          <p className="text-xs text-neutral-600">
            Book a 15-minute technical discovery call and we will demo relevant architectures and client results.
          </p>
        </div>
        <Link
          href="/contact?service=Website%20Development#consultation"
          className="flex-shrink-0 inline-flex items-center gap-2 bg-[#0D2D5B] text-white text-xs font-semibold px-6 py-3 rounded-full hover:bg-[#7A0D2E] transition-colors border border-[#D4A437]/50 shadow-xs"
        >
          <span>Schedule Live Demo</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#D4A437]" />
        </Link>
      </div>

      {/* Case Study Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="bg-white rounded-2xl border-2 border-[#D4A437]/60 max-w-2xl w-full shadow-2xl overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div
              className={`bg-gradient-to-r ${activeProject.accentBg} p-6 sm:p-8 text-white relative`}
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close case study"
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4A437] block">
                {activeProject.category} • {activeProject.client} ({activeProject.year})
              </span>
              <h3
                id="case-study-modal-title"
                className="font-serif text-2xl sm:text-3xl font-bold text-[#F7F0E6] mt-1.5 pr-8"
              >
                {activeProject.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#F7F0E6]/85 mt-2">
                {activeProject.tagline}
              </p>

              {/* Metrics Banner */}
              <div className="grid grid-cols-3 gap-3 mt-5 pt-5 border-t border-white/15">
                {activeProject.metrics.map((metric) => (
                  <div key={metric.label} className="bg-black/25 rounded-xl p-3 text-center">
                    <div className="font-serif text-lg sm:text-xl font-bold text-[#D4A437]">
                      {metric.value}
                    </div>
                    <div className="text-[10px] sm:text-xs text-[#F7F0E6]/85 mt-0.5">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8 space-y-5 text-xs sm:text-sm max-h-[65vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#FAF5EE] rounded-xl p-4 border border-[#D4A437]/30 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#7A0D2E]">
                    <ShieldCheck className="w-4 h-4" />
                    <span>The Challenge</span>
                  </div>
                  <p className="text-xs text-neutral-700 leading-relaxed">
                    {activeProject.challenge}
                  </p>
                </div>

                <div className="bg-[#FAF5EE] rounded-xl p-4 border border-[#D4A437]/30 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D2D5B]">
                    <BarChart3 className="w-4 h-4 text-[#D4A437]" />
                    <span>Our Solution</span>
                  </div>
                  <p className="text-xs text-neutral-700 leading-relaxed">
                    {activeProject.solution}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-[#D4A437]" />
                  <span>Key Deliverables</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeProject.deliverables.map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs text-neutral-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4A437] flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A]">
                  Technology Stack Used
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] bg-neutral-100 text-[#0D2D5B] font-semibold px-2.5 py-1 rounded-full border border-[#D4A437]/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="pt-4 border-t border-neutral-100 flex flex-col sm:flex-row items-center gap-3">
                <Link
                  href={`/contact?service=${encodeURIComponent(activeProject.serviceParam)}#consultation`}
                  className="w-full sm:flex-1 bg-[#7A0D2E] text-white text-xs font-semibold py-3 px-6 rounded-full hover:bg-[#6B0B28] transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 text-[#D4A437]" />
                  <span>Build Something Similar</span>
                </Link>
                <a
                  href={`https://wa.me/919887005885?text=${encodeURIComponent(
                    `Hello CRAFTTECH GLOBAL, I saw your "${activeProject.title}" portfolio project and would like to discuss a similar project.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto bg-[#25D366] text-white text-xs font-semibold py-3 px-6 rounded-full hover:bg-[#20ba59] transition-colors text-center"
                >
                  Discuss on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

