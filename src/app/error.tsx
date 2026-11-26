"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertOctagon, Home, RotateCcw } from "lucide-react";
import { Container } from "@/components/layout";
import { Button, GlassCard } from "@/components/ui";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("AgroVision route error:", error);
  }, [error]);

  return (
    <Container className="py-16 sm:py-24">
      <GlassCard className="mx-auto max-w-xl p-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100 text-red-700">
          <AlertOctagon className="h-7 w-7" aria-hidden="true" />
        </div>
        <h1 className="text-2xl font-bold text-forest">
          Something went wrong
        </h1>
        <p className="mt-2 text-sm text-[#526158]">
          An unexpected error interrupted this page. You can retry loading the
          view or return to the platform home page.
        </p>
        {error.message ? (
          <p className="mt-4 rounded-xl border border-[#dce4da] bg-offwhite px-3.5 py-2 text-xs text-charcoal">
            {error.message}
          </p>
        ) : null}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button onClick={reset} variant="primary">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Try again
          </Button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-[#dce4da] bg-white px-5 py-2.5 text-sm font-medium text-forest hover:bg-offwhite"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
        </div>
      </GlassCard>
    </Container>
  );
}
