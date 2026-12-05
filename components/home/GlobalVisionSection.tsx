"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/MotionPrimitives";

export default function GlobalVisionSection() {
  return (
    <section
      aria-labelledby="global-vision-heading"
      className="py-20 sm:py-28 bg-[#F8F6EE]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Authentic Editorial Image */}
          <div className="lg:col-span-6">
            <Reveal>
              <div className="relative h-[380px] sm:h-[460px] rounded-3xl overflow-hidden shadow-xl border border-[#D4AF37]/40 bg-[#1A1A1A]">
                <Image
                  src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=85"
                  alt="Rooted in India, Designed for the World"
                  fill
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/75 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="inline-block text-[11px] font-semibold tracking-[0.22em] uppercase text-[#D4AF37] bg-black/50 backdrop-blur-xs px-3.5 py-1.5 rounded-full border border-[#D4AF37]/40">
                    India • International Markets
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: Editorial Copy */}
          <div className="lg:col-span-6 space-y-6">
            <Reveal>
              <span className="text-xs font-semibold tracking-[0.25em] uppercase text-[#7A0F2E]">
                Global Vision
              </span>
            </Reveal>

            <Reveal delay={0.1}>
              <h2
                id="global-vision-heading"
                className="font-serif text-4xl sm:text-5xl font-semibold text-[#1A1A1A] leading-tight"
              >
                Rooted in India.{" "}
                <span className="italic text-[#7A0F2E] font-normal">
                  Designed for the World.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.18}>
              <p className="font-sans text-sm sm:text-base text-[#1A1A1A]/80 leading-relaxed">
                From India&apos;s historic weaving and metalcraft centres to modern
                software studios, CraftTech Global bridges heritage and enterprise. We
                partner with international retailers, interior studios, and growing
                digital businesses with equal commitment to quality and clarity.
              </p>
            </Reveal>

            <Reveal delay={0.25}>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#7A0F2E] hover:text-[#0B2D6B] transition-colors border-b border-[#D4AF37] pb-1"
              >
                <span>Read Our Story</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
