"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Layers, Sparkles } from "lucide-react";
import { TECH_SERVICES_DATA } from "@/lib/database/techServicesData";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/MotionPrimitives";

const CONCEPT_SHOWCASES = [
  {
    id: "concept-commerce",
    label: "Concept Demonstration • E-Commerce & Shopify",
    title: "Luxury Heritage Storefront & Multi-Currency Checkout",
    summary:
      "Bespoke Next.js & Shopify architecture engineered for international craft brands with editorial storytelling and fast global checkout.",
    stack: ["Next.js", "Shopify Storefront API", "Tailwind CSS", "Global Currencies"],
    accent: "from-[#0B2D6B] to-[#143D8A]",
  },
  {
    id: "concept-software",
    label: "Concept Demonstration • Custom Software & AI",
    title: "Export Operations & AI Workflow Portal",
    summary:
      "Unified operations dashboard automating order tracking, inventory coordination, and AI-assisted customer & supplier communication.",
    stack: ["TypeScript", "REST & GraphQL", "AI Automation", "Role-Based Access"],
    accent: "from-[#1A1A1A] to-[#0B2D6B]",
  },
  {
    id: "concept-mobile",
    label: "Concept Demonstration • Web & Mobile Apps",
    title: "Cross-Platform Client & Catalogue Companion",
    summary:
      "Responsive web and mobile experience enabling trade buyers to browse curated collections, request customisations, and track shipments.",
    stack: ["React Native", "PWA", "Real-Time Sync", "UI/UX System"],
    accent: "from-[#0B2D6B] to-[#7A0F2E]",
  },
];

export default function TechShowcaseSection() {
  const [activeConcept, setActiveConcept] = useState(0);

  return (
    <section
      id="tech-services"
      aria-labelledby="tech-showcase-heading"
      className="relative py-20 sm:py-28 bg-[#0B2D6B] text-[#F8F6EE] overflow-hidden scroll-mt-24"
    >
      {/* Subtle Geometric Grid */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #D4AF37 1px, transparent 1px), linear-gradient(to bottom, #D4AF37 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase text-[#D4AF37]">
              <Sparkles className="w-3.5 h-3.5" />
              Technology &amp; Digital Solutions
            </span>
            <h2
              id="tech-showcase-heading"
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#F8F6EE] leading-tight"
            >
              Building What&apos;s Next.
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#F8F6EE]/80 leading-relaxed">
              Full-stack engineering, Shopify ecosystems, custom software, UI/UX design,
              AI automation, and IT consulting—built with the same precision as our craft.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-[#D4AF37] hover:bg-[#F8F6EE] text-[#1A1A1A] text-xs sm:text-sm font-semibold px-6 py-3 rounded-full transition-all shadow-lg"
            >
              <span>Explore All Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact?service=General%20Technology%20Consultation#consultation"
              className="inline-flex items-center gap-2 bg-transparent hover:bg-white/10 text-[#F8F6EE] text-xs sm:text-sm font-semibold px-6 py-3 rounded-full border border-[#D4AF37]/60 transition-all"
            >
              <span>Start a Tech Project</span>
            </Link>
          </div>
        </Reveal>

        {/* Portfolio Centrepiece (Concept Demonstrations) */}
        <Reveal delay={0.1}>
          <div className="rounded-3xl bg-[#F8F6EE] text-[#1A1A1A] p-6 sm:p-10 shadow-2xl border border-[#D4AF37]/50">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-stretch">
              {/* Left: Interactive Mockup Stage */}
              <div
                className={`lg:w-7/12 rounded-2xl bg-gradient-to-br ${CONCEPT_SHOWCASES[activeConcept].accent} p-6 sm:p-8 text-[#F8F6EE] flex flex-col justify-between min-h-[300px] sm:min-h-[340px] relative overflow-hidden border border-[#D4AF37]/40`}
              >
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/40" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  </div>
                  <span className="text-[10px] sm:text-xs font-medium tracking-wider uppercase text-[#D4AF37] bg-black/30 px-3 py-1 rounded-full">
                    {CONCEPT_SHOWCASES[activeConcept].label}
                  </span>
                </div>

                <div className="my-auto py-6 space-y-4">
                  <div className="w-11 h-11 rounded-xl bg-white/10 border border-[#D4AF37]/40 flex items-center justify-center">
                    <Layers className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold leading-snug">
                    {CONCEPT_SHOWCASES[activeConcept].title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#F8F6EE]/85 leading-relaxed max-w-xl">
                    {CONCEPT_SHOWCASES[activeConcept].summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/15">
                  {CONCEPT_SHOWCASES[activeConcept].stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-medium px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#F8F6EE]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right: Selector Tabs */}
              <div className="lg:w-5/12 flex flex-col justify-between space-y-4">
                <div className="space-y-1">
                  <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#7A0F2E]">
                    Capability Showcase
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-[#1A1A1A]">
                    Architecture &amp; Concept Demonstrations
                  </h3>
                  <p className="text-xs text-neutral-600">
                    Select a demonstration below to inspect our technical approach.
                  </p>
                </div>

                <div className="space-y-3">
                  {CONCEPT_SHOWCASES.map((item, idx) => {
                    const isActive = idx === activeConcept;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveConcept(idx)}
                        className={`w-full text-left p-4 rounded-xl border transition-all duration-200 ${
                          isActive
                            ? "bg-[#0B2D6B] text-[#F8F6EE] border-[#0B2D6B] shadow-md"
                            : "bg-white text-[#1A1A1A] border-[#D4AF37]/30 hover:border-[#0B2D6B]/50"
                        }`}
                      >
                        <p
                          className={`text-[10px] font-semibold uppercase tracking-wider mb-1 ${
                            isActive ? "text-[#D4AF37]" : "text-[#7A0F2E]"
                          }`}
                        >
                          {item.label}
                        </p>
                        <p className="font-serif text-base font-semibold">{item.title}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Core Capabilities Grid (9 Services) */}
        <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TECH_SERVICES_DATA.map((service) => {
            const Icon = service.icon;
            return (
              <StaggerItem key={service.id}>
                <div className="group h-full rounded-2xl bg-white/5 hover:bg-white/10 border border-[#D4AF37]/25 hover:border-[#D4AF37]/70 p-6 transition-all duration-300 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="w-11 h-11 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#F8F6EE]">
                      {service.title}
                    </h3>
                    <p className="text-xs text-[#F8F6EE]/75 leading-relaxed">
                      {service.shortDesc}
                    </p>
                  </div>

                  <div className="pt-5 mt-5 border-t border-white/10">
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.serviceParam)}#consultation`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4AF37] hover:text-[#F8F6EE] transition-colors"
                    >
                      <span>Inquire Service</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
