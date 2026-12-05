"use client";

import React from "react";
import Image from "next/image";
import { Reveal } from "@/components/motion/MotionPrimitives";

export default function BrandPhilosophySection() {
  return (
    <section
      aria-labelledby="philosophy-heading"
      className="relative py-20 sm:py-28 bg-[#F8F6EE] bg-woven-subtle overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Oversized Editorial Typography */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <Reveal>
              <span className="inline-block text-xs font-semibold tracking-[0.25em] uppercase text-[#7A0F2E]">
                Our Philosophy
              </span>
            </Reveal>

            <Reveal delay={0.1}>
              <h2
                id="philosophy-heading"
                className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1A1A1A] leading-[1.08] tracking-tight"
              >
                Two Worlds.{" "}
                <span className="italic text-[#7A0F2E] font-normal">One Vision.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="w-24 h-[1px] bg-[#D4AF37]" />
            </Reveal>

            <Reveal delay={0.22}>
              <p className="font-sans text-sm sm:text-base text-[#1A1A1A]/80 leading-relaxed max-w-xl">
                CraftTech Global was founded on a singular conviction: timeless human
                craftsmanship and modern digital engineering belong together. Under one
                unified parent identity, we connect master artisans and global trade
                partners with high-craft software, commerce, and AI systems.
              </p>
            </Reveal>

            <Reveal delay={0.28}>
              <div className="grid grid-cols-2 gap-6 pt-2 max-w-md border-t border-[#D4AF37]/35">
                <div>
                  <p className="font-serif text-xl font-semibold text-[#7A0F2E]">
                    Heritage
                  </p>
                  <p className="text-xs text-[#1A1A1A]/70 mt-1">
                    Handmade rugs, carpets, handicrafts &amp; global exports.
                  </p>
                </div>
                <div>
                  <p className="font-serif text-xl font-semibold text-[#0B2D6B]">
                    Innovation
                  </p>
                  <p className="text-xs text-[#1A1A1A]/70 mt-1">
                    Websites, Shopify, custom software &amp; AI automation.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: Asymmetrical Image Placement */}
          <div className="lg:col-span-5 relative">
            <Reveal delay={0.15} y={30}>
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Stepped Geometric Gold Frame */}
                <div
                  className="hidden sm:block absolute -top-4 -right-4 w-full h-full border border-[#D4AF37]/60 rounded-2xl pointer-events-none"
                  aria-hidden="true"
                />
                <div className="relative h-[380px] sm:h-[460px] rounded-2xl overflow-hidden shadow-xl border border-[#D4AF37]/30 bg-[#1A1A1A]">
                  <Image
                    src="https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1000&q=85"
                    alt="Handcrafted Indian artistry and contemporary design"
                    fill
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/60 via-transparent to-transparent" />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
