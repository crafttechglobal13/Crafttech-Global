"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Globe2, Laptop } from "lucide-react";
import { Reveal } from "@/components/motion/MotionPrimitives";

export default function DualContactSection() {
  return (
    <section
      aria-labelledby="dual-contact-heading"
      className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <Reveal className="text-center max-w-2xl mx-auto space-y-3 mb-12 sm:mb-14">
        <span className="text-xs font-semibold tracking-[0.25em] uppercase text-[#7A0F2E]">
          Start a Conversation
        </span>
        <h2
          id="dual-contact-heading"
          className="font-serif text-3xl sm:text-5xl font-semibold text-[#1A1A1A]"
        >
          Let&apos;s Create Something Meaningful.
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Global Trade Enquiry */}
        <Reveal>
          <div className="rounded-3xl bg-[#7A0F2E] text-[#F8F6EE] p-8 sm:p-10 border border-[#D4AF37]/45 shadow-xl flex flex-col justify-between space-y-8 h-full">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white/10 border border-[#D4AF37]/40 flex items-center justify-center">
                <Globe2 className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <span className="inline-block text-[11px] font-semibold tracking-[0.22em] uppercase text-[#D4AF37]">
                Global Trade
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold">
                Sourcing, Wholesale &amp; Exports
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[#F8F6EE]/85 leading-relaxed">
                For product sourcing, wholesale, customisation and export enquiries
                across rugs, carpets, handicrafts, and home décor.
              </p>
            </div>

            <div>
              <Link
                href="/contact?type=trade#consultation"
                className="inline-flex items-center gap-2.5 bg-[#F8F6EE] hover:bg-[#D4AF37] text-[#1A1A1A] text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-full transition-all shadow-md"
              >
                <span>Enquire for Global Trade</span>
                <ArrowRight className="w-4 h-4 text-[#7A0F2E]" />
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Technology Enquiry */}
        <Reveal delay={0.1}>
          <div className="rounded-3xl bg-[#0B2D6B] text-[#F8F6EE] p-8 sm:p-10 border border-[#D4AF37]/45 shadow-xl flex flex-col justify-between space-y-8 h-full">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white/10 border border-[#D4AF37]/40 flex items-center justify-center">
                <Laptop className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <span className="inline-block text-[11px] font-semibold tracking-[0.22em] uppercase text-[#D4AF37]">
                Technology
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold">
                Websites, Shopify &amp; Software
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[#F8F6EE]/85 leading-relaxed">
                For websites, Shopify stores &amp; apps, custom software, web &amp; mobile
                applications, AI automation, and digital projects.
              </p>
            </div>

            <div>
              <Link
                href="/contact?service=General%20Technology%20Consultation#consultation"
                className="inline-flex items-center gap-2.5 bg-[#D4AF37] hover:bg-[#F8F6EE] text-[#1A1A1A] text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-full transition-all shadow-md"
              >
                <span>Enquire for Technology</span>
                <ArrowRight className="w-4 h-4 text-[#0B2D6B]" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
