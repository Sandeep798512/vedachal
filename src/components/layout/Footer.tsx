"use client";

import Link from "next/link";
import { useVedachal } from "@/context/VedachalContext";

export function Footer() {
  const { openReservation, openWaitlist } = useVedachal();

  return (
    /* Exact Foundré signature deep black footer with oversized watermark & pill links */
    <footer className="relative overflow-hidden border-t border-black/10 bg-black pt-20 pb-24 text-white md:pb-12">
      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-10">
        {/* Top Row */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-14 md:grid-cols-3">
          <div>
            <p className="text-[11px] tracking-[0.28em] uppercase text-[#d8c3ad]">
              Vedachal &amp; SUFO • Inaugural Sanctuary
            </p>
            <h3 className="mt-3 font-serif text-2xl font-light text-white">
              Gwalior, Madhya Pradesh
            </h3>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-neutral-400">
              Rooted in Indian Heritage. Inspired by the Vedas. Bringing
              India&apos;s iconic dishes from Kashmir to Kanyakumari together
              with international fusion cuisine and traditional bronze ware.
            </p>
          </div>

          <div>
            <p className="text-[11px] tracking-[0.28em] uppercase text-[#d8c3ad]">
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
                  className="btn-apple-glass rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs tracking-[0.14em] uppercase text-neutral-200 transition hover:border-white hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end">
            <p className="text-[11px] tracking-[0.28em] uppercase text-[#d8c3ad]">
              Concierge &amp; Access
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openReservation("Main Dining Hall")}
                className="rounded-full border border-white/35 bg-white px-5 py-2 text-xs tracking-[0.18em] uppercase text-black transition hover:bg-[#f3e5d8]"
              >
                [ Reserve Table ]
              </button>
              <button
                type="button"
                onClick={openWaitlist}
                className="rounded-full border border-white/25 bg-black px-5 py-2 text-xs tracking-[0.18em] uppercase text-white transition hover:border-white"
              >
                VIP Waitlist
              </button>
            </div>
          </div>
        </div>

        {/* Giant Watermark Logo (Foundré signature) */}
        <div className="select-none py-10 text-center">
          <div className="font-crest text-[13vw] leading-none tracking-[0.16em] text-white/15 sm:text-[11vw]">
            VEDACHAL<sup className="text-[3vw]">™</sup>
          </div>
        </div>

        {/* Bottom Copyright + Pill Links */}
        <div className="flex flex-col items-center justify-between gap-4 pt-4 text-xs text-neutral-400 sm:flex-row">
          <p>
            © 2026 Vedachal™ &amp; SUFO — Premium Vegetarian Cuisine. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/waitlist"
              className="rounded-full border border-white/20 px-4 py-1.5 text-[11px] tracking-wider text-neutral-300 transition hover:border-white/60 hover:text-white"
            >
              Inaugural Terms
            </Link>
            <Link
              href="/franchise"
              className="rounded-full border border-white/20 px-4 py-1.5 text-[11px] tracking-wider text-neutral-300 transition hover:border-white/60 hover:text-white"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
