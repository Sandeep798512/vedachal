"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Bookmark, Search, Sparkles, Trash2, X } from "lucide-react";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { useVedachal } from "@/context/VedachalContext";
import {
  MENU_ITEMS,
  type DietaryTag,
  type MenuCategory,
  type MenuItem,
} from "@/data/vedachalData";

const CATEGORIES: MenuCategory[] = [
  "All",
  "Vedic Starters",
  "Royal Mains & Thalis",
  "Artisanal Coffee",
  "Molecular Mocktails",
  "Royal Mithai & Desserts",
];

const DIETARY_FILTERS: ("All" | DietaryTag)[] = [
  "All",
  "Signature",
  "Jain Option",
  "Sattvic",
];

export default function MenuPage() {
  const {
    shortlistIds,
    shortlistSet,
    toggleShortlist,
    clearShortlist,
    openReservation,
  } = useVedachal();

  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [category, setCategory] = useState<MenuCategory>("All");
  const [dietary, setDietary] = useState<"All" | DietaryTag>("All");
  const [activeDish, setActiveDish] = useState<MenuItem | null>(null);
  const [shortlistOpen, setShortlistOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (activeDish) setActiveDish(null);
        else if (shortlistOpen) setShortlistOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeDish, shortlistOpen]);

  const featuredDish = useMemo(
    () => MENU_ITEMS.find((item) => item.featured) ?? MENU_ITEMS[0],
    []
  );

  const filteredItems = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (category !== "All" && item.category !== category) return false;
      if (dietary !== "All" && !item.dietary.includes(dietary)) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.origin.toLowerCase().includes(q) ||
        item.tastingNote.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q)
      );
    });
  }, [deferredQuery, category, dietary]);

  const shortlistedItems = useMemo(
    () => MENU_ITEMS.filter((item) => shortlistSet.has(item.id)),
    [shortlistSet]
  );

  return (
    <div className="min-h-screen bg-[#070506] pt-24 pb-24 text-[#f4ece1]">
      {/* Page Hero */}
      <section className="border-b border-[#d4af37]/15 bg-royal-radial px-6 py-12 sm:px-10 sm:py-16">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] tracking-[0.3em] uppercase text-[#d4af37]">
              The Granth • Interactive Culinary Archive
            </p>
            <h1 className="mt-3 font-serif text-4xl font-light sm:text-6xl">
              Every Course{" "}
              <span className="font-display text-gold-gradient">COUNTED.</span>
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#b3a490] sm:text-base">
              Explore our 100% pure vegetarian repertoire — from Ayurvedic kansa
              thalis and single-estate hammered brass espresso to botanical
              molecular mocktails. Bookmark favourites to curate your table
              tasting list.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="rounded-full border border-[#d4af37]/30 bg-black/50 px-4 py-2 text-xs tracking-[0.2em] uppercase text-[#d8cbb8]">
              {filteredItems.length} Creations Shown
            </span>
            <button
              type="button"
              onClick={() => setShortlistOpen(true)}
              className="flex items-center gap-2 rounded-full border border-[#d4af37]/70 bg-[#2b090f] px-5 py-2 text-xs tracking-[0.18em] uppercase text-[#f1d98a] transition hover:border-[#f1d98a]"
            >
              <Bookmark className="h-3.5 w-3.5 fill-[#d4af37]" />
              Tasting List ({shortlistIds.length})
            </button>
          </div>
        </div>
      </section>

      {/* Compact Sticky Search & Filter Bar (Non-occluding design) */}
      <section className="sticky top-[74px] z-30 border-b border-[#d4af37]/20 bg-[#0a0607]/92 px-6 py-3.5 backdrop-blur-xl sm:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            {/* Search Input */}
            <div className="relative w-full md:max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#987a36]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search dish, origin, or tasting note..."
                className="w-full rounded-full border border-[#d4af37]/25 bg-[#120b0d] py-2 pr-4 pl-10 text-xs text-[#f4ece1] placeholder:text-[#7c6e5e] focus:border-[#d4af37] focus:outline-none"
              />
            </div>

            {/* Dietary Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-[10px] tracking-[0.2em] uppercase text-[#8d7d6a]">
                Discipline:
              </span>
              {DIETARY_FILTERS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setDietary(tag)}
                  className={`rounded-full border px-3 py-1 text-[11px] tracking-wider transition ${
                    dietary === tag
                      ? "border-[#d4af37] bg-[#2b090f] text-[#f1d98a]"
                      : "border-[#d4af37]/20 bg-black/40 text-[#b3a490] hover:border-[#d4af37]/50"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`shrink-0 rounded-full border px-4 py-1.5 text-[11px] tracking-[0.15em] uppercase transition ${
                    active
                      ? "border-[#d4af37] bg-[#f1d98a] font-medium text-[#12090a]"
                      : "border-[#d4af37]/20 bg-[#120b0d] text-[#d8cbb8] hover:border-[#d4af37]/55"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-6 pt-10 sm:px-10">
        {/* Plate I — Featured Spotlight */}
        {category === "All" && !query && dietary === "All" && (
          <div className="mb-12 grid grid-cols-1 overflow-hidden rounded-3xl border border-[#d4af37]/35 bg-gradient-to-br from-[#1b080c] via-[#0e0809] to-[#080506] lg:grid-cols-12">
            <div className="relative min-h-[280px] lg:col-span-5">
              <Image
                src={featuredDish.image}
                alt={featuredDish.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute top-4 left-4 rounded-full border border-[#d4af37]/50 bg-black/75 px-3.5 py-1 text-[10px] tracking-[0.22em] uppercase text-[#f1d98a] backdrop-blur-sm">
                Plate I • The Standing Entry
              </div>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
              <div>
                <div className="flex items-center justify-between text-[11px] tracking-[0.22em] uppercase text-[#d4af37]">
                  <span>{featuredDish.origin}</span>
                  <span>{featuredDish.code}</span>
                </div>
                <h2 className="mt-2 font-serif text-3xl font-light text-[#f4ece1] sm:text-4xl">
                  {featuredDish.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#c6b7a3]">
                  {featuredDish.story}
                </p>
                <p className="mt-3 text-xs italic text-[#e3c36e]">
                  {featuredDish.tastingNote}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#d4af37]/15 pt-5">
                <div className="font-display text-xl text-[#f1d98a]">
                  ₹{featuredDish.price.toLocaleString("en-IN")}
                </div>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => toggleShortlist(featuredDish.id)}
                    className={`flex items-center gap-2 rounded-full border px-5 py-2 text-xs tracking-[0.18em] uppercase transition ${
                      shortlistSet.has(featuredDish.id)
                        ? "border-[#d4af37] bg-[#2b090f] text-[#f1d98a]"
                        : "border-[#d4af37]/35 text-[#f4ece1] hover:border-[#d4af37]"
                    }`}
                  >
                    <Bookmark
                      className={`h-3.5 w-3.5 ${
                        shortlistSet.has(featuredDish.id)
                          ? "fill-[#d4af37] text-[#d4af37]"
                          : ""
                      }`}
                    />
                    {shortlistSet.has(featuredDish.id)
                      ? "In Tasting List"
                      : "Save to Tasting"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveDish(featuredDish)}
                    className="rounded-full border border-[#d4af37]/60 bg-[#2b090f] px-5 py-2 text-xs tracking-[0.18em] uppercase text-[#f1d98a] hover:border-[#f1d98a]"
                  >
                    [ Read Full Dossier ]
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="rounded-3xl border border-[#d4af37]/20 bg-[#100a0b] py-16 text-center">
            <p className="font-serif text-2xl text-[#d8cbb8]">
              No creations match your current filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("All");
                setDietary("All");
              }}
              className="mt-4 rounded-full border border-[#d4af37]/50 px-6 py-2 text-xs tracking-[0.2em] uppercase text-[#f1d98a]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => {
              const saved = shortlistSet.has(item.id);
              return (
                <article
                  key={item.id}
                  className="cv-auto group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#d4af37]/25 bg-[#100a0b] transition duration-300 hover:border-[#d4af37]/65"
                >
                  <div>
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#100a0b] via-transparent to-black/35" />

                      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                        <span className="rounded-full border border-[#d4af37]/40 bg-black/70 px-3 py-1 text-[10px] tracking-[0.18em] uppercase text-[#f1d98a] backdrop-blur-sm">
                          {item.category}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleShortlist(item.id)}
                          aria-pressed={saved}
                          aria-label={
                            saved
                              ? `Remove ${item.title} from tasting list`
                              : `Save ${item.title} to tasting list`
                          }
                          className={`flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition ${
                            saved
                              ? "border-[#d4af37] bg-[#2b090f] text-[#f1d98a]"
                              : "border-[#d4af37]/30 bg-black/65 text-[#d8cbb8] hover:border-[#d4af37]"
                          }`}
                        >
                          <Bookmark
                            className={`h-4 w-4 ${saved ? "fill-[#d4af37]" : ""}`}
                          />
                        </button>
                      </div>

                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] tracking-[0.22em] uppercase text-[#d4af37]">
                        <span>{item.origin}</span>
                        <span>{item.code}</span>
                      </div>
                    </div>

                    <div className="p-5">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-serif text-2xl font-light text-[#f4ece1]">
                          {item.title}
                        </h3>
                        <span className="shrink-0 font-display text-sm text-[#f1d98a]">
                          ₹{item.price}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#a89985]">
                        {item.tastingNote}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {item.dietary.map((d) => (
                          <span
                            key={d}
                            className="rounded-full border border-[#d4af37]/20 bg-[#1a090d] px-2.5 py-0.5 text-[10px] tracking-wider text-[#d8cbb8]"
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#d4af37]/15 px-5 py-3.5">
                    <button
                      type="button"
                      onClick={() => setActiveDish(item)}
                      className="text-[11px] tracking-[0.2em] uppercase text-[#f1d98a] hover:underline"
                    >
                      [ Inspect Story ]
                    </button>
                    <button
                      type="button"
                      onClick={() => openReservation("Main Dining Hall")}
                      className="text-[11px] tracking-[0.16em] uppercase text-[#9e8e7a] hover:text-[#f4ece1]"
                    >
                      Reserve →
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Dish Dossier Modal */}
      <AnimatePresence>
        {activeDish && (
          <motion.div
            key="dish-dossier"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveDish(null)}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/85 p-4 backdrop-blur-lg"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={activeDish.title}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[90vh] w-full max-w-2xl grid-cols-1 overflow-y-auto rounded-3xl border border-[#d4af37]/40 bg-[#0d0708] text-[#f4ece1] shadow-2xl sm:grid-cols-2"
            >
              <button
                type="button"
                onClick={() => setActiveDish(null)}
                aria-label="Close dish dossier"
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#d4af37]/60 bg-black/85 text-[#f1d98a] transition hover:border-[#f1d98a] hover:bg-[#2b090f]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-square sm:aspect-auto sm:min-h-[380px]">
                <Image
                  src={activeDish.image}
                  alt={activeDish.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 336px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-center justify-between text-[10px] tracking-[0.24em] uppercase text-[#d4af37]">
                    <span>{activeDish.code}</span>
                    <span>{activeDish.origin}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-3xl font-light">
                    {activeDish.title}
                  </h3>
                  <p className="mt-1 font-display text-lg text-[#f1d98a]">
                    ₹{activeDish.price.toLocaleString("en-IN")}
                  </p>
                  <p className="mt-4 text-xs italic text-[#e3c36e]">
                    {activeDish.tastingNote}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#b3a490]">
                    {activeDish.story}
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => toggleShortlist(activeDish.id)}
                    className="w-full rounded-full border border-[#d4af37]/45 py-2.5 text-xs tracking-[0.2em] uppercase text-[#f1d98a] hover:bg-[#2b090f]"
                  >
                    {shortlistSet.has(activeDish.id)
                      ? "Remove from Tasting List"
                      : "+ Add to Tasting List"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveDish(null);
                      openReservation("Main Dining Hall");
                    }}
                    className="w-full rounded-full border border-[#d4af37] bg-[#2b090f] py-2.5 text-xs tracking-[0.2em] uppercase text-[#f1d98a]"
                  >
                    [ Reserve Table ]
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tasting Shortlist Drawer */}
      <AnimatePresence>
        {shortlistOpen && (
          <motion.div
            key="shortlist-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShortlistOpen(false)}
            className="fixed inset-0 z-[110] flex justify-end bg-black/75 backdrop-blur-sm"
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-md flex-col justify-between border-l border-[#d4af37]/30 bg-[#0b0607] p-6 text-[#f4ece1]"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#d4af37]/15 pb-4">
                  <div>
                    <p className="text-[10px] tracking-[0.25em] uppercase text-[#d4af37]">
                      Curated Selection
                    </p>
                    <h3 className="mt-1 font-serif text-2xl">
                      My Tasting List ({shortlistedItems.length})
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShortlistOpen(false)}
                    aria-label="Close tasting list"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d4af37]/30 text-[#d8cbb8]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {shortlistedItems.length === 0 ? (
                  <p className="mt-10 text-center text-sm text-[#8d7d6a]">
                    Tap the bookmark icon on any dish or molecular mocktail to
                    build your personal tasting list for your visit.
                  </p>
                ) : (
                  <div className="mt-5 space-y-3 overflow-y-auto max-h-[60vh] pr-1">
                    {shortlistedItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-[#d4af37]/20 bg-[#130b0d] p-3"
                      >
                        <div className="flex items-center gap-3">
                          <div className="relative h-12 w-12 overflow-hidden rounded-xl">
                            <Image
                              src={item.image}
                              alt={item.title}
                              fill
                              sizes="48px"
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <div className="font-serif text-base text-[#f4ece1]">
                              {item.title}
                            </div>
                            <div className="text-[11px] text-[#d4af37]">
                              ₹{item.price} • {item.category}
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleShortlist(item.id)}
                          aria-label={`Remove ${item.title}`}
                          className="text-[#9e8e7a] hover:text-[#f1d98a]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2.5 border-t border-[#d4af37]/15 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShortlistOpen(false);
                    openReservation("Main Dining Hall");
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-[#d4af37] bg-[#2b090f] py-3 text-xs tracking-[0.2em] uppercase text-[#f1d98a]"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  [ Reserve Table With Tasting ]
                </button>
                {shortlistedItems.length > 0 && (
                  <button
                    type="button"
                    onClick={clearShortlist}
                    className="w-full py-2 text-[11px] tracking-[0.18em] uppercase text-[#8d7d6a] hover:text-[#f4ece1]"
                  >
                    Clear List
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
