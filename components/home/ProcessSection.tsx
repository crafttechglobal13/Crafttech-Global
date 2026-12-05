"use client";

import React from "react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/MotionPrimitives";

const GLOBAL_TRADE_STEPS = [
  "Product sourcing",
  "Selection and customisation",
  "Quality coordination",
  "Export coordination",
  "Delivery coordination",
];

const TECHNOLOGY_STEPS = [
  "Discovery",
  "Planning",
  "Design",
  "Development",
  "Testing and support",
];

export default function ProcessSection() {
  return (
    <section
      aria-labelledby="process-heading"
      className="py-20 sm:py-28 bg-white border-y border-[#D4AF37]/25"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-[#7A0F2E]">
            How We Work
          </span>
          <h2
            id="process-heading"
            className="font-serif text-3xl sm:text-5xl font-semibold text-[#1A1A1A]"
          >
            Structured for Global Delivery
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Global Trade Process */}
          <Reveal>
            <div className="rounded-3xl bg-[#F8F6EE] border border-[#D4AF37]/40 p-8 sm:p-10 h-full">
              <div className="flex items-center justify-between border-b border-[#D4AF37]/30 pb-5 mb-7">
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#7A0F2E]">
                    Division 01
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1A1A1A] mt-1">
                    Global Trade Process
                  </h3>
                </div>
                <div className="w-3 h-3 rounded-full bg-[#7A0F2E]" />
              </div>

              <StaggerGroup className="space-y-5">
                {GLOBAL_TRADE_STEPS.map((step, index) => (
                  <StaggerItem key={step}>
                    <div className="flex items-center gap-4 group">
                      <span className="w-9 h-9 rounded-full bg-[#7A0F2E] text-[#F8F6EE] font-serif text-sm font-semibold flex items-center justify-center flex-shrink-0 border border-[#D4AF37]/50">
                        0{index + 1}
                      </span>
                      <div className="flex-1 pb-3 border-b border-[#D4AF37]/20">
                        <p className="font-sans text-sm sm:text-base font-medium text-[#1A1A1A]">
                          {step}
                        </p>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </Reveal>

          {/* Technology Process */}
          <Reveal delay={0.1}>
            <div className="rounded-3xl bg-[#0B2D6B] text-[#F8F6EE] border border-[#D4AF37]/40 p-8 sm:p-10 h-full">
              <div className="flex items-center justify-between border-b border-white/15 pb-5 mb-7">
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#D4AF37]">
                    Division 02
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F8F6EE] mt-1">
                    Technology Process
                  </h3>
                </div>
                <div className="w-3 h-3 rounded-full bg-[#D4AF37]" />
              </div>

              <StaggerGroup className="space-y-5">
                {TECHNOLOGY_STEPS.map((step, index) => (
                  <StaggerItem key={step}>
                    <div className="flex items-center gap-4 group">
                      <span className="w-9 h-9 rounded-full bg-[#D4AF37] text-[#1A1A1A] font-serif text-sm font-semibold flex items-center justify-center flex-shrink-0">
                        0{index + 1}
                      </span>
                      <div className="flex-1 pb-3 border-b border-white/15">
                        <p className="font-sans text-sm sm:text-base font-medium text-[#F8F6EE]">
                          {step}
                        </p>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
