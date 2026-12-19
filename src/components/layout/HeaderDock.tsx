"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bookmark,
  Calendar,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useVedachal } from "@/context/VedachalContext";

const NAV_LINKS = [
  { href: "/", label: "HOME" },
  { href: "/menu", label: "THE MENU" },
  { href: "/our-space", label: "OUR SPACE" },
  { href: "/waitlist", label: "VIP WAITLIST" },
  { href: "/franchise", label: "FRANCHISE" },
];

export function HeaderDock() {
  const pathname = usePathname();
  const {
    isAudioPlaying,
    toggleAudio,
    openReservation,
    openWaitlist,
    shortlistIds,
  } = useVedachal();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 85);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const showFloatingDock = scrolled || pathname !== "/";

  return (
    <>
      {/* Top Desktop Header when at top of Homepage */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          showFloatingDock
            ? "pointer-events-none -translate-y-4 opacity-0"
            : "translate-y-0 opacity-100"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 sm:px-8">
          {/* Left nav pills */}
          <nav className="hidden items-center gap-1 lg:flex xl:gap-1.5">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-2.5 py-1.5 text-[10px] font-medium tracking-[0.14em] transition xl:px-3.5 xl:text-[11px] xl:tracking-[0.18em] ${
                    active
                      ? "border border-[#d4af37]/70 bg-[#2b090f] text-[#f1d98a]"
                      : "border border-transparent text-[#d8cbb8] hover:border-[#d4af37]/30 hover:text-[#f1d98a]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Menu Trigger at top */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d4af37]/35 bg-black/70 text-[#f1d98a] backdrop-blur-md lg:hidden"
          >
            <span className="flex flex-col gap-1.5">
              <span className="h-[1.5px] w-4 bg-current" />
              <span className="h-[1.5px] w-4 bg-current" />
            </span>
          </button>

          {/* Center Wordmark */}
          <Link
            href="/"
            className="flex flex-col items-center text-center leading-none"
          >
            <span className="font-display text-lg tracking-[0.26em] text-gold-gradient sm:text-xl">
              VEDACHAL<sup className="ml-0.5 text-[9px] text-[#d4af37]">™</sup>
            </span>
            <span className="mt-0.5 text-[8px] tracking-[0.34em] uppercase text-[#a99880]">
              Gwalior
            </span>
          </Link>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            {shortlistIds.length > 0 && (
              <Link
                href="/menu"
                className="hidden items-center gap-1.5 rounded-full border border-[#d4af37]/40 bg-[#1a0509]/90 px-3 py-1.5 text-[11px] tracking-[0.14em] uppercase text-[#f1d98a] sm:flex"
              >
                <Bookmark className="h-3 w-3 fill-[#d4af37] text-[#d4af37]" />
                <span>{shortlistIds.length}</span>
              </Link>
            )}
            <button
              type="button"
              onClick={() => openReservation("Main Dining Hall")}
              className="hidden rounded-full border border-[#d4af37]/60 bg-[#2b090f]/90 px-4 py-1.5 text-[11px] font-medium tracking-[0.18em] uppercase text-[#f1d98a] transition hover:border-[#f1d98a] hover:bg-[#3d0e17] sm:inline-flex"
            >
              Reserve Table
            </button>
            <button
              type="button"
              onClick={toggleAudio}
              aria-label={isAudioPlaying ? "Mute ambient sound" : "Play ambient sound"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d4af37]/35 bg-black/70 text-[#f1d98a] backdrop-blur-md transition hover:border-[#d4af37]"
            >
              {isAudioPlaying ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4 text-[#9e8f7b]" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Foundré-inspired 3-Element Floating Pill Dock (scrolled or subpages) */}
      <div
        className={`fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-[#070506]/95 via-[#070506]/60 to-transparent px-5 pt-4 pb-5 transition-all duration-500 sm:px-8 ${
          showFloatingDock
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-4 opacity-0"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between">
          {/* Left Circular Audio Button */}
          <button
            type="button"
            onClick={toggleAudio}
            aria-label={isAudioPlaying ? "Mute ambient sound" : "Play ambient sound"}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d4af37]/40 bg-[#0b0708]/85 text-[#f1d98a] shadow-[0_8px_30px_rgba(0,0,0,0.65)] backdrop-blur-md transition hover:scale-105 hover:border-[#d4af37]"
          >
            {isAudioPlaying ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4 text-[#9e8f7b]" />
            )}
          </button>

          {/* Center Pill Wordmark */}
          <Link
            href="/"
            className="rounded-full border border-[#d4af37]/50 bg-[#0d0809]/90 px-6 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.75)] backdrop-blur-md transition hover:border-[#f1d98a]"
          >
            <span className="font-display text-sm tracking-[0.26em] text-gold-gradient sm:text-base">
              VEDACHAL<sup className="ml-0.5 text-[9px] text-[#d4af37]">™</sup>
            </span>
          </Link>

          {/* Right Circular Two-Line Hamburger Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Toggle navigation menu"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d4af37]/40 bg-[#0b0708]/85 text-[#f1d98a] shadow-[0_8px_30px_rgba(0,0,0,0.65)] backdrop-blur-md transition hover:scale-105 hover:border-[#d4af37]"
          >
            <span className="flex flex-col gap-1.5">
              <span className="h-[1.5px] w-4 bg-current" />
              <span className="h-[1.5px] w-4 bg-current" />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Bottom Quick-Action Pill (only shown on mobile when scrolled) */}
      <div
        className={`fixed bottom-4 left-4 right-4 z-40 flex items-center justify-between gap-2 rounded-full border border-[#d4af37]/40 bg-[#0b0607]/92 p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.85)] backdrop-blur-xl transition-all duration-300 md:hidden ${
          showFloatingDock
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-6 opacity-0"
        }`}
      >
        <button
          type="button"
          onClick={() => openReservation("Main Dining Hall")}
          className="flex-1 rounded-full border border-[#d4af37]/60 bg-gradient-to-r from-[#3b0d14] to-[#24080d] py-2.5 text-[10px] font-medium tracking-[0.18em] uppercase text-[#f1d98a]"
        >
          [ Reserve Table ]
        </button>
        <Link
          href="/menu"
          className="btn-apple-glass rounded-full border border-[#d4af37]/30 bg-black/50 px-4 py-2.5 text-[10px] font-medium tracking-[0.16em] uppercase text-[#f4ece1]"
        >
          Menu {shortlistIds.length > 0 ? `(${shortlistIds.length})` : ""}
        </Link>
      </div>

      {/* Full-Screen Blurred Luxury Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="vedachal-menu-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#070506]/92 px-6 py-6 backdrop-blur-2xl sm:px-12 sm:py-10"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(74,16,25,0.45),transparent_55%)]" />

            {/* Top row */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="font-display text-base tracking-[0.26em] text-gold-gradient">
                VEDACHAL™
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d4af37]/45 bg-[#1a0509] text-[#f1d98a] transition hover:border-[#f1d98a]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Center Big Pill Links */}
            <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col gap-3.5 py-6">
              {NAV_LINKS.map((item, idx) => {
                const active = pathname === item.href;
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`group flex items-center justify-between rounded-full border px-7 py-4 transition ${
                        active
                          ? "border-[#d4af37] bg-[#2b090f] text-[#f1d98a]"
                          : "border-[#d4af37]/25 bg-[#110b0d]/80 text-[#f4ece1] hover:border-[#d4af37]/75 hover:bg-[#1e070c]"
                      }`}
                    >
                      <span className="font-display text-base tracking-[0.22em] sm:text-xl">
                        {item.label}
                      </span>
                      <span className="text-xs tracking-[0.2em] text-[#987a36] transition group-hover:text-[#f1d98a]">
                        0{idx + 1} →
                      </span>
                    </Link>
                  </motion.div>
                );
              })}

              {/* Quick Concierge Actions */}
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    openReservation("Main Dining Hall");
                  }}
                  className="flex items-center justify-center gap-2 rounded-full border border-[#d4af37]/70 bg-gradient-to-r from-[#3b0d14] to-[#24080d] px-6 py-3.5 text-xs font-medium tracking-[0.2em] uppercase text-[#f1d98a] transition hover:border-[#f1d98a]"
                >
                  <Calendar className="h-4 w-4" />
                  Reserve a Table
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    openWaitlist();
                  }}
                  className="flex items-center justify-center gap-2 rounded-full border border-[#d4af37]/35 bg-black/60 px-6 py-3.5 text-xs font-medium tracking-[0.2em] uppercase text-[#f4ece1] transition hover:border-[#d4af37]"
                >
                  <Sparkles className="h-4 w-4 text-[#d4af37]" />
                  Join VIP Waitlist
                </button>
              </div>
            </div>

            {/* Bottom info */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-[#d4af37]/15 pt-4 text-[11px] tracking-[0.22em] uppercase text-[#8a7d6d]">
              <span>Gwalior Flagship • Opening Soon</span>
              <span>Pure Vegetarian • Vedic Heritage</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
