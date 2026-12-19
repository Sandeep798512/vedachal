"use client";

import Image from "next/image";
import Link from "next/link";
import { useVedachal } from "@/context/VedachalContext";
import { SPACE_ZONES } from "@/data/vedachalData";

export default function OurSpacePage() {
  const { openReservation } = useVedachal();

  return (
    <div className="min-h-screen bg-transparent pt-24 pb-24 text-black">
      {/* Hero */}
      <section className="border-b border-black/10 bg-transparent px-6 py-14 sm:px-10 sm:py-20">
        <div className="mx-auto max-w-[1440px]">
          <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#9a6b16]">
            Our Space • Gwalior Flagship
          </p>
          <h1 className="mt-3 max-w-4xl font-serif text-5xl font-normal leading-[0.98] tracking-[-0.025em] text-black sm:text-7xl">
            Carved in Sandstone.{" "}
            <span className="font-display font-black tracking-[-0.03em] text-gold-gradient">
              LIT BY TRADITION.
            </span>
          </h1>
          <p className="mt-5 max-w-2xl font-serif text-lg leading-[1.45] text-black sm:text-[21px]">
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
              className="cv-auto grid grid-cols-1 items-center gap-8 rounded-3xl border border-black/12 bg-[#f7f5f1] p-5 sm:p-8 lg:grid-cols-12 lg:gap-12"
            >
              <div
                className={`relative aspect-[4/3] overflow-hidden rounded-2xl border border-black/10 lg:col-span-6 ${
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
                <div className="absolute top-4 left-4 rounded-full border border-white/40 bg-white/90 px-3.5 py-1 font-display text-xs tracking-[0.2em] text-black backdrop-blur-sm">
                  ZONE {zone.number}
                </div>
              </div>

              <div className={`lg:col-span-6 ${reversed ? "lg:order-1" : ""}`}>
                <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#9a6b16]">
                  {zone.subtitle}
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium text-black sm:text-4xl">
                  {zone.title}
                </h2>
                <p className="mt-4 font-serif text-base leading-relaxed text-black sm:text-lg">
                  {zone.description}
                </p>
                <div className="mt-5 inline-block rounded-full border border-black/12 bg-[#f3e5d8] px-4 py-1.5 text-xs text-[#6e4a29]">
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
                    className="rounded-full bg-black px-6 py-2.5 text-xs tracking-[0.2em] uppercase text-white transition hover:bg-[#6e4a29]"
                  >
                    [ Reserve This Zone ]
                  </button>
                  <Link
                    href="/menu"
                    className="btn-apple-glass rounded-full border border-black/20 bg-white px-6 py-2.5 text-xs tracking-[0.2em] uppercase text-black transition hover:border-black"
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
