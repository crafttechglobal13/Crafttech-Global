"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/MotionPrimitives";

export default function TwoDivisionsSection() {
  return (
    <section
      aria-labelledby="two-divisions-heading"
      className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <Reveal className="text-center max-w-2xl mx-auto space-y-3 mb-12 sm:mb-16">
        <span className="text-xs font-semibold tracking-[0.25em] uppercase text-[#7A0F2E]">
          One Parent Brand • Two Equal Divisions
        </span>
        <h2
          id="two-divisions-heading"
          className="font-serif text-3xl sm:text-5xl font-semibold text-[#1A1A1A] tracking-tight"
        >
          Global Trade &amp; Technology
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* DIVISION 1: GLOBAL TRADE */}
        <Reveal delay={0.05}>
          <div className="group relative rounded-3xl overflow-hidden min-h-[460px] sm:min-h-[540px] bg-[#7A0F2E] border border-[#D4AF37]/45 shadow-2xl flex flex-col justify-end">
            <Image
              src="https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=1400&q=85"
              alt="Global Trade — The Art of Craft"
              fill
              className="object-cover object-center brightness-[0.55] group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#3B0615]/95 via-[#7A0F2E]/55 to-transparent" />

            {/* Restrained Gold Corner Rule */}
            <div className="relative z-10 p-8 sm:p-12 space-y-5">
              <div className="inline-flex items-center gap-2 border border-[#D4AF37]/50 bg-black/30 px-3.5 py-1 rounded-full">
                <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#D4AF37]">
                  Global Trade
                </span>
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F8F6EE] leading-tight">
                The Art of Craft.
              </h3>

              <p className="font-sans text-xs sm:text-sm text-[#F8F6EE]/85 leading-relaxed max-w-md">
                Handmade rugs, carpets, artisanal handicrafts, home décor, and lifestyle
                products—sourced from master artisans for international markets.
              </p>

              <div className="pt-2">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2.5 bg-[#F8F6EE] hover:bg-[#D4AF37] text-[#1A1A1A] text-xs sm:text-sm font-semibold px-7 py-3.5 rounded-full transition-all duration-300 shadow-lg"
                >
                  <span>Explore Global Trade</span>
                  <ArrowRight className="w-4 h-4 text-[#7A0F2E]" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>

        {/* DIVISION 2: TECHNOLOGY */}
        <Reveal delay={0.15}>
          <div className="group relative rounded-3xl overflow-hidden min-h-[460px] sm:min-h-[540px] bg-[#0B2D6B] border border-[#D4AF37]/45 shadow-2xl flex flex-col justify-end">
            <Image
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=85"
              alt="Technology — The Power of Innovation"
              fill
              className="object-cover object-center brightness-[0.42] group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06183A]/95 via-[#0B2D6B]/65 to-transparent" />

            <div className="relative z-10 p-8 sm:p-12 space-y-5">
              <div className="inline-flex items-center gap-2 border border-[#D4AF37]/50 bg-black/30 px-3.5 py-1 rounded-full">
                <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#D4AF37]">
                  Technology
                </span>
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F8F6EE] leading-tight">
                The Power of Innovation.
              </h3>

              <p className="font-sans text-xs sm:text-sm text-[#F8F6EE]/85 leading-relaxed max-w-md">
                Website development, Shopify &amp; Shopify apps, custom software, web &amp;
                mobile applications, UI/UX design, AI automation, and IT consulting.
              </p>

              <div className="pt-2">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2.5 bg-[#D4AF37] hover:bg-[#F8F6EE] text-[#1A1A1A] text-xs sm:text-sm font-semibold px-7 py-3.5 rounded-full transition-all duration-300 shadow-lg"
                >
                  <span>Explore Technology</span>
                  <ArrowRight className="w-4 h-4 text-[#0B2D6B]" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
