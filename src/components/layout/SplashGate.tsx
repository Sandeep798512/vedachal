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

  // Only show the welcome gate on the homepage so subpage deep-links load instantaneously
  if (pathname !== "/") return null;

  return (
    <AnimatePresence>
      {!hasEntered && (
        <motion.div
          key="vedachal-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-[#060405] px-6 py-8 text-[#f4ece1]"
        >
          {/* Ambient radial maroon + gold aura */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(74,16,25,0.45)_0%,rgba(7,5,6,0.92)_58%,#050404_100%)]" />

          {/* Top Bar */}
          <div className="relative z-10 flex w-full max-w-6xl items-center justify-between">
            <button
              type="button"
              onClick={() => setPreferAudio((prev) => !prev)}
              aria-pressed={preferAudio}
              className="flex items-center gap-2.5 rounded-full border border-[#d4af37]/30 bg-black/40 px-4 py-2 text-xs tracking-[0.2em] uppercase text-[#e3c36e] transition hover:border-[#d4af37] hover:bg-[#2b090f]/60"
            >
              {preferAudio ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
              <span>{preferAudio ? "Sound On" : "Sound Muted"}</span>
            </button>

            <span className="text-[11px] tracking-[0.3em] uppercase text-[#b3a490]">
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
            <div className="relative mb-6 flex h-56 w-56 items-center justify-center sm:h-68 sm:w-68">
              <div className="absolute inset-0 animate-[spin_28s_linear_infinite] rounded-full border border-dashed border-[#d4af37]/25" />
              <div className="absolute inset-3 rounded-full border border-[#d4af37]/15" />
              <div className="relative h-48 w-48 overflow-hidden rounded-full border border-[#d4af37]/40 bg-black shadow-[0_0_60px_rgba(212,175,55,0.18)] sm:h-56 sm:w-56">
                <Image
                  src="/images/vedachal-logo.jpg"
                  alt="Vedachal — Premium Vegetarian Cuisine"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </div>

            <p className="font-serif text-lg italic tracking-wide text-[#d7c7b2] sm:text-xl">
              &ldquo;A Culinary Journey Inspired by Our Roots&rdquo;
            </p>
            <p className="mt-2 max-w-md text-xs tracking-[0.22em] uppercase text-[#987a36]">
              Vedic Heritage • Specialty Coffee • Molecular Mocktails
            </p>

            <motion.button
              type="button"
              onClick={() => enterSite(preferAudio)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="mt-10 rounded-full border border-[#d4af37]/70 bg-gradient-to-r from-[#2b090f] via-[#45101a] to-[#2b090f] px-9 py-3.5 text-xs font-medium tracking-[0.28em] uppercase text-[#f1d98a] shadow-[0_0_35px_rgba(212,175,55,0.22)] transition hover:border-[#f1d98a] hover:shadow-[0_0_45px_rgba(212,175,55,0.38)]"
            >
              [ Tap To Enter ]
            </motion.button>
          </motion.div>

          {/* Bottom note */}
          <div className="relative z-10 text-center text-[11px] tracking-[0.25em] uppercase text-[#8a7d6d]">
            Pure Vegetarian • Kansa Tableware • Carved Sandstone Architecture
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
