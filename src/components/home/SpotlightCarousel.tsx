"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SPOTLIGHT_CARDS, type SpotlightCard } from "@/data/vedachalData";

const LOOP_CARDS = [...SPOTLIGHT_CARDS, ...SPOTLIGHT_CARDS];

export function SpotlightCarousel() {
  const railRef = useRef<HTMLDivElement | null>(null);
  const [selected, setSelected] = useState<SpotlightCard | null>(null);

  const isPausedRef = useRef(false);
  const resumeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    let rafId = 0;
    let isVisible = true;
    let lastTime = performance.now();
    const speedPxPerSec = 36;

    const step = (now: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!isPausedRef.current && !selected) {
        const halfWidth = rail.scrollWidth / 2;
        if (halfWidth > 0) {
          rail.scrollLeft += speedPxPerSec * dt;
          if (rail.scrollLeft >= halfWidth) {
            rail.scrollLeft -= halfWidth;
          }
        }
      }

      rafId = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && rafId === 0) {
          lastTime = performance.now();
          rafId = window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(rail);

    rafId = window.requestAnimationFrame(step);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    };
  }, [selected]);

  const pauseAutoScroll = () => {
    if (resumeTimerRef.current) {
      window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
    isPausedRef.current = true;
  };

  const scheduleResume = (delayMs = 1200) => {
    if (resumeTimerRef.current) {
      window.clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = window.setTimeout(() => {
      isPausedRef.current = false;
    }, delayMs);
  };

  const handleManualScroll = () => {
    const rail = railRef.current;
    if (!rail) return;
    const halfWidth = rail.scrollWidth / 2;
    if (halfWidth <= 0) return;
    if (rail.scrollLeft >= halfWidth) {
      rail.scrollLeft -= halfWidth;
    }
  };

  const scrollRail = (direction: "prev" | "next") => {
    const rail = railRef.current;
    if (!rail) return;
    pauseAutoScroll();
    const halfWidth = rail.scrollWidth / 2;
    const step = 360;
    if (direction === "prev" && rail.scrollLeft < step && halfWidth > 0) {
      rail.scrollLeft += halfWidth;
    }
    rail.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
    scheduleResume(1800);
  };

  return (
    <section className="relative border-t border-black/10 bg-transparent py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#9a6b16]">
              V — Culinary Spotlight
            </p>
            <h2 className="mt-2 font-serif text-5xl font-normal leading-none tracking-[-0.02em] text-black sm:text-7xl">
              INSIDE THE{" "}
              <span className="font-display font-black tracking-[-0.03em] text-gold-gradient">
                SANCTUARY.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollRail("prev")}
              aria-label="Previous spotlight card"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-white text-black transition hover:border-black hover:bg-[#f3e5d8]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail("next")}
              aria-label="Next spotlight card"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-white text-black transition hover:border-black hover:bg-[#f3e5d8]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Continuous Auto-Scrolling + Touch-Swipeable Horizontal Carousel */}
        <div
          ref={railRef}
          onTouchStart={pauseAutoScroll}
          onTouchEnd={() => scheduleResume(1400)}
          onPointerDown={pauseAutoScroll}
          onPointerUp={() => scheduleResume(1400)}
          onMouseEnter={pauseAutoScroll}
          onMouseLeave={() => scheduleResume(600)}
          onScroll={handleManualScroll}
          className="mt-12 flex touch-auto gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {LOOP_CARDS.map((card, idx) => (
            <button
              key={`${card.id}-${idx}`}
              type="button"
              onClick={() => setSelected(card)}
              className="card-button group relative w-[290px] shrink-0 overflow-hidden rounded-3xl border border-black/12 bg-[#f7f5f1] text-left transition duration-300 hover:border-[#6e4a29] sm:w-[340px]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 640px) 290px, 340px"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25" />
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[10px] tracking-[0.22em] uppercase">
                  <span className="rounded-full border border-white/35 bg-white/90 px-3 py-1 font-medium text-black backdrop-blur-sm">
                    {card.tag}
                  </span>
                  <span className="text-white">{card.fig}</span>
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-serif text-2xl font-medium text-black transition group-hover:text-[#9a6b16]">
                  {card.title}
                </h3>
                <p className="mt-2 line-clamp-2 font-serif text-base leading-snug text-black">
                  {card.caption}
                </p>
                <span className="btn-apple-glass mt-4 inline-block rounded-full border border-black/20 bg-white px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.22em] uppercase text-[#9a6b16]">
                  [ Read Study ]
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Foundré-inspired Lightweight White Study Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="spotlight-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/55 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selected.title}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[90vh] w-full max-w-2xl grid-cols-1 overflow-y-auto rounded-3xl border border-black/15 bg-white text-black shadow-2xl sm:grid-cols-2"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close study modal"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-white/95 text-black hover:border-black"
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
                  <div className="flex items-center gap-3 text-[10px] tracking-[0.24em] uppercase text-[#6e4a29]">
                    <span>{selected.fig}</span>
                    <span>•</span>
                    <span>{selected.tag}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-3xl font-light text-black">
                    {selected.title}
                  </h3>
                  <p className="mt-3 text-sm italic text-[#6e4a29]">
                    {selected.caption}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#4a453e]">
                    {selected.detail}
                  </p>
                </div>

                <div className="mt-6 border-t border-black/10 pt-4 text-[11px] tracking-[0.2em] uppercase text-[#766e64]">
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
