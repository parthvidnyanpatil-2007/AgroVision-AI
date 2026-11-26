"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X, Sprout } from "lucide-react";
import type { NavItem } from "@/types";
import { SITE_CONFIG } from "@/lib/constants";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  items: NavItem[];
  pathname: string;
}

export function MobileMenu({
  isOpen,
  onClose,
  items,
  pathname,
}: MobileMenuProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-forest/45 backdrop-blur-xs"
          />

          <motion.nav
            initial={prefersReduced ? { opacity: 1 } : { x: "100%" }}
            animate={{ x: 0, opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { x: "100%" }}
            transition={{
              duration: prefersReduced ? 0 : 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="fixed right-0 top-0 bottom-0 flex w-72 max-w-[85vw] flex-col bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#dce4da] pb-4">
              <Link
                href="/"
                onClick={onClose}
                className="flex items-center gap-2 font-bold text-forest"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-forest text-lime">
                  <Sprout className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>{SITE_CONFIG.name}</span>
              </Link>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="rounded-lg p-2 text-charcoal hover:bg-offwhite"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <ul className="mt-6 flex flex-1 flex-col gap-1.5">
              {items.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      aria-current={isActive ? "page" : undefined}
                      className={`block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-forest text-white"
                          : "text-charcoal hover:bg-offwhite"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <p className="border-t border-[#dce4da] pt-4 text-xs text-[#526158]">
              {SITE_CONFIG.tagline}
            </p>
          </motion.nav>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
