"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { useState } from "react";
import { useVedachal } from "@/context/VedachalContext";

export function SplashGate() {
  const pathname = usePathname();
  const { hasEntered, enterSite } = useVedachal();
  const [preferAudio, setPreferAudio] = useState(true);

  if (pathname !== "/") return null;

  return (
    <AnimatePresence>
      {!hasEntered && (
        <motion.div
          key="vedachal-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-white px-6 py-8 text-black"
        >
          {/* Foundré-inspired soft warm ambient tint */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(243,229,216,0.55)_0%,rgba(255,255,255,0.95)_60%,#ffffff_100%)]" />

          {/* Top Bar */}
          <div className="relative z-10 flex w-full max-w-6xl items-center justify-between">
            <button
              type="button"
              onClick={() => setPreferAudio((prev) => !prev)}
              aria-pressed={preferAudio}
              className="flex items-center gap-2.5 rounded-full border border-black/15 bg-white/80 px-4 py-2 text-xs tracking-[0.2em] uppercase text-[#6e4a29] transition hover:border-black/40"
            >
              {preferAudio ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
              <span>{preferAudio ? "Sound On" : "Sound Muted"}</span>
            </button>

            <span className="text-[11px] tracking-[0.3em] uppercase text-[#6e655c]">
              Gwalior • Inaugural Sanctuary
            </span>
          </div>

          {/* Center Emblem + Wordmark */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center text-center"
          >
            <div className="relative mb-6 flex h-52 w-52 items-center justify-center sm:h-64 sm:w-64">
              <div className="absolute inset-0 animate-[spin_28s_linear_infinite] rounded-full border border-dashed border-[#6e4a29]/30" />
              <div className="absolute inset-3 rounded-full border border-black/10" />
              <div className="relative h-44 w-44 overflow-hidden rounded-full border border-[#6e4a29]/40 bg-black shadow-[0_20px_60px_rgba(110,74,41,0.18)] sm:h-52 sm:w-52">
                <Image
                  src="/images/vedachal-logo.jpg"
                  alt="Vedachal — Premium Vegetarian Cuisine"
                  fill
                  priority
                  sizes="220px"
                  className="object-cover"
                />
              </div>
            </div>

            <h1 className="font-crest text-3xl font-bold tracking-[0.24em] text-black sm:text-4xl">
              VEDACHAL<sup className="ml-0.5 text-xs text-[#9a6b16]">™</sup>
            </h1>
            <p className="mt-2 font-serif text-xl italic tracking-wide text-black sm:text-2xl">
              &ldquo;Rooted in Indian Heritage. Inspired by the Vedas.&rdquo;
            </p>
            <p className="mt-1.5 max-w-md text-[11px] font-semibold tracking-[0.22em] uppercase text-[#9a6b16]">
              Kashmir to Kanyakumari • International Fusion • Traditional Bronze
              Utensils
            </p>

            <motion.button
              type="button"
              onClick={() => enterSite(preferAudio)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="mt-9 rounded-full border border-black bg-black px-10 py-3.5 text-xs font-medium tracking-[0.28em] uppercase text-white shadow-[0_14px_35px_rgba(0,0,0,0.18)] transition hover:bg-[#6e4a29] hover:border-[#6e4a29]"
            >
              [ Tap To Enter ]
            </motion.button>
          </motion.div>

          {/* Bottom note */}
          <div className="relative z-10 text-center text-[11px] tracking-[0.25em] uppercase text-[#766e64]">
            Pure Vegetarian • Kansa Tableware • Carved Sandstone Architecture
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
