"use client";

import { Leaf, Radio, Sprout, Sun } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { FloatingIcon } from "@/components/motion";

export function HeroIllustration() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-lg">
      {/* Soft lime decorative glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-3xl bg-lime/20 blur-2xl"
      />

      <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-forest/70 p-4 shadow-2xl backdrop-blur-md sm:p-6">
        <svg
          viewBox="0 0 520 380"
          className="h-auto w-full rounded-2xl"
          role="img"
          aria-label="Illustration of terraced agricultural fields, growing crop sprout, sun, and field sensor points"
        >
          <defs>
            <linearGradient id="heroSkyGrad" x1="0" y1="0" x2="520" y2="380" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0E3B2E" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
            <linearGradient id="hillFront" x1="0" y1="240" x2="520" y2="380" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#065F46" />
              <stop offset="100%" stopColor="#0E3B2E" />
            </linearGradient>
          </defs>

          <rect width="520" height="380" rx="20" fill="url(#heroSkyGrad)" />

          {/* Sun glow */}
          <circle cx="420" cy="84" r="56" fill="#A3E635" fillOpacity="0.16" />
          <circle cx="420" cy="84" r="32" fill="#A3E635" />

          {/* Distant ridge */}
          <path
            d="M0 232C95 190 215 198 320 226C410 250 470 224 520 206V380H0V232Z"
            fill="#047857"
          />

          {/* Terraced foreground field */}
          <path
            d="M0 278C145 245 280 296 420 264C465 254 495 258 520 266V380H0V278Z"
            fill="url(#hillFront)"
          />

          {/* Furrow contour lines */}
          <path
            d="M28 318C165 292 315 330 492 296"
            stroke="#A3E635"
            strokeOpacity="0.45"
            strokeWidth="2.5"
            strokeDasharray="7 7"
            fill="none"
          />
          <path
            d="M40 348C190 326 335 356 496 328"
            stroke="#A3E635"
            strokeOpacity="0.28"
            strokeWidth="2"
            fill="none"
          />

          {/* Central plant stem & leaves */}
          <path
            d="M260 282V170"
            stroke="#A3E635"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M260 228C222 224 198 198 196 172C228 172 254 192 260 228Z"
            fill="#A3E635"
          />
          <path
            d="M260 206C298 202 324 176 326 148C294 148 266 170 260 206Z"
            fill="#BEF264"
          />
          <path
            d="M260 174C244 148 248 124 260 108C272 124 276 148 260 174Z"
            fill="#A3E635"
          />

          {/* Sensor nodes */}
          {[
            { cx: 120, cy: 272 },
            { cx: 260, cy: 286 },
            { cx: 405, cy: 268 },
          ].map((pt, idx) => (
            <g key={idx}>
              <circle
                cx={pt.cx}
                cy={pt.cy}
                r="14"
                fill="#A3E635"
                fillOpacity="0.22"
              />
              <circle cx={pt.cx} cy={pt.cy} r="6" fill="#A3E635" />
            </g>
          ))}
        </svg>

        {/* Floating decorative icons (6-9s loops) */}
        <FloatingIcon
          duration={6.8}
          yOffset={7}
          className="absolute top-6 left-6 rounded-xl border border-white/20 bg-white/85 p-2 text-forest shadow-md backdrop-blur-md"
        >
          <Leaf className="h-4 w-4 text-emerald" aria-hidden="true" />
        </FloatingIcon>

        <FloatingIcon
          duration={8.2}
          delay={0.6}
          yOffset={8}
          className="absolute top-8 right-8 rounded-xl border border-white/20 bg-white/85 p-2 text-forest shadow-md backdrop-blur-md"
        >
          <Sun className="h-4 w-4 text-amber-600" aria-hidden="true" />
        </FloatingIcon>

        <FloatingIcon
          duration={7.4}
          delay={1.1}
          yOffset={6}
          className="hidden sm:block absolute bottom-20 left-8 rounded-xl border border-white/20 bg-white/85 p-2 text-forest shadow-md backdrop-blur-md"
        >
          <Sprout className="h-4 w-4 text-emerald" aria-hidden="true" />
        </FloatingIcon>

        {/* Glassmorphism status overlay */}
        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/25 bg-white/85 px-4 py-3 text-charcoal backdrop-blur-md"
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-forest text-lime">
              <Radio className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold text-forest">
                Platform Preview Workspace
              </p>
              <p className="text-xs text-[#435249]">
                Demo &amp; rule-based tools labelled transparently
              </p>
            </div>
          </div>
          <span className="rounded-full bg-lime px-2.5 py-0.5 text-xs font-semibold text-charcoal">
            5 Modules
          </span>
        </motion.div>
      </div>
    </div>
  );
}
