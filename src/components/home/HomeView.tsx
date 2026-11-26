"use client";

import Link from "next/link";
import {
  ArrowRight,
  CloudSun,
  LayoutDashboard,
  MessageSquare,
  ScanSearch,
  Sprout,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import {
  HOW_IT_WORKS_STEPS,
  ILLUSTRATIVE_TESTIMONIALS,
  PLATFORM_FEATURES,
  PLATFORM_STATS,
  SITE_CONFIG,
  SOLUTION_CARDS,
} from "@/lib/constants";
import {
  AnimatedCounter,
  HoverLift,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion";
import { Container, Section } from "@/components/layout";
import { Badge, ButtonLink, DemoBadge, GlassCard } from "@/components/ui";
import { HeroIllustration } from "./HeroIllustration";

const FEATURE_ICONS = {
  scan: ScanSearch,
  sprout: Sprout,
  cloudSun: CloudSun,
  layoutDashboard: LayoutDashboard,
  messageSquare: MessageSquare,
} as const;

const FEATURE_PREVIEW_ART = [
  "/images/crop-leaf-blight.svg",
  "/images/crop-leaf-healthy.svg",
  "/images/farm-field-banner.svg",
  "/images/farm-field-banner.svg",
  "/images/crop-leaf-rust.svg",
] as const;

export function HomeView() {
  const prefersReduced = useReducedMotion();

  const heroChildTransition = (delay: number) =>
    prefersReduced
      ? { duration: 0 }
      : { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <>
      {/* Hero Band */}
      <section className="relative overflow-hidden bg-gradient-to-br from-forest via-[#0D4A38] to-emerald text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-lime/15 blur-3xl"
        />
        <Container className="relative py-14 sm:py-20 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <motion.div
                initial={prefersReduced ? undefined : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={heroChildTransition(0)}
              >
                <Badge tone="lime" className="mb-4">
                  {SITE_CONFIG.tagline}
                </Badge>
              </motion.div>

              <motion.h1
                initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={heroChildTransition(0.1)}
                className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
              >
                {SITE_CONFIG.heroHeadline}
              </motion.h1>

              <motion.p
                initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={heroChildTransition(0.2)}
                className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg"
              >
                AgroVision AI brings crop selection scoring, foliar disease
                workflow previews, weather intelligence, farm telemetry charts,
                and a farming Q&amp;A assistant together in one clear platform.
              </motion.p>

              <motion.div
                initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={heroChildTransition(0.3)}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <a
                  href="#features"
                  className="inline-flex items-center gap-2 rounded-2xl bg-lime px-6 py-3.5 text-sm font-semibold text-charcoal shadow-sm transition hover:brightness-95"
                >
                  Explore Platform
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <ButtonLink
                  href="/dashboard"
                  variant="outline"
                  size="lg"
                  className="border-white/30 bg-white/10 text-white hover:bg-white/20"
                >
                  Get Started
                </ButtonLink>
              </motion.div>
            </div>

            <div className="lg:col-span-5">
              <HeroIllustration />
            </div>
          </div>
        </Container>
      </section>

      {/* Platform Facts / Statistics */}
      <Section tone="white" className="py-10 sm:py-14">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-forest">Platform Architecture</h2>
          <p className="text-xs text-[#526158]">
            Figures describe the AgroVision AI software platform itself.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          {PLATFORM_STATS.map((stat) => (
            <GlassCard key={stat.id} className="p-6">
              <p className="text-3xl font-extrabold text-forest sm:text-4xl">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </p>
              <h3 className="mt-2 text-base font-semibold text-charcoal">
                {stat.label}
              </h3>
              <p className="mt-1 text-sm text-[#526158]">{stat.description}</p>
            </GlassCard>
          ))}
        </div>
      </Section>

      {/* Platform Features */}
      <Section id="features">
        <Reveal>
          <div className="max-w-2xl">
            <Badge tone="emerald">Platform Modules</Badge>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-forest sm:text-4xl">
              Five focused tools for daily farm decisions
            </h2>
            <p className="mt-3 text-base text-[#526158]">
              Every module separates interactive demonstration logic from planned
              live inference services and displays its mode openly.
            </p>
          </div>
        </Reveal>

        <StaggerGroup
          staggerDelay={0.08}
          className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {PLATFORM_FEATURES.map((feature, index) => {
            const Icon = FEATURE_ICONS[feature.iconName];
            const previewSrc =
              FEATURE_PREVIEW_ART[index % FEATURE_PREVIEW_ART.length];

            return (
              <StaggerItem key={feature.id}>
                <HoverLift className="h-full">
                  <Link
                    href={feature.href}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#dce4da] bg-white shadow-[0_8px_30px_rgb(14,59,46,0.05)] transition-shadow hover:shadow-[0_14px_38px_rgb(14,59,46,0.11)]"
                  >
                    <div className="relative h-36 overflow-hidden bg-forest">
                      <motion.img
                        src={previewSrc}
                        alt={`${feature.title} visual illustration`}
                        initial={prefersReduced ? undefined : { scale: 1.06, opacity: 0.7 }}
                        whileInView={prefersReduced ? undefined : { scale: 1, opacity: 1 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-3 right-3">
                        <DemoBadge status={feature.status} compact />
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald/12 text-emerald">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <h3 className="text-lg font-bold text-forest">
                          {feature.title}
                        </h3>
                      </div>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-[#526158]">
                        {feature.description}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald group-hover:underline">
                        Open {feature.title}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </HoverLift>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Section>

      {/* How It Works */}
      <Section tone="white">
        <Reveal>
          <div className="max-w-2xl">
            <Badge tone="lime">Workflow</Badge>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-forest sm:text-4xl">
              How AgroVision AI works
            </h2>
          </div>
        </Reveal>

        <div className="relative mt-10">
          {/* Connecting line that draws in on scroll */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-8 right-12 left-12 h-0.5 bg-[#dce4da]"
          >
            <motion.div
              initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{ originX: 0 }}
              className="h-full w-full bg-emerald"
            />
          </div>

          <div className="relative grid gap-6 md:grid-cols-3">
            {HOW_IT_WORKS_STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.1}>
                <GlassCard className="h-full p-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-forest text-sm font-bold text-lime">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-forest">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#526158]">
                    {item.description}
                  </p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* AI-Powered Solutions */}
      <Section>
        <Reveal>
          <div className="max-w-2xl">
            <Badge tone="emerald">Capability Transparency</Badge>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-forest sm:text-4xl">
              AI-powered solutions &amp; current status
            </h2>
            <p className="mt-3 text-base text-[#526158]">
              Clear distinction between active demonstration logic, rule-based
              engines, and planned model endpoints.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {SOLUTION_CARDS.map((card, index) => (
            <Reveal key={card.id} delay={index * 0.08}>
              <GlassCard className="flex h-full flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <DemoBadge status={card.status} compact />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-forest">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-charcoal">
                    {card.capability}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#526158]">
                    {card.explanation}
                  </p>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Illustrative Testimonials */}
      <Section tone="white">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Badge tone="lime">Sample content - illustrative</Badge>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-forest sm:text-4xl">
                Example grower workflows
              </h2>
            </div>
            <p className="text-xs font-medium text-[#526158]">
              Illustrative sample personas — not claims from real farms.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {ILLUSTRATIVE_TESTIMONIALS.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08}>
              <GlassCard className="flex h-full flex-col justify-between p-6">
                <div>
                  <span className="inline-block rounded-full bg-offwhite px-2.5 py-0.5 text-[11px] font-semibold text-charcoal border border-[#dce4da]">
                    {item.label}
                  </span>
                  <blockquote className="mt-4 text-sm leading-relaxed text-charcoal">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>
                <div className="mt-5 border-t border-[#dce4da] pt-4">
                  <p className="text-sm font-semibold text-forest">
                    {item.persona}
                  </p>
                  <p className="text-xs text-[#526158]">{item.regionLabel}</p>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* CTA Band */}
      <Section tone="forest" className="bg-gradient-to-r from-forest to-emerald">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Ready to explore AgroVision AI?
            </h2>
            <p className="mt-2 max-w-xl text-sm text-white/85 sm:text-base">
              Inspect sample farm telemetry in the dashboard or test the
              rule-based crop advisor with your own soil numbers.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/crop-recommendation" variant="lime" size="lg">
              Try Crop Advisor
            </ButtonLink>
            <ButtonLink
              href="/about"
              variant="outline"
              size="lg"
              className="border-white/30 bg-white/10 text-white hover:bg-white/20"
            >
              Read Transparency Matrix
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
