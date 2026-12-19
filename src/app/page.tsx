"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Play, Pause, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SacredRootsWheel } from "@/components/home/SacredRootsWheel";
import { SpotlightCarousel } from "@/components/home/SpotlightCarousel";
import { useVedachal } from "@/context/VedachalContext";

const VedachalMedallion3D = dynamic(
  () =>
    import("@/components/home/VedachalMedallion3D").then(
      (mod) => mod.VedachalMedallion3D
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[360px] w-full items-center justify-center sm:h-[440px]">
        <div className="h-44 w-44 animate-pulse rounded-full border border-[#d4af37]/30 bg-[#1a0509]/40" />
      </div>
    ),
  }
);

const MARQUEE_ROUTES = [
  {
    href: "/menu",
    label: "THE INTERACTIVE MENU",
    sub: "Kansa Thalis • Saffron Starters • Molecular Mocktails",
    bgClass: "from-[#2b090f] via-[#1c060a] to-[#0d0607]",
    textClass: "text-[#f1d98a]",
  },
  {
    href: "/our-space",
    label: "OUR GWALIOR SPACE",
    sub: "Sandstone Murals • Copper Espresso Bar • Onyx Lounge",
    bgClass: "from-[#170c08] via-[#110806] to-[#080505]",
    textClass: "text-[#e9dcc9]",
  },
  {
    href: "/waitlist",
    label: "VIP LAUNCH WAITLIST",
    sub: "Priority Tasting Invites • Founding Patron Access",
    bgClass: "from-[#220a10] via-[#14070a] to-[#090506]",
    textClass: "text-[#d4af37]",
  },
  {
    href: "/franchise",
    label: "FRANCHISE PARTNERSHIP",
    sub: "Turnkey Luxury Hospitality • Heritage Culinary IP",
    bgClass: "from-[#120b0c] via-[#1b090d] to-[#080506]",
    textClass: "text-[#f4ece1]",
  },
];

export default function HomePage() {
  const { openReservation, openWaitlist, pauseAudio } = useVedachal();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoMuted, setVideoMuted] = useState(true);
  const [videoPlaying, setVideoPlaying] = useState(true);
  const userPausedRef = useRef(false);

  // Play video only when visible in viewport to save mobile CPU & bandwidth
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPausedRef.current) {
          void vid.play().catch(() => {});
          setVideoPlaying(true);
        } else if (!entry.isIntersecting && !vid.paused) {
          vid.pause();
          setVideoPlaying(false);
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(vid);
    return () => observer.disconnect();
  }, []);

  const toggleVideoPlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      userPausedRef.current = false;
      void vid.play();
      setVideoPlaying(true);
    } else {
      userPausedRef.current = true;
      vid.pause();
      setVideoPlaying(false);
    }
  };

  const toggleVideoMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setVideoMuted(vid.muted);
    if (!vid.muted) {
      pauseAudio();
    }
  };

  return (
    <div className="bg-[#070506] text-[#f4ece1]">
      {/* 1. HERO SECTION (50/50 Split Grid matching Foundré structure in Dark Royal Luxury) */}
      <section className="relative grid min-h-screen grid-cols-1 lg:grid-cols-2">
        {/* Left Editorial Column */}
        <div className="relative flex flex-col justify-between overflow-hidden bg-royal-radial px-6 pt-28 pb-12 sm:px-12 lg:px-16 lg:pt-36 lg:pb-16">
          <div className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-[#4a1019]/35 blur-[110px]" />

          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/35 bg-[#1a0509]/80 px-4 py-1.5 text-[10px] tracking-[0.28em] uppercase text-[#f1d98a]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#d4af37]" />
              Gwalior • Inaugural Flagship
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 my-10"
          >
            <h1 className="font-serif text-4xl font-light leading-[1.08] tracking-tight text-[#f4ece1] sm:text-6xl xl:text-[68px]">
              The{" "}
              <span className="font-display font-bold tracking-wider text-gold-gradient">
                CUISINE
              </span>{" "}
              is not the point.
              <br />
              The{" "}
              <span className="font-display font-bold tracking-wider text-gold-gradient">
                VEDAS
              </span>{" "}
              behind it are.
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-relaxed text-[#c6b7a3] sm:text-base">
              Rooted in the wisdom of our Vedas, Puranas, and Upanishads.
              Where hand-carved sandstone walls tell timeless stories, brass
              vessels honor nourishment, and modern botanical alchemy meets
              India&apos;s finest vegetarian heritage.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => openReservation("Main Dining Hall")}
                className="rounded-full border border-[#d4af37] bg-gradient-to-r from-[#3b0d14] via-[#4f121c] to-[#24080d] px-7 py-3.5 text-xs font-medium tracking-[0.22em] uppercase text-[#f1d98a] shadow-[0_0_30px_rgba(212,175,55,0.2)] transition hover:brightness-110"
              >
                [ Reserve a Table ]
              </button>
              <button
                type="button"
                onClick={openWaitlist}
                className="rounded-full border border-[#d4af37]/40 bg-black/50 px-7 py-3.5 text-xs font-medium tracking-[0.22em] uppercase text-[#f4ece1] transition hover:border-[#d4af37] hover:text-[#f1d98a]"
              >
                Join VIP Waitlist
              </button>
            </div>
          </motion.div>

          {/* Bottom micro meta */}
          <div className="relative z-10 flex flex-wrap items-center gap-6 border-t border-[#d4af37]/15 pt-5 text-[11px] tracking-[0.22em] uppercase text-[#8d7d6a]">
            <span>Pure Vegetarian</span>
            <span>•</span>
            <span>Artisanal Brass Coffee</span>
            <span>•</span>
            <span>Molecular Mocktails</span>
          </div>
        </div>

        {/* Right Full-Bleed Sanctuary Visual */}
        <div className="relative min-h-[380px] overflow-hidden sm:min-h-[480px] lg:min-h-screen">
          <Image
            src="/images/hero-sanctuary.jpg"
            alt="Vedachal carved sandstone fine dining hall"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070506] via-[#070506]/20 to-black/40 lg:bg-gradient-to-r lg:from-[#070506] lg:via-transparent lg:to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between rounded-2xl border border-[#d4af37]/25 bg-black/65 px-5 py-4 backdrop-blur-md sm:bottom-10 sm:left-10 sm:right-10">
            <div>
              <p className="text-[10px] tracking-[0.25em] uppercase text-[#d4af37]">
                Beyond Food • Beyond Tradition
              </p>
              <p className="mt-1 font-serif text-lg text-[#f4ece1]">
                The Grand Dining Colonnade &amp; Onyx Bar
              </p>
            </div>
            <Link
              href="/our-space"
              className="btn-apple-glass flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#d4af37]/50 text-[#f1d98a] transition hover:bg-[#2b090f]"
              aria-label="Explore Our Space"
            >
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. SECTION I — STICKY SCROLL-DRIVEN SACRED ROOTS WHEEL */}
      <SacredRootsWheel />

      {/* 3. SECTION II — MARQUEE NAVIGATION + BRAND FILM SPLIT (50/50) */}
      <section className="grid grid-cols-1 border-b border-[#d4af37]/15 lg:grid-cols-2">
        {/* Left: 4 Stacked Kinetic Marquee Navigation Bands */}
        <div className="flex flex-col divide-y divide-[#d4af37]/20">
          {MARQUEE_ROUTES.map((band) => (
            <Link
              key={band.href}
              href={band.href}
              className={`group relative flex min-h-[118px] flex-col justify-center overflow-hidden bg-gradient-to-r ${band.bgClass} py-5 transition duration-500 hover:brightness-125 sm:min-h-[175px] sm:py-8`}
            >
              <div className="animate-marquee-slow flex items-center gap-8 whitespace-nowrap sm:gap-10">
                {[0, 1, 2, 3].map((dup) => (
                  <span
                    key={dup}
                    className={`font-display text-2xl tracking-[0.14em] sm:text-4xl lg:text-5xl ${band.textClass}`}
                  >
                    {band.label} <span className="mx-3 text-[#d4af37]/50 sm:mx-4">✦</span>
                  </span>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between px-6 sm:px-10">
                <span className="text-[11px] tracking-[0.22em] uppercase text-[#b3a490]">
                  {band.sub}
                </span>
                <span className="text-[11px] tracking-[0.2em] uppercase text-[#f1d98a] transition group-hover:translate-x-1">
                  Enter →
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Right: Actual Client Story Video Film */}
        <div className="relative flex min-h-[460px] flex-col justify-between overflow-hidden bg-[#0b0607] p-6 sm:p-10">
          <div className="relative z-10 flex items-center justify-between">
            <span className="text-[11px] tracking-[0.28em] uppercase text-[#d4af37]">
              II — The Culinary Film
            </span>
            <span className="rounded-full border border-[#d4af37]/30 bg-black/60 px-3 py-1 text-[10px] tracking-[0.2em] uppercase text-[#d8cbb8]">
              Gwalior Preview
            </span>
          </div>

          <div className="relative my-6 overflow-hidden rounded-3xl border border-[#d4af37]/35 bg-black shadow-[0_25px_70px_rgba(0,0,0,0.85)]">
            <video
              ref={videoRef}
              src="/videos/vedachal-story.mp4"
              poster="/images/gwalior-fort.jpg"
              loop
              muted={videoMuted}
              playsInline
              preload="metadata"
              className="block aspect-video w-full bg-black object-contain"
            />
            <div className="absolute bottom-4 right-4 flex items-center gap-2">
              <button
                type="button"
                onClick={toggleVideoPlay}
                aria-label={videoPlaying ? "Pause story film" : "Play story film"}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d4af37]/50 bg-black/75 text-[#f1d98a] backdrop-blur-md transition hover:border-[#f1d98a]"
              >
                {videoPlaying ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="h-4 w-4" />
                )}
              </button>
              <button
                type="button"
                onClick={toggleVideoMute}
                aria-label={videoMuted ? "Unmute story film" : "Mute story film"}
                className="flex items-center gap-2 rounded-full border border-[#d4af37]/50 bg-black/75 px-4 py-2 text-[11px] tracking-[0.18em] uppercase text-[#f1d98a] backdrop-blur-md transition hover:border-[#f1d98a]"
              >
                {videoMuted ? (
                  <>
                    <VolumeX className="h-3.5 w-3.5" />
                    <span>Unmute Film</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>Sound On</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
            <p className="max-w-md font-serif text-xl italic text-[#e3d5c3]">
              &ldquo;Where heritage, flavour and architectural experience come
              together.&rdquo;
            </p>
            <Link
              href="/franchise"
              className="text-xs tracking-[0.22em] uppercase text-[#d4af37] hover:text-[#f1d98a]"
            >
              Franchise Enquiries →
            </Link>
          </div>
        </div>
      </section>

      {/* 4. SECTION III — INTERACTIVE 3D GOLD EMBLEM + MURAL STUDY POSTER */}
      <section className="grid grid-cols-1 border-b border-[#d4af37]/15 lg:grid-cols-2">
        {/* Left: Three.js 3D Royal Seal */}
        <div className="relative flex flex-col justify-between overflow-hidden bg-[radial-gradient(circle_at_center,rgba(59,13,20,0.45)_0%,#070506_70%)] px-6 py-16 sm:px-12">
          <div className="flex items-center justify-between">
            <span className="text-[11px] tracking-[0.28em] uppercase text-[#d4af37]">
              III — The Royal Seal (Interactive 3D)
            </span>
            <span className="text-[11px] tracking-[0.18em] uppercase text-[#8d7d6a]">
              Move cursor to tilt
            </span>
          </div>

          <div className="relative my-4 flex min-h-[360px] items-center justify-center sm:min-h-[440px]">
            <div className="pointer-events-none absolute select-none font-display text-[110px] tracking-widest text-[#d4af37]/[0.05] sm:text-[160px]">
              ॐ
            </div>
            <div className="relative z-10 w-full">
              <VedachalMedallion3D />
            </div>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="font-serif text-2xl font-light text-[#f4ece1]">
                The Six-Petal Sacred Lotus
              </h3>
              <p className="mt-1 text-xs text-[#a89985]">
                Representing the six Ayurvedic Rasas balanced on every Vedachal
                kansa plate.
              </p>
            </div>
            <Link
              href="/menu"
              className="btn-apple-glass rounded-full border border-[#d4af37]/45 px-5 py-2 text-[11px] tracking-[0.2em] uppercase text-[#f1d98a] transition hover:border-[#f1d98a] hover:bg-[#2b090f]"
            >
              [ View Menu Dossier ]
            </Link>
          </div>
        </div>

        {/* Right: Sandstone Bas-Relief Poster Study */}
        <div className="relative flex items-center justify-center bg-[#120b0c] px-6 py-16 sm:px-12">
          <div className="w-full max-w-md rounded-3xl border border-[#d4af37]/30 bg-[#0b0607] p-6 shadow-2xl">
            <div className="flex items-center justify-between text-[10px] tracking-[0.24em] uppercase text-[#987a36]">
              <span>Architectural Study</span>
              <span>Fig n°1</span>
            </div>

            <div className="relative mt-4 aspect-[3/4] overflow-hidden rounded-2xl border border-[#d4af37]/20">
              <Image
                src="/images/wall-mural.jpg"
                alt="Hand-carved sandstone Vedic wall mural"
                fill
                sizes="(max-width: 768px) 100vw, 448px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090506]/90 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="font-serif text-2xl font-light text-[#f4ece1]">
                  Every <span className="font-display text-[#f1d98a]">WALL</span>{" "}
                  holds a scripture.
                </p>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#b3a490]">
              From Maa Annapurna welcoming guests at the threshold to scenes
              inspired by the Upanishads, Vedachal&apos;s sandstone reliefs turn
              every meal into a living gallery.
            </p>
          </div>
        </div>
      </section>

      {/* 5. SECTION IV — GWALIOR HERITAGE & VIP LAUNCH SPOTLIGHT */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <Image
          src="/images/gwalior-fort.jpg"
          alt="Twilight view toward Gwalior Fort through carved sandstone arches"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070506]/95 via-[#18060a]/80 to-[#070506]/85" />

        <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-10 px-6 sm:px-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] tracking-[0.3em] uppercase text-[#d4af37]">
              IV — Gwalior, Get Ready
            </p>
            <h2 className="mt-3 font-serif text-4xl font-light leading-tight text-[#f4ece1] sm:text-6xl">
              An Inaugural Sanctuary{" "}
              <span className="italic text-[#f1d98a]">Coming Soon</span> to
              Gwalior.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#d3c5b2] sm:text-base">
              Be among the first patrons to experience our carved dining
              colonnade, copper coffee bar, and evening molecular theatre. Join
              the VIP Waitlist for private pre-launch tastings or enquire for
              luxury hospitality franchise partnerships.
            </p>
          </div>

          <div className="flex flex-wrap gap-3.5">
            <Link
              href="/waitlist"
              className="btn-apple-glass rounded-full border border-[#d4af37] bg-[#2b090f] px-8 py-3.5 text-xs font-medium tracking-[0.22em] uppercase text-[#f1d98a] shadow-[0_0_30px_rgba(212,175,55,0.25)] transition hover:brightness-110"
            >
              [ Join VIP Waitlist ]
            </Link>
            <Link
              href="/franchise"
              className="btn-apple-glass rounded-full border border-[#d4af37]/45 bg-black/60 px-8 py-3.5 text-xs font-medium tracking-[0.22em] uppercase text-[#f4ece1] backdrop-blur-md transition hover:border-[#d4af37] hover:text-[#f1d98a]"
            >
              Franchise Enquiry
            </Link>
          </div>
        </div>
      </section>

      {/* 6. SECTION V — CULINARY SPOTLIGHT CAROUSEL & LIGHTBOX */}
      <SpotlightCarousel />
    </div>
  );
}
