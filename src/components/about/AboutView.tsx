import Link from "next/link";
import { CheckCircle2, Compass, Cpu, Layers, Target } from "lucide-react";
import {
  ABOUT_CONTENT,
  FEATURE_STATUS_MATRIX,
  QUALITATIVE_BENEFITS,
  ROADMAP_PHASES,
} from "@/lib/data/about";
import { Container, Section } from "@/components/layout";
import { Reveal } from "@/components/motion";
import { Badge, DemoBadge, GlassCard } from "@/components/ui";

export function AboutView() {
  return (
    <>
      <Container className="py-10 sm:py-14">
        <Reveal>
          <div className="max-w-3xl">
            <Badge tone="emerald">About AgroVision AI</Badge>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-forest sm:text-4xl">
              Transparent Smart-Agriculture Engineering
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#526158]">
              AgroVision AI is built around honest capability reporting—clearly
              distinguishing real UI workflows and deterministic rule engines
              from demonstration placeholders and planned machine-learning
              endpoints.
            </p>
          </div>
        </Reveal>

        {/* Mission, Vision, Technology */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <Reveal delay={0.05}>
            <GlassCard className="h-full p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald/12 text-emerald">
                <Target className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-lg font-bold text-forest">Mission</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#435249]">
                {ABOUT_CONTENT.mission}
              </p>
            </GlassCard>
          </Reveal>

          <Reveal delay={0.1}>
            <GlassCard className="h-full p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald/12 text-emerald">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-lg font-bold text-forest">Vision</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#435249]">
                {ABOUT_CONTENT.vision}
              </p>
            </GlassCard>
          </Reveal>

          <Reveal delay={0.15}>
            <GlassCard className="h-full p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald/12 text-emerald">
                <Cpu className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-lg font-bold text-forest">
                Technology Overview
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#435249]">
                {ABOUT_CONTENT.technologyOverview}
              </p>
            </GlassCard>
          </Reveal>
        </div>
      </Container>

      {/* Feature Status Table */}
      <Section tone="white">
        <Reveal>
          <div className="max-w-2xl">
            <Badge tone="lime">Capability Matrix</Badge>
            <h2 className="mt-3 text-2xl font-bold text-forest sm:text-3xl">
              Feature Implementation Status
            </h2>
            <p className="mt-2 text-sm text-[#526158]">
              Every module in AgroVision AI is explicitly categorized as Real,
              Rule-based demo, Demo, or Planned.
            </p>
          </div>
        </Reveal>

        <GlassCard className="mt-8 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="border-b border-[#dce4da] bg-offwhite text-xs font-semibold uppercase tracking-wider text-forest">
                <tr>
                  <th scope="col" className="px-5 py-4">
                    Feature
                  </th>
                  <th scope="col" className="px-5 py-4">
                    Status
                  </th>
                  <th scope="col" className="px-5 py-4">
                    Implementation Notes
                  </th>
                  <th scope="col" className="px-5 py-4">
                    Route
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#dce4da]">
                {FEATURE_STATUS_MATRIX.map((row) => (
                  <tr key={row.feature} className="hover:bg-offwhite/50">
                    <td className="px-5 py-4 font-semibold text-forest">
                      {row.feature}
                    </td>
                    <td className="px-5 py-4">
                      <DemoBadge status={row.status} compact />
                    </td>
                    <td className="px-5 py-4 text-[#435249]">
                      {row.implementationNote}
                    </td>
                    <td className="px-5 py-4">
                      <Link
                        href={row.route}
                        className="font-medium text-emerald hover:underline"
                      >
                        {row.route}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </Section>

      {/* Qualitative Benefits */}
      <Section>
        <Reveal>
          <div className="max-w-2xl">
            <Badge tone="emerald">Grower Value</Badge>
            <h2 className="mt-3 text-2xl font-bold text-forest sm:text-3xl">
              How the platform supports farming workflows
            </h2>
            <p className="mt-2 text-sm text-[#526158]">
              Qualitative design goals—without speculative yield percentages or
              unverified outcome claims.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {QUALITATIVE_BENEFITS.map((benefit, idx) => (
            <Reveal key={benefit.title} delay={idx * 0.06}>
              <GlassCard className="h-full p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-base font-bold text-forest">
                      {benefit.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#526158]">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Roadmap */}
      <Section tone="white">
        <Reveal>
          <div className="max-w-2xl">
            <Badge tone="lime">Model Integration Roadmap</Badge>
            <h2 className="mt-3 text-2xl font-bold text-forest sm:text-3xl">
              Path to connecting live AI models
            </h2>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {ROADMAP_PHASES.map((phase, index) => (
            <Reveal key={phase.phase} delay={index * 0.08}>
              <GlassCard className="flex h-full flex-col p-6">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                  {phase.phase}
                </div>
                <h3 className="mt-3 text-lg font-bold text-forest">
                  {phase.title}
                </h3>
                <p className="mt-2 text-sm text-[#526158]">{phase.summary}</p>
                <ul className="mt-4 space-y-2 border-t border-[#dce4da] pt-4 text-xs text-[#435249]">
                  {phase.milestones.map((m) => (
                    <li key={m} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
