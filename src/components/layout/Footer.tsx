import Link from "next/link";
import { Mail, Sprout } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/lib/constants";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-forest text-white">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-lime">
                <Sprout className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-lg font-bold tracking-tight">
                {SITE_CONFIG.name}
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/80">
              {SITE_CONFIG.tagline} A transparent smart-farming interface
              organizing crop matching, weather forecasts, and field scouting
              workflows.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-lime">
              Platform Pages
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/80 transition-colors hover:text-white hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-lime">
              Contact & Notice
            </h2>
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="mt-3 inline-flex items-center gap-2 text-sm text-white/90 hover:text-white hover:underline"
            >
              <Mail className="h-4 w-4 text-lime" aria-hidden="true" />
              {SITE_CONFIG.contactEmail}
            </a>
            <p className="mt-3 rounded-xl border border-white/15 bg-white/5 p-3 text-xs leading-relaxed text-white/80">
              {SITE_CONFIG.disclaimerNote}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {SITE_CONFIG.name}. Smart Agriculture Platform.</p>
          <p>Demo & rule-based tools are clearly marked across every route.</p>
        </div>
      </Container>
    </footer>
  );
}
