"use client";

import Link from "next/link";
import { useVedachal } from "@/context/VedachalContext";

export function Footer() {
  const { openReservation, openWaitlist } = useVedachal();

  return (
    <footer className="relative overflow-hidden border-t border-[#d4af37]/20 bg-[#050404] pt-20 pb-24 text-[#f4ece1] md:pb-12">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#24080d]/30 to-transparent" />

      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-10">
        {/* Top Row */}
        <div className="grid grid-cols-1 gap-10 border-b border-[#d4af37]/15 pb-14 md:grid-cols-3">
          <div>
            <p className="text-[11px] tracking-[0.28em] uppercase text-[#d4af37]">
              Inaugural Sanctuary
            </p>
            <h3 className="mt-3 font-serif text-2xl font-light text-[#f4ece1]">
              Gwalior, Madhya Pradesh
            </h3>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#a89985]">
              A culinary journey inspired by the Vedas, Puranas &amp; Upanishads —
              uniting sacred Indian dining, artisanal coffee, and molecular craft
              mocktails.
            </p>
          </div>

          <div>
            <p className="text-[11px] tracking-[0.28em] uppercase text-[#d4af37]">
              Explore Vedachal
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                { href: "/menu", label: "Interactive Menu" },
                { href: "/our-space", label: "Our Space" },
                { href: "/waitlist", label: "VIP Waitlist" },
                { href: "/franchise", label: "Franchise Enquiry" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="btn-apple-glass rounded-full border border-[#d4af37]/25 px-4 py-1.5 text-xs tracking-[0.14em] uppercase text-[#d8cbb8] transition hover:border-[#d4af37] hover:text-[#f1d98a]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end">
            <p className="text-[11px] tracking-[0.28em] uppercase text-[#d4af37]">
              Concierge &amp; Access
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openReservation("Main Dining Hall")}
                className="rounded-full border border-[#d4af37]/60 bg-[#2b090f] px-5 py-2 text-xs tracking-[0.18em] uppercase text-[#f1d98a] transition hover:border-[#f1d98a]"
              >
                [ Reserve Table ]
              </button>
              <button
                type="button"
                onClick={openWaitlist}
                className="rounded-full border border-[#d4af37]/30 px-5 py-2 text-xs tracking-[0.18em] uppercase text-[#f4ece1] transition hover:border-[#d4af37]"
              >
                VIP Waitlist
              </button>
            </div>
          </div>
        </div>

        {/* Giant Watermark Logo (Foundré signature) */}
        <div className="select-none py-10 text-center">
          <div className="font-display text-[13vw] leading-none tracking-[0.16em] text-[#d4af37]/[0.09] sm:text-[11vw]">
            VEDACHAL<sup className="text-[3vw]">™</sup>
          </div>
        </div>

        {/* Bottom Copyright + Pill Links */}
        <div className="flex flex-col items-center justify-between gap-4 pt-4 text-xs text-[#8a7d6d] sm:flex-row">
          <p>© 2026 Vedachal™ — Premium Vegetarian Cuisine. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/waitlist"
              className="rounded-full border border-[#d4af37]/20 px-3.5 py-1 text-[11px] tracking-wider transition hover:border-[#d4af37]/60 hover:text-[#f1d98a]"
            >
              Inaugural Terms
            </Link>
            <Link
              href="/franchise"
              className="rounded-full border border-[#d4af37]/20 px-3.5 py-1 text-[11px] tracking-wider transition hover:border-[#d4af37]/60 hover:text-[#f1d98a]"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
