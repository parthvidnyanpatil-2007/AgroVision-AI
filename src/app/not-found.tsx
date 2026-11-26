import Link from "next/link";
import { Compass, Home, LayoutDashboard } from "lucide-react";
import { Container } from "@/components/layout";
import { Badge, GlassCard } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-16 sm:py-24">
      <GlassCard className="mx-auto max-w-xl p-8 text-center sm:p-10">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald/12 text-emerald">
          <Compass className="h-7 w-7" aria-hidden="true" />
        </div>
        <Badge tone="lime">404 — Route not found</Badge>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-forest">
          We couldn&apos;t find that field view
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#526158]">
          The page you requested may have moved or does not exist. Use one of
          the routes below to continue exploring AgroVision AI.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Return Home
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-xl border border-[#dce4da] bg-white px-5 py-2.5 text-sm font-medium text-forest transition hover:bg-offwhite"
          >
            <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
            Open Dashboard
          </Link>
        </div>
      </GlassCard>
    </Container>
  );
}
