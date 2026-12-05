"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HeroEditorial() {
  return (
    <section
      aria-label="CraftTech Global Cinematic Silk Hero"
      className="relative w-full min-h-[88vh] lg:min-h-[94vh] flex items-center overflow-hidden bg-[#1A050B]"
    >
      {/* Photorealistic Burgundy Satin Silk Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero/burgundy-silk.jpg"
          alt="Deep burgundy satin silk fabric with flowing diagonal folds"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Subtle slow studio lighting sheen across the folds (disabled for reduced-motion) */}
        <div
          aria-hidden="true"
          className="animate-silk-sheen absolute -inset-12 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 55% 45% at 68% 42%, rgba(212, 175, 55, 0.22) 0%, rgba(248, 246, 238, 0.06) 45%, transparent 75%)",
          }}
        />

        {/* Controlled left-side readability scrim */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#120408]/80 via-[#120408]/35 to-transparent pointer-events-none" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="max-w-3xl space-y-6 sm:space-y-8">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-3 border border-[#D4AF37]/50 bg-black/35 backdrop-blur-xs px-4 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
            <span className="text-[11px] sm:text-xs font-medium tracking-[0.26em] text-[#D4AF37] uppercase">
              CRAFT • DESIGN • TECHNOLOGY
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-semibold text-white leading-[1.08] tracking-tight">
            Crafting Possibilities.
            <br />
            <span className="italic text-[#D4AF37] font-normal">
              Connecting the World.
            </span>
          </h1>

          {/* Supporting Description in High-Contrast Ivory Cream */}
          <p className="font-sans text-sm sm:text-lg text-[#F8F6EE] leading-relaxed max-w-2xl font-normal">
            From thoughtfully crafted products to innovative digital solutions, we bring
            craftsmanship, design and technology together for global opportunities.
          </p>

          {/* CTAs: Gold Primary + Ivory Outline Secondary */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center gap-2.5 bg-[#D4AF37] hover:bg-[#E5C158] text-[#1A1A1A] px-7 py-3.5 rounded-full font-sans text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 shadow-lg hover:-translate-y-0.5"
            >
              <span>Explore Global Trade</span>
              <ArrowRight className="w-4 h-4 text-[#1A1A1A]" />
            </Link>

            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2.5 bg-transparent hover:bg-[#F8F6EE]/10 text-[#F8F6EE] px-7 py-3.5 rounded-full font-sans text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 border border-[#F8F6EE]/75 hover:border-[#F8F6EE] hover:-translate-y-0.5"
            >
              <span>Discover Technology</span>
              <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Fine Gold Rule */}
      <div className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent" />
    </section>
  );
}
