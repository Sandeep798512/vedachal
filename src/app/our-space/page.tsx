"use client";

import Image from "next/image";
import Link from "next/link";
import { useVedachal } from "@/context/VedachalContext";
import { SPACE_ZONES } from "@/data/vedachalData";

export default function OurSpacePage() {
  const { openReservation } = useVedachal();

  return (
    <div className="min-h-screen bg-[#070506] pt-24 pb-24 text-[#f4ece1]">
      {/* Hero */}
      <section className="border-b border-[#d4af37]/15 bg-royal-radial px-6 py-14 sm:px-10 sm:py-20">
        <div className="mx-auto max-w-[1440px]">
          <p className="text-[11px] tracking-[0.3em] uppercase text-[#d4af37]">
            Our Space • Gwalior Flagship
          </p>
          <h1 className="mt-3 max-w-4xl font-serif text-4xl font-light leading-tight sm:text-6xl">
            Carved in Sandstone.{" "}
            <span className="font-display text-gold-gradient">
              LIT BY TRADITION.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#b3a490] sm:text-base">
            From sunlit mornings at our copper espresso bar to candlelit evenings
            beneath carved Vedic bas-reliefs and the backlit onyx molecular
            lounge — every square foot of Vedachal Gwalior is designed as an
            architectural sanctuary.
          </p>
        </div>
      </section>

      {/* Architectural Zones */}
      <section className="mx-auto max-w-[1440px] space-y-16 px-6 py-16 sm:px-10">
        {SPACE_ZONES.map((zone, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <div
              key={zone.number}
              className="cv-auto grid grid-cols-1 items-center gap-8 rounded-3xl border border-[#d4af37]/25 bg-[#0f090a] p-5 sm:p-8 lg:grid-cols-12 lg:gap-12"
            >
              <div
                className={`relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#d4af37]/20 lg:col-span-6 ${
                  reversed ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={zone.image}
                  alt={zone.title}
                  fill
                  priority={idx === 0}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 rounded-full border border-[#d4af37]/50 bg-black/75 px-3.5 py-1 font-display text-xs tracking-[0.2em] text-[#f1d98a] backdrop-blur-sm">
                  ZONE {zone.number}
                </div>
              </div>

              <div className={`lg:col-span-6 ${reversed ? "lg:order-1" : ""}`}>
                <p className="text-[11px] tracking-[0.24em] uppercase text-[#d4af37]">
                  {zone.subtitle}
                </p>
                <h2 className="mt-2 font-serif text-3xl font-light text-[#f4ece1] sm:text-4xl">
                  {zone.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#b3a490] sm:text-base">
                  {zone.description}
                </p>
                <div className="mt-5 inline-block rounded-full border border-[#d4af37]/30 bg-[#1a080c] px-4 py-1.5 text-xs text-[#e3c36e]">
                  ✦ {zone.highlight}
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      openReservation(
                        idx === 1
                          ? "Artisan Coffee Pavilion"
                          : idx === 3
                            ? "Onyx Molecular Bar"
                            : "Main Dining Hall"
                      )
                    }
                    className="rounded-full border border-[#d4af37] bg-[#2b090f] px-6 py-2.5 text-xs tracking-[0.2em] uppercase text-[#f1d98a] transition hover:brightness-110"
                  >
                    [ Reserve This Zone ]
                  </button>
                  <Link
                    href="/menu"
                    className="btn-apple-glass rounded-full border border-[#d4af37]/35 px-6 py-2.5 text-xs tracking-[0.2em] uppercase text-[#f4ece1] transition hover:border-[#d4af37]"
                  >
                    Explore Menu
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
