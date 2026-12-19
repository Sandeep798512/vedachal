"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SPOTLIGHT_CARDS, type SpotlightCard } from "@/data/vedachalData";

export function SpotlightCarousel() {
  const railRef = useRef<HTMLDivElement | null>(null);
  const [selected, setSelected] = useState<SpotlightCard | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  const scrollRail = (direction: "prev" | "next") => {
    const rail = railRef.current;
    if (!rail) return;
    const step = 360;
    rail.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative border-t border-[#d4af37]/15 bg-[#070506] py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] tracking-[0.3em] uppercase text-[#d4af37]">
              V — Culinary Spotlight
            </p>
            <h2 className="mt-2 font-serif text-4xl font-light text-[#f4ece1] sm:text-6xl">
              INSIDE THE <span className="font-display text-gold-gradient">SANCTUARY.</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollRail("prev")}
              aria-label="Previous spotlight card"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d4af37]/35 bg-[#120b0d] text-[#f1d98a] transition hover:border-[#d4af37] hover:bg-[#2b090f]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail("next")}
              aria-label="Next spotlight card"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d4af37]/35 bg-[#120b0d] text-[#f1d98a] transition hover:border-[#d4af37] hover:bg-[#2b090f]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Carousel */}
        <div
          ref={railRef}
          className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none]"
        >
          {SPOTLIGHT_CARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => setSelected(card)}
              className="group relative w-[290px] shrink-0 snap-start overflow-hidden rounded-3xl border border-[#d4af37]/25 bg-[#110b0d] text-left transition duration-300 hover:border-[#d4af37]/70 sm:w-[340px]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 640px) 290px, 340px"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090506] via-[#090506]/25 to-transparent" />
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[10px] tracking-[0.22em] uppercase">
                  <span className="rounded-full border border-[#d4af37]/40 bg-black/65 px-3 py-1 text-[#f1d98a] backdrop-blur-sm">
                    {card.tag}
                  </span>
                  <span className="text-[#d8cbb8]">{card.fig}</span>
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-serif text-xl font-light text-[#f4ece1] transition group-hover:text-[#f1d98a]">
                  {card.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#a89985]">
                  {card.caption}
                </p>
                <span className="mt-4 inline-block text-[10px] tracking-[0.22em] uppercase text-[#d4af37]">
                  [ Read Study ]
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Study Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="spotlight-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/85 p-4 backdrop-blur-lg"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selected.title}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[90vh] w-full max-w-2xl grid-cols-1 overflow-y-auto rounded-3xl border border-[#d4af37]/40 bg-[#0e0809] text-[#f4ece1] shadow-2xl sm:grid-cols-2"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close study modal"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#d4af37]/35 bg-black/70 text-[#f1d98a] hover:border-[#d4af37]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-square sm:aspect-auto sm:min-h-[380px]">
                <Image
                  src={selected.image}
                  alt={selected.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 336px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-center gap-3 text-[10px] tracking-[0.24em] uppercase text-[#d4af37]">
                    <span>{selected.fig}</span>
                    <span>•</span>
                    <span>{selected.tag}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-3xl font-light text-[#f4ece1]">
                    {selected.title}
                  </h3>
                  <p className="mt-3 text-sm italic text-[#e3c36e]">
                    {selected.caption}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#b3a490]">
                    {selected.detail}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#d4af37]/15 pt-4 text-[11px] tracking-[0.2em] uppercase text-[#8d7d6a]">
                  Vedachal Editorial Archive • Gwalior
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
