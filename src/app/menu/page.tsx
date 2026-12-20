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
  "International Fusion",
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
    <div className="min-h-screen bg-transparent pt-24 pb-24 text-black">
      {/* Page Hero */}
      <section className="border-b border-black/10 bg-transparent px-6 py-12 sm:px-10 sm:py-16">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#9a6b16]">
              The Granth • Interactive Culinary Archive
            </p>
            <h1 className="mt-3 font-serif text-5xl font-normal leading-[0.98] tracking-[-0.025em] text-black sm:text-7xl">
              Every Course{" "}
              <span className="font-display font-black tracking-[-0.03em] text-gold-gradient">
                COUNTED.
              </span>
            </h1>
            <p className="mt-4 max-w-2xl font-serif text-lg leading-[1.45] text-black sm:text-xl">
              Bringing together India&apos;s iconic vegetarian dishes from
              Kashmir to Kanyakumari alongside international fusion cuisine,
              molecular drinks, and dining served in traditional bronze
              utensils.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-black/15 bg-white px-4 py-2 text-xs tracking-[0.2em] uppercase text-black">
              {filteredItems.length} Creations Shown
            </span>
            <button
              type="button"
              onClick={() => setShortlistOpen(true)}
              className="flex items-center gap-2 rounded-full border border-black bg-black px-5 py-2 text-xs tracking-[0.18em] uppercase text-white transition hover:bg-[#6e4a29] hover:border-[#6e4a29]"
            >
              <Bookmark className="h-3.5 w-3.5 fill-white" />
              Tasting List ({shortlistIds.length})
            </button>
          </div>
        </div>
      </section>

      {/* Compact Sticky Search & Filter Bar */}
      <section className="sticky top-[74px] z-30 border-b border-black/10 bg-white/92 px-6 py-3.5 backdrop-blur-xl sm:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6e4a29]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search dish, origin, or tasting note..."
                className="w-full rounded-full border border-black/15 bg-[#f7f5f1] py-2 pr-4 pl-10 text-xs text-black placeholder:text-[#8e857a] focus:border-[#6e4a29] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-[10px] tracking-[0.2em] uppercase text-[#766e64]">
                Discipline:
              </span>
              {DIETARY_FILTERS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setDietary(tag)}
                  className={`rounded-full border px-3 py-1 text-[11px] tracking-wider transition ${
                    dietary === tag
                      ? "border-black bg-black text-white"
                      : "border-black/15 bg-[#f7f5f1] text-black hover:border-[#6e4a29]"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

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
                      ? "border-[#6e4a29] bg-[#6e4a29] font-medium text-white"
                      : "border-black/15 bg-white text-black hover:border-black"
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
          <div className="mb-12 grid grid-cols-1 overflow-hidden rounded-3xl border border-black/12 bg-[#f7f5f1] lg:grid-cols-12">
            <div className="relative min-h-[280px] lg:col-span-5">
              <Image
                src={featuredDish.image}
                alt={featuredDish.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute top-4 left-4 rounded-full border border-white/40 bg-white/90 px-3.5 py-1 text-[10px] tracking-[0.22em] uppercase text-black backdrop-blur-sm">
                Plate I • The Standing Entry
              </div>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
              <div>
                <div className="flex items-center justify-between text-[11px] tracking-[0.22em] uppercase text-[#6e4a29]">
                  <span>{featuredDish.origin}</span>
                  <span>{featuredDish.code}</span>
                </div>
                <h2 className="mt-2 font-serif text-3xl font-medium text-black sm:text-4xl">
                  {featuredDish.title}
                </h2>
                <p className="mt-3 font-serif text-base leading-relaxed text-black sm:text-lg">
                  {featuredDish.story}
                </p>
                <p className="mt-3 font-serif text-sm italic text-[#9a6b16]">
                  {featuredDish.tastingNote}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-5">
                <div className="font-display text-xl text-black">
                  ₹{featuredDish.price.toLocaleString("en-IN")}
                </div>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => toggleShortlist(featuredDish.id)}
                    className={`flex items-center gap-2 rounded-full border px-5 py-2 text-xs tracking-[0.18em] uppercase transition ${
                      shortlistSet.has(featuredDish.id)
                        ? "border-[#6e4a29] bg-[#f3e5d8] text-[#6e4a29]"
                        : "border-black/20 bg-white text-black hover:border-black"
                    }`}
                  >
                    <Bookmark
                      className={`h-3.5 w-3.5 ${
                        shortlistSet.has(featuredDish.id)
                          ? "fill-[#6e4a29] text-[#6e4a29]"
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
                    className="rounded-full bg-black px-5 py-2 text-xs tracking-[0.18em] uppercase text-white transition hover:bg-[#6e4a29]"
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
          <div className="rounded-3xl border border-black/12 bg-[#f7f5f1] py-16 text-center">
            <p className="font-serif text-2xl text-black">
              No creations match your current filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("All");
                setDietary("All");
              }}
              className="mt-4 rounded-full bg-black px-6 py-2 text-xs tracking-[0.2em] uppercase text-white"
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
                  className="cv-auto group flex flex-col justify-between overflow-hidden rounded-3xl border border-black/12 bg-[#f7f5f1] transition duration-300 hover:border-[#6e4a29]"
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
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/20" />

                      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                        <span className="rounded-full border border-white/40 bg-white/90 px-3 py-1 text-[10px] tracking-[0.18em] uppercase text-black backdrop-blur-sm">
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
                              ? "border-[#6e4a29] bg-[#6e4a29] text-white"
                              : "border-white/40 bg-white/90 text-black hover:border-black"
                          }`}
                        >
                          <Bookmark
                            className={`h-4 w-4 ${saved ? "fill-white" : ""}`}
                          />
                        </button>
                      </div>

                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] tracking-[0.22em] uppercase text-[#f3e5d8]">
                        <span>{item.origin}</span>
                        <span>{item.code}</span>
                      </div>
                    </div>

                    <div className="p-5">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-serif text-2xl font-medium text-black">
                          {item.title}
                        </h3>
                        <span className="shrink-0 font-display text-sm font-bold text-[#9a6b16]">
                          ₹{item.price}
                        </span>
                      </div>
                      <p className="mt-2 font-serif text-base leading-snug text-black">
                        {item.tastingNote}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {item.dietary.map((d) => (
                          <span
                            key={d}
                            className="rounded-full border border-black/12 bg-white px-2.5 py-0.5 text-[10px] tracking-wider text-black"
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-black/10 px-5 py-3.5">
                    <button
                      type="button"
                      onClick={() => setActiveDish(item)}
                      className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#6e4a29] hover:underline"
                    >
                      [ Inspect Story ]
                    </button>
                    <button
                      type="button"
                      onClick={() => openReservation("Main Dining Hall")}
                      className="text-[11px] tracking-[0.16em] uppercase text-[#766e64] hover:text-black"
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
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/55 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={activeDish.title}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[90vh] w-full max-w-2xl grid-cols-1 overflow-y-auto rounded-3xl border border-black/15 bg-white text-black shadow-2xl sm:grid-cols-2"
            >
              <button
                type="button"
                onClick={() => setActiveDish(null)}
                aria-label="Close dish dossier"
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white/95 text-black transition hover:border-black"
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
                  <div className="flex items-center justify-between text-[10px] tracking-[0.24em] uppercase text-[#6e4a29]">
                    <span>{activeDish.code}</span>
                    <span>{activeDish.origin}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-3xl font-light text-black">
                    {activeDish.title}
                  </h3>
                  <p className="mt-1 font-display text-lg text-[#6e4a29]">
                    ₹{activeDish.price.toLocaleString("en-IN")}
                  </p>
                  <p className="mt-4 text-xs italic text-[#6e4a29]">
                    {activeDish.tastingNote}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#4a453e]">
                    {activeDish.story}
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => toggleShortlist(activeDish.id)}
                    className="w-full rounded-full border border-black/20 bg-[#f7f5f1] py-2.5 text-xs tracking-[0.2em] uppercase text-black hover:border-black"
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
                    className="w-full rounded-full bg-black py-2.5 text-xs tracking-[0.2em] uppercase text-white transition hover:bg-[#6e4a29]"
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
            className="fixed inset-0 z-[110] flex justify-end bg-black/50 backdrop-blur-sm"
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-md flex-col justify-between border-l border-black/15 bg-white p-6 text-black"
            >
              <div>
                <div className="flex items-center justify-between border-b border-black/10 pb-4">
                  <div>
                    <p className="text-[10px] tracking-[0.25em] uppercase text-[#6e4a29]">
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
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-white text-black"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {shortlistedItems.length === 0 ? (
                  <p className="mt-10 text-center text-sm text-[#766e64]">
                    Tap the bookmark icon on any dish or molecular mocktail to
                    build your personal tasting list for your visit.
                  </p>
                ) : (
                  <div className="mt-5 max-h-[60vh] space-y-3 overflow-y-auto pr-1">
                    {shortlistedItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-black/10 bg-[#f7f5f1] p-3"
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
                            <div className="font-serif text-base text-black">
                              {item.title}
                            </div>
                            <div className="text-[11px] text-[#6e4a29]">
                              ₹{item.price} • {item.category}
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleShortlist(item.id)}
                          aria-label={`Remove ${item.title}`}
                          className="text-[#766e64] hover:text-black"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2.5 border-t border-black/10 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShortlistOpen(false);
                    openReservation("Main Dining Hall");
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-black py-3 text-xs tracking-[0.2em] uppercase text-white transition hover:bg-[#6e4a29]"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  [ Reserve Table With Tasting ]
                </button>
                {shortlistedItems.length > 0 && (
                  <button
                    type="button"
                    onClick={clearShortlist}
                    className="w-full py-2 text-[11px] tracking-[0.18em] uppercase text-[#766e64] hover:text-black"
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
