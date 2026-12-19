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
      {/* Foundré-style Top Header on Homepage at Scroll = 0 */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          showFloatingDock
            ? "pointer-events-none -translate-y-4 opacity-0"
            : "translate-y-0 opacity-100"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 sm:px-8">
          {/* Left nav pills (Active = solid black pill like Foundré) */}
          <nav className="hidden items-center gap-1 lg:flex xl:gap-1.5">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3 py-1.5 text-[10px] font-medium tracking-[0.14em] transition xl:px-3.5 xl:text-[11px] xl:tracking-[0.18em] ${
                    active
                      ? "bg-black text-white shadow-sm"
                      : "bg-white/75 text-black backdrop-blur-md hover:bg-black/10"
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
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white/90 text-black shadow-sm backdrop-blur-md lg:hidden"
          >
            <span className="flex flex-col gap-1.5">
              <span className="h-[1.5px] w-4 bg-current" />
              <span className="h-[1.5px] w-4 bg-current" />
            </span>
          </button>

          {/* Center Wordmark */}
          <Link
            href="/"
            className="flex flex-col items-center rounded-full bg-white/85 px-5 py-1.5 text-center leading-none backdrop-blur-md lg:bg-transparent lg:px-0 lg:py-0 lg:backdrop-blur-none"
          >
            <span className="font-display text-lg tracking-[0.26em] text-black sm:text-xl">
              VEDACHAL<sup className="ml-0.5 text-[9px] text-[#6e4a29]">™</sup>
            </span>
            <span className="mt-0.5 text-[8px] tracking-[0.34em] uppercase text-[#6e4a29]">
              Gwalior
            </span>
          </Link>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            {shortlistIds.length > 0 && (
              <Link
                href="/menu"
                className="btn-apple-glass hidden items-center gap-1.5 rounded-full border border-black/15 bg-white/90 px-3 py-1.5 text-[11px] tracking-[0.14em] uppercase text-black sm:flex"
              >
                <Bookmark className="h-3 w-3 fill-[#6e4a29] text-[#6e4a29]" />
                <span>{shortlistIds.length}</span>
              </Link>
            )}
            <button
              type="button"
              onClick={() => openReservation("Main Dining Hall")}
              className="hidden rounded-full border border-black bg-black px-4 py-1.5 text-[11px] font-medium tracking-[0.18em] uppercase text-white transition hover:bg-[#6e4a29] hover:border-[#6e4a29] sm:inline-flex"
            >
              Reserve Table
            </button>
            <button
              type="button"
              onClick={toggleAudio}
              aria-label={
                isAudioPlaying ? "Mute ambient sound" : "Play ambient sound"
              }
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white/90 text-black shadow-sm backdrop-blur-md transition hover:border-black/40"
            >
              {isAudioPlaying ? (
                <Volume2 className="h-4 w-4 text-[#6e4a29]" />
              ) : (
                <VolumeX className="h-4 w-4 text-[#766e64]" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Foundré's Signature 3-Element White Floating Pill Dock (scrolled or subpages) */}
      <div
        className={`fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-white/85 via-white/40 to-transparent px-5 pt-4 pb-5 transition-all duration-500 sm:px-8 ${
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
            aria-label={
              isAudioPlaying ? "Mute ambient sound" : "Play ambient sound"
            }
            className="flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-white/95 text-black shadow-[0_8px_28px_rgba(0,0,0,0.12)] backdrop-blur-md transition hover:scale-105 hover:border-black/40"
          >
            {isAudioPlaying ? (
              <Volume2 className="h-4 w-4 text-[#6e4a29]" />
            ) : (
              <VolumeX className="h-4 w-4 text-[#766e64]" />
            )}
          </button>

          {/* Center White Pill Wordmark (exact Foundré dock style) */}
          <Link
            href="/"
            className="btn-apple-glass rounded-full border border-black/15 bg-white/95 px-6 py-2.5 shadow-[0_8px_28px_rgba(0,0,0,0.12)] backdrop-blur-md transition hover:border-black/40"
          >
            <span className="font-display text-sm tracking-[0.26em] text-black sm:text-base">
              VEDACHAL<sup className="ml-0.5 text-[9px] text-[#6e4a29]">™</sup>
            </span>
          </Link>

          {/* Right Circular Two-Line Hamburger Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Toggle navigation menu"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-white/95 text-black shadow-[0_8px_28px_rgba(0,0,0,0.12)] backdrop-blur-md transition hover:scale-105 hover:border-black/40"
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
        className={`fixed bottom-4 left-4 right-4 z-40 flex items-center justify-between gap-2 rounded-full border border-black/15 bg-white/92 p-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.16)] backdrop-blur-xl transition-all duration-300 md:hidden ${
          showFloatingDock
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-6 opacity-0"
        }`}
      >
        <button
          type="button"
          onClick={() => openReservation("Main Dining Hall")}
          className="flex-1 rounded-full bg-black py-2.5 text-[10px] font-medium tracking-[0.18em] uppercase text-white"
        >
          [ Reserve Table ]
        </button>
        <Link
          href="/menu"
          className="btn-apple-glass rounded-full border border-black/20 bg-white px-4 py-2.5 text-[10px] font-medium tracking-[0.16em] uppercase text-black"
        >
          Menu {shortlistIds.length > 0 ? `(${shortlistIds.length})` : ""}
        </Link>
      </div>

      {/* Foundré-inspired Full-Screen Blurred White Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="vedachal-menu-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[90] flex flex-col justify-between bg-white/92 px-6 py-6 text-black backdrop-blur-2xl sm:px-12 sm:py-10"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(243,229,216,0.65),transparent_55%)]" />

            {/* Top row */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="font-display text-base tracking-[0.26em] text-black">
                VEDACHAL™
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-white text-black shadow-sm transition hover:border-black"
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
                      className={`btn-apple-glass group flex items-center justify-between rounded-full border px-7 py-4 transition ${
                        active
                          ? "border-black bg-black text-white"
                          : "border-black/15 bg-white text-black hover:border-[#6e4a29] hover:bg-[#f7f4ef]"
                      }`}
                    >
                      <span className="font-display text-base tracking-[0.22em] sm:text-xl">
                        {item.label}
                      </span>
                      <span
                        className={`text-xs tracking-[0.2em] transition ${
                          active
                            ? "text-[#f3e5d8]"
                            : "text-[#6e4a29] group-hover:translate-x-1"
                        }`}
                      >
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
                  className="flex items-center justify-center gap-2 rounded-full border border-black bg-black px-6 py-3.5 text-xs font-medium tracking-[0.2em] uppercase text-white transition hover:bg-[#6e4a29] hover:border-[#6e4a29]"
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
                  className="flex items-center justify-center gap-2 rounded-full border border-black/20 bg-white px-6 py-3.5 text-xs font-medium tracking-[0.2em] uppercase text-black transition hover:border-[#6e4a29] hover:text-[#6e4a29]"
                >
                  <Sparkles className="h-4 w-4 text-[#6e4a29]" />
                  Join VIP Waitlist
                </button>
              </div>
            </div>

            {/* Bottom info */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-black/10 pt-4 text-[11px] tracking-[0.22em] uppercase text-[#766e64]">
              <span>Gwalior Flagship • Opening Soon</span>
              <span>Pure Vegetarian • Vedic Heritage</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
