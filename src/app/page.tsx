"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FounderStorySection } from "@/components/home/FounderStorySection";
import { SacredRootsWheel } from "@/components/home/SacredRootsWheel";
import { SpotlightCarousel } from "@/components/home/SpotlightCarousel";
import { LazyAutoVideo } from "@/components/ui/LazyAutoVideo";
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
        <div className="h-44 w-44 animate-pulse rounded-full border border-black/15 bg-[#e5e5e5]" />
      </div>
    ),
  }
);

/* Exact Foundré-inspired pastel & warm editorial marquee bands */
const MARQUEE_ROUTES = [
  {
    href: "/menu",
    label: "THE INTERACTIVE MENU",
    sub: "Kansa Thalis • Saffron Starters • Molecular Mocktails",
    bgClass: "bg-[#f3e5d8]",
    textClass: "text-black",
    subClass: "text-[#6e4a29]",
  },
  {
    href: "/our-space",
    label: "OUR GWALIOR SPACE",
    sub: "Sandstone Murals • Copper Espresso Bar • Onyx Lounge",
    bgClass: "bg-[#dfe5dd]",
    textClass: "text-black",
    subClass: "text-[#4a5547]",
  },
  {
    href: "/waitlist",
    label: "VIP LAUNCH WAITLIST",
    sub: "Priority Tasting Invites • Founding Patron Access",
    bgClass: "bg-[#f4ebd0]",
    textClass: "text-black",
    subClass: "text-[#6e4a29]",
  },
  {
    href: "/franchise",
    label: "FRANCHISE PARTNERSHIP",
    sub: "Turnkey Luxury Hospitality • Heritage Culinary IP",
    bgClass: "bg-[#ebe2d9]",
    textClass: "text-black",
    subClass: "text-[#5c4938]",
  },
];

export default function HomePage() {
  const { openReservation, openWaitlist } = useVedachal();

  return (
    <div className="bg-transparent text-black">
      {/* 1. HERO SECTION (Exact Foundré 50/50 White Liquid Silk Canvas + Editorial Photo Split) */}
      <section className="relative grid min-h-screen grid-cols-1 lg:grid-cols-2">
        {/* Left Transparent Editorial Column showing Live WebGL Liquid Silk */}
        <div className="relative flex flex-col justify-between overflow-hidden bg-transparent px-6 pt-28 pb-12 sm:px-12 lg:px-16 lg:pt-36 lg:pb-16">
          <div className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-[#f3e5d8]/75 blur-[100px]" />

          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/85 px-4 py-1.5 text-[10px] tracking-[0.28em] uppercase text-[#6e4a29] backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6e4a29]" />
              Gwalior • Inaugural Flagship
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 my-8"
          >
            <h1 className="font-serif text-5xl font-normal leading-[0.98] tracking-[-0.025em] text-black sm:text-7xl xl:text-[82px]">
              The{" "}
              <span className="font-display font-black tracking-[-0.03em] text-gold-gradient">
                CUISINE
              </span>{" "}
              is not the point.
              <br />
              The{" "}
              <span className="font-display font-black tracking-[-0.03em] text-gold-gradient">
                VEDAS
              </span>{" "}
              behind it are.
            </h1>

            <p className="mt-7 max-w-xl font-serif text-lg font-normal leading-[1.42] text-black sm:text-[22px]">
              Iconic vegetarian flavours from Kashmir to Kanyakumari united
              with international fusion cuisine, molecular drinks, and
              traditional bronze utensils.
            </p>
            <p className="mt-3 max-w-xl font-serif text-lg font-normal leading-[1.42] text-black sm:text-[22px]">
              Rooted in Indian Heritage. Inspired by the Vedas.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => openReservation("Main Dining Hall")}
                className="rounded-full border border-black bg-black px-7 py-3.5 text-xs font-semibold tracking-[0.22em] uppercase text-white transition hover:bg-[#9f711b] hover:border-[#9f711b]"
              >
                [ Reserve a Table ]
              </button>
              <button
                type="button"
                onClick={openWaitlist}
                className="rounded-full border border-black/25 bg-white/95 px-7 py-3.5 text-xs font-semibold tracking-[0.22em] uppercase text-black transition hover:border-[#9f711b] hover:text-[#9f711b]"
              >
                Join VIP Waitlist
              </button>
            </div>
          </motion.div>

          {/* Bottom micro meta */}
          <div className="relative z-10 flex flex-wrap items-center gap-5 border-t border-black/15 pt-5 text-xs font-medium tracking-[0.2em] uppercase text-black">
            <span>Kashmir to Kanyakumari</span>
            <span>•</span>
            <span>International Fusion</span>
            <span>•</span>
            <span>Traditional Bronze Ware</span>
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
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15" />
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between rounded-2xl border border-white/25 bg-white/90 px-5 py-4 text-black backdrop-blur-md sm:bottom-10 sm:left-10 sm:right-10">
            <div>
              <p className="text-[10px] tracking-[0.25em] uppercase text-[#6e4a29]">
                Beyond Food • Beyond Tradition
              </p>
              <p className="mt-1 font-serif text-lg text-black">
                The Grand Dining Colonnade &amp; Onyx Bar
              </p>
            </div>
            <Link
              href="/our-space"
              className="btn-apple-glass flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/20 bg-black text-white transition hover:bg-[#6e4a29]"
              aria-label="Explore Our Space"
            >
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. SECTION I — STICKY SCROLL-DRIVEN SACRED ROOTS WHEEL */}
      <SacredRootsWheel />

      {/* 3. SECTION II — FOUNDRE-STYLE PASTEL MARQUEE NAV + BRAND FILM SPLIT (50/50) */}
      <section className="grid grid-cols-1 border-b border-black/10 lg:grid-cols-2">
        {/* Left: 4 Stacked Kinetic Marquee Navigation Bands */}
        <div className="flex flex-col divide-y divide-black/10">
          {MARQUEE_ROUTES.map((band) => (
            <Link
              key={band.href}
              href={band.href}
              className={`group relative flex min-h-[118px] flex-col justify-center overflow-hidden ${band.bgClass} py-5 transition duration-500 hover:brightness-[0.97] sm:min-h-[175px] sm:py-8`}
            >
              <div className="animate-marquee-slow flex items-center gap-8 whitespace-nowrap sm:gap-10">
                {[0, 1, 2, 3].map((dup) => (
                  <span
                    key={dup}
                    className={`font-display text-3xl font-black tracking-[0.04em] sm:text-5xl lg:text-[54px] ${band.textClass}`}
                  >
                    {band.label}{" "}
                    <span className="mx-3 text-[#9f711b]/55 sm:mx-4">✦</span>
                  </span>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between px-6 sm:px-10">
                <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-black/80">
                  {band.sub}
                </span>
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-black transition group-hover:translate-x-1">
                  Enter →
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Right: Actual Client Story Video Film */}
        <div className="relative flex min-h-[460px] flex-col justify-between overflow-hidden bg-[#f7f5f1] p-6 sm:p-10">
          <div className="relative z-10 flex items-center justify-between">
            <span className="text-[11px] tracking-[0.28em] uppercase text-[#6e4a29]">
              II — The Culinary Film
            </span>
            <span className="rounded-full border border-black/15 bg-white px-3 py-1 text-[10px] tracking-[0.2em] uppercase text-black">
              Gwalior Preview
            </span>
          </div>

          <div className="relative my-6 shadow-[0_24px_60px_rgba(0,0,0,0.12)]">
            <LazyAutoVideo
              src="/videos/vedachal-story.mp4"
              poster="/images/gwalior-fort.jpg"
              aspectClassName="aspect-video"
              objectClassName="object-contain"
              unmuteLabel="Unmute Film"
            />
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
            <p className="max-w-md font-serif text-xl italic text-black">
              &ldquo;Where heritage, flavour and architectural experience come
              together.&rdquo;
            </p>
            <Link
              href="/franchise"
              className="text-xs font-medium tracking-[0.22em] uppercase text-[#6e4a29] hover:text-black"
            >
              Franchise Enquiries →
            </Link>
          </div>
        </div>
      </section>

      {/* 4. SECTION III — INTERACTIVE 3D SEAL + WALKTHROUGH VIDEO STUDY (Fig n°1) */}
      <section className="grid grid-cols-1 border-b border-black/10 lg:grid-cols-2">
        {/* Left: Three.js 3D Royal Seal over Live Liquid Silk Canvas */}
        <div className="relative flex flex-col justify-between overflow-hidden bg-transparent px-6 py-16 sm:px-12">
          <div className="flex items-center justify-between">
            <span className="text-[11px] tracking-[0.28em] uppercase text-[#6e4a29]">
              III — The Royal Seal (Interactive 3D)
            </span>
            <span className="text-[11px] tracking-[0.18em] uppercase text-[#766e64]">
              Move cursor to tilt
            </span>
          </div>

          <div className="relative my-4 flex min-h-[360px] items-center justify-center sm:min-h-[440px]">
            <div className="pointer-events-none absolute select-none font-display text-[110px] tracking-widest text-[#6e4a29]/[0.07] sm:text-[160px]">
              ॐ
            </div>
            <div className="relative z-10 w-full">
              <VedachalMedallion3D />
            </div>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="font-serif text-3xl font-normal text-black">
                The Six-Petal Sacred Lotus
              </h3>
              <p className="mt-1.5 font-serif text-base text-black">
                Representing the six Ayurvedic Rasas balanced on every Vedachal
                kansa plate.
              </p>
            </div>
            <Link
              href="/menu"
              className="btn-apple-glass rounded-full border border-black/20 bg-white px-5 py-2 text-[11px] tracking-[0.2em] uppercase text-black transition hover:border-black hover:bg-black hover:text-white"
            >
              [ View Menu Dossier ]
            </Link>
          </div>
        </div>

        {/* Right: Sanctuary Walkthrough Reel (Foundré #e5e5e5 study panel) */}
        <div className="relative flex items-center justify-center bg-[#e5e5e5] px-6 py-16 sm:px-12">
          <div className="w-full max-w-md rounded-3xl border border-black/10 bg-white p-6 shadow-[0_24px_70px_rgba(0,0,0,0.08)]">
            <div className="mb-4 flex items-center justify-between text-[10px] tracking-[0.24em] uppercase text-[#6e4a29]">
              <span>Architectural Study</span>
              <span>Fig n°1</span>
            </div>

            <LazyAutoVideo
              src="/videos/vedachal-walkthrough.mp4"
              poster="/images/wall-mural.jpg"
              aspectClassName="aspect-[9/16] max-h-[560px]"
              objectClassName="object-contain"
              unmuteLabel="Unmute Reel"
              overlayCaption={
                <p className="font-serif text-3xl font-normal leading-tight text-white">
                  Every{" "}
                  <span className="font-display font-black text-[#e5be58]">
                    WALL
                  </span>{" "}
                  holds a scripture.
                </p>
              }
            />

            <p className="mt-4 font-serif text-base leading-relaxed text-black">
              From Maa Annapurna welcoming guests at the threshold to scenes
              inspired by the Upanishads, Vedachal&apos;s sandstone reliefs turn
              every meal into a living gallery.
            </p>
          </div>
        </div>
      </section>

      {/* 5. SECTION IV — GWALIOR HERITAGE & THE VEDACHAL TIMES LAUNCH */}
      <section className="relative overflow-hidden py-24 text-white sm:py-32">
        <Image
          src="/images/gwalior-fort.jpg"
          alt="Twilight view toward Gwalior Fort through carved sandstone arches"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/75" />

        <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-10 px-6 sm:px-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#e5be58]">
              IV — The Vedachal Times • Breaking News
            </p>
            <h2 className="mt-3 font-serif text-4xl font-light leading-tight text-white sm:text-6xl">
              Gwalior, Be Ready —{" "}
              <span className="italic text-[#f3e5d8]">
                Something Extraordinary
              </span>{" "}
              is Coming.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-200 sm:text-base">
              Be among the first patrons to experience our carved dining
              colonnade, copper coffee bar, traditional bronze thalis, and
              evening molecular theatre. Join the VIP Waitlist or explore
              Vedachal &amp; SUFO franchise partnerships.
            </p>
          </div>

          <div className="flex flex-wrap gap-3.5">
            <Link
              href="/waitlist"
              className="btn-apple-glass rounded-full border border-white bg-white px-8 py-3.5 text-xs font-medium tracking-[0.22em] uppercase text-black transition hover:bg-[#f3e5d8]"
            >
              [ Join VIP Waitlist ]
            </Link>
            <Link
              href="/franchise"
              className="btn-apple-glass rounded-full border border-white/40 bg-black/50 px-8 py-3.5 text-xs font-medium tracking-[0.22em] uppercase text-white backdrop-blur-md transition hover:border-white"
            >
              Franchise Enquiry
            </Link>
          </div>
        </div>
      </section>

      {/* 6. FOUNDER'S VISION — MR. SYAM SHUKLA (English / हिन्दी) */}
      <FounderStorySection />

      {/* 7. SECTION V — CULINARY SPOTLIGHT CAROUSEL & LIGHTBOX */}
      <SpotlightCarousel />
    </div>
  );
}
