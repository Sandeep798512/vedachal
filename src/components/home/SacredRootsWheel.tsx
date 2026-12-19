"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useRef, useState } from "react";
import { SACRED_ROOTS } from "@/data/vedachalData";

export function SacredRootsWheel() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextIdx = Math.min(
      SACRED_ROOTS.length - 1,
      Math.max(0, Math.floor(latest * SACRED_ROOTS.length))
    );
    if (nextIdx !== activeIndex) {
      setActiveIndex(nextIdx);
    }
  });

  const activeItem = SACRED_ROOTS[activeIndex];

  return (
    <section
      ref={containerRef}
      className="relative bg-transparent lg:h-[260vh]"
      aria-label="Sacred Roots Wheel"
    >
      <div className="sticky top-0 flex min-h-screen items-center overflow-hidden border-y border-black/10 py-20 lg:py-0">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_50%,rgba(243,229,216,0.28),transparent_60%)]" />

        <div className="relative mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-6 sm:px-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Foundré-style Curved Scroll-Driven Option Wheel (#6e4a29 espresso highlight) */}
          <div className="lg:col-span-6">
            <div className="mb-6 flex items-center justify-between">
              <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#9a6b16]">
                I — Sacred Roots &amp; Admissions
              </span>
              <span className="text-[11px] font-semibold tracking-[0.2em] text-black">
                0{activeIndex + 1} / 0{SACRED_ROOTS.length}
              </span>
            </div>

            <div
              role="listbox"
              aria-label="Vedachal Signature Pillars"
              className="relative flex flex-col gap-1.5 overflow-hidden border-l border-black/15 pl-4 sm:gap-2 sm:pl-8"
            >
              {SACRED_ROOTS.map((item, idx) => {
                const distance = idx - activeIndex;
                const isActive = idx === activeIndex;
                const curveOffset = Math.min(20, Math.abs(distance) * 5);

                return (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    style={{ transform: `translateX(${curveOffset}px)` }}
                    className={`group flex items-baseline justify-between py-1 pr-5 text-left transition-all duration-300 sm:py-1.5 ${
                      isActive
                        ? "opacity-100"
                        : Math.abs(distance) <= 2
                          ? "opacity-65 hover:opacity-90"
                          : "opacity-35 hover:opacity-75"
                    }`}
                  >
                    <span
                      className={`font-serif transition-all duration-300 ${
                        isActive
                          ? "text-gold-gradient text-2xl font-semibold sm:text-4xl lg:text-[42px]"
                          : "text-lg font-normal text-black sm:text-2xl lg:text-[28px]"
                      }`}
                    >
                      {item.name}
                    </span>
                    <span
                      className={`ml-3 shrink-0 text-[10px] font-semibold tracking-[0.2em] uppercase transition sm:ml-4 sm:text-[11px] ${
                        isActive ? "text-[#9a6b16]" : "text-black/75"
                      }`}
                    >
                      {item.code}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/menu"
                className="btn-apple-glass rounded-full border border-black bg-black px-6 py-2.5 text-[11px] font-semibold tracking-[0.22em] uppercase text-white transition hover:bg-[#9f711b] hover:border-[#9f711b]"
              >
                [ Explore Full Menu ]
              </Link>
              <span className="font-serif text-base text-black">
                Scroll or select to inspect each creation
              </span>
            </div>
          </div>

          {/* Right: Arched Specimen Card (Light Editorial Surface) */}
          <div className="flex justify-center lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -14, scale: 0.98 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-md overflow-hidden rounded-t-[160px] rounded-b-3xl border border-black/12 bg-[#f7f5f1] p-4 shadow-[0_24px_70px_rgba(0,0,0,0.09)]"
              >
                <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-t-[146px] rounded-b-2xl border border-black/10">
                  <Image
                    src={activeItem.image}
                    alt={activeItem.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 448px"
                    className="object-cover transition duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[10px] tracking-[0.22em] uppercase text-[#f3e5d8]">
                    <span>{activeItem.sanskritTag}</span>
                    <span>{activeItem.code}</span>
                  </div>
                </div>

                <div className="px-2 pt-5 pb-2">
                  <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#9a6b16]">
                    {activeItem.region}
                  </p>
                  <h3 className="mt-1 font-serif text-3xl font-medium text-black">
                    {activeItem.name}
                  </h3>
                  <p className="mt-2 font-serif text-base leading-relaxed text-black">
                    {activeItem.summary}
                  </p>
                  <div className="mt-4 border-t border-black/15 pt-3 font-serif text-sm italic text-[#9a6b16]">
                    {activeItem.pairing}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
