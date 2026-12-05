"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/motion/MotionPrimitives";

export default function WovenTransitionSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-label="From Woven Threads to Digital Architecture"
      className="relative py-16 sm:py-24 bg-[#1A1A1A] text-[#F8F6EE] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <Reveal className="space-y-3 max-w-2xl mx-auto">
          <span className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#D4AF37]">
            Signature Brand Bridge
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F8F6EE]">
            From Woven Threads to Digital Architecture
          </h2>
        </Reveal>

        {/* Animated SVG: Organic woven curves on the left -> crisp geometric circuit lines on the right */}
        <div className="relative w-full max-w-5xl mx-auto py-4">
          <svg
            viewBox="0 0 1000 180"
            fill="none"
            className="w-full h-auto"
            aria-hidden="true"
          >
            {/* Thread 1 (Maroon -> Gold -> Geometric) */}
            <motion.path
              d="M20 90 C 120 30, 220 150, 340 90 C 420 50, 460 90, 520 90 L 660 90 L 700 50 L 860 50 L 900 90 L 980 90"
              stroke="#7A0F2E"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0.3 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            />
            {/* Thread 2 (Gold) */}
            <motion.path
              d="M20 115 C 140 165, 240 25, 360 105 C 430 140, 480 115, 560 115 L 720 115 L 760 145 L 900 145 L 940 115 L 980 115"
              stroke="#D4AF37"
              strokeWidth="2"
              strokeLinecap="round"
              initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0.3 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            />
            {/* Thread 3 (Navy) */}
            <motion.path
              d="M20 65 C 130 15, 250 135, 370 70 C 440 35, 490 65, 580 65 L 640 65 L 680 30 L 840 30 L 880 65 L 980 65"
              stroke="#0B2D6B"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0.3 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            />
            {/* Nodes */}
            <circle cx="520" cy="90" r="4" fill="#D4AF37" />
            <circle cx="700" cy="50" r="4" fill="#D4AF37" />
            <circle cx="860" cy="50" r="4" fill="#D4AF37" />
            <circle cx="760" cy="145" r="4" fill="#D4AF37" />
            <circle cx="840" cy="30" r="4" fill="#D4AF37" />
          </svg>

          <div className="flex justify-between text-[11px] uppercase tracking-[0.2em] text-[#D4AF37]/80 mt-2 px-2">
            <span>Artisanal Loom</span>
            <span>Digital Grid</span>
          </div>
        </div>
      </div>
    </section>
  );
}
