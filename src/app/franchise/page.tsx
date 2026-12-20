"use client";

import { Building2, CheckCircle2, Compass, Crown, ShieldCheck, Sparkles } from "lucide-react";
import { useState } from "react";

/* Exact franchise models from Gwalior_All_Shoot_Scripts.pdf (Page 7) */
const FORMATS = [
  {
    id: "Premium Café Model (1,600+ sq.ft • ₹1.5 Cr+)",
    title: "Premium Café Model",
    area: "1,600 sq. ft. onwards",
    investment: "₹1.5 Crore onwards",
    desc: "Specialty coffee pavilion, artisanal mocktails, Kashmir-to-Kanyakumari small plates, fusion café fare, and heritage wall storytelling.",
  },
  {
    id: "Premium Fine Dine Model (2,600+ sq.ft • ₹2.5 Cr+)",
    title: "Premium Fine Dine Model",
    area: "2,600 sq. ft. onwards",
    investment: "₹2.5 Crore onwards",
    desc: "Full carved sandstone mural sanctuary, traditional bronze utensil thali dining, international fusion kitchen & molecular drinks bar.",
  },
  {
    id: "Vedachal & SUFO State / Master Franchise (₹1 Cr+)",
    title: "State & Master Franchise",
    area: "State / Regional Territory",
    investment: "₹1 Crore onwards",
    desc: "Multi-outlet territorial expansion rights in partnership with SUFO — build and scale Vedachal across an entire state.",
  },
];

const PILLARS = [
  {
    icon: Sparkles,
    title: "Proprietary Culinary & Molecular IP",
    desc: "Kashmir-to-Kanyakumari & international fusion recipes, traditional bronze ware protocols, and molecular beverage SOPs.",
  },
  {
    icon: Building2,
    title: "Architectural Design Bible",
    desc: "Every café features unique carvings, artwork, and murals inspired by the Vedas, Puranas, and Upanishads.",
  },
  {
    icon: Compass,
    title: "Centralized Procurement Ledger",
    desc: "Single-origin coffee estates, Pampore saffron, and heirloom spices audited centrally for consistent excellence.",
  },
  {
    icon: ShieldCheck,
    title: "Launch & Chef Training Team",
    desc: "End-to-end pre-opening kitchen training, hospitality rituals, and launch campaign playbooks backed by Vedachal & SUFO.",
  },
];

export default function FranchisePage() {
  const [format, setFormat] = useState(FORMATS[1].id);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [city, setCity] = useState("");
  const [propertyStatus, setPropertyStatus] = useState("Owned Commercial Space");
  const [investment, setInvestment] = useState("₹1.5 Crore onwards (Premium Café)");
  const [contact, setContact] = useState("");
  const [notes, setNotes] = useState("");
  const [dossierId, setDossierId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Math.floor(100 + Math.random() * 899);
    setDossierId(`VED-FRN-2026-${num}`);
  };

  return (
    <div className="min-h-screen bg-transparent pt-28 pb-24 text-black">
      {/* Hero */}
      <section className="border-b border-black/10 bg-transparent px-6 pb-16 sm:px-10">
        <div className="mx-auto max-w-[1440px]">
          <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#9a6b16]">
            Vedachal &amp; SUFO • Franchise Opportunities
          </p>
          <h1 className="mt-3 max-w-4xl font-serif text-5xl font-normal leading-[0.98] tracking-[-0.025em] text-black sm:text-7xl">
            Bring{" "}
            <span className="font-display font-black tracking-[-0.03em] text-gold-gradient">
              VEDACHAL™
            </span>{" "}
            to Your City.
          </h1>
          <p className="mt-5 max-w-2xl font-serif text-lg leading-[1.45] text-black sm:text-[21px]">
            Rooted in Indian Heritage. Inspired by the Vedas. We invite
            passionate entrepreneurs and investors to partner across our Premium
            Café, Premium Fine Dine, and SUFO State &amp; Master Franchise
            models.
          </p>

          {/* 4 Pillars */}
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-3xl border border-black/12 bg-white/95 p-6 shadow-sm"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-[#f3e5d8] text-[#9a6b16]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h2 className="mt-4 font-serif text-2xl font-medium text-black">
                    {pillar.title}
                  </h2>
                  <p className="mt-2 font-serif text-base leading-snug text-black">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Dedicated SUFO State & Master Franchise Highlight (Script 7) */}
          <div className="mt-10 flex flex-col justify-between gap-6 rounded-3xl border border-black/15 bg-[#f3e5d8]/90 p-7 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-3.5 py-1 text-[10px] font-semibold tracking-[0.22em] uppercase text-[#9a6b16]">
                <Crown className="h-3.5 w-3.5" />
                SUFO — State &amp; Master Franchise
              </div>
              <h2 className="mt-3 font-serif text-3xl font-medium text-black sm:text-4xl">
                Build a Brand Across an Entire State.
              </h2>
              <p className="mt-2 font-serif text-base leading-relaxed text-black sm:text-lg">
                Building a business is one thing, but building a brand with the
                potential to grow across an entire state is something different.
                SUFO opens doors for State and Master Franchise partnerships,
                starting from <strong>₹1 Crore onwards</strong>.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setFormat(FORMATS[2].id);
                setInvestment("₹1 Crore onwards (State / Master)");
                document
                  .getElementById("franchise-form")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="shrink-0 rounded-full border border-black bg-black px-7 py-3.5 text-xs font-semibold tracking-[0.2em] uppercase text-white transition hover:bg-[#9a6b16] hover:border-[#9a6b16]"
            >
              [ Apply for State / Master ]
            </button>
          </div>
        </div>
      </section>

      {/* Application Section */}
      <section
        id="franchise-form"
        className="mx-auto mt-14 max-w-5xl px-6 sm:px-10"
      >
        {dossierId ? (
          <div className="rounded-3xl border border-black/15 bg-[#f7f5f1] p-8 text-center shadow-[0_24px_70px_rgba(0,0,0,0.06)] sm:p-12">
            <CheckCircle2 className="mx-auto h-14 w-14 text-[#9a6b16]" />
            <p className="mt-4 text-xs font-semibold tracking-[0.26em] uppercase text-[#9a6b16]">
              Partner Dossier • {dossierId}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-black">
              Thank You, {name}
            </h2>
            <p className="mx-auto mt-3 max-w-lg break-words font-serif text-base text-black sm:text-lg">
              The Vedachal &amp; SUFO Expansion Advisory desk has logged your
              interest for{" "}
              <span className="font-semibold text-[#9a6b16]">{city}</span> (
              {format}). Expect our confidential Franchise Pitch Deck &amp;
              unit-economics call within 48 hours at{" "}
              <span className="break-all font-semibold text-[#9a6b16]">
                {contact}
              </span>
              .
            </p>
            <button
              type="button"
              onClick={() => setDossierId(null)}
              className="mt-7 rounded-full bg-black px-7 py-2.5 text-xs tracking-[0.2em] uppercase text-white transition hover:bg-[#9a6b16]"
            >
              Submit Another City Enquiry
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-black/12 bg-[#f7f5f1]/95 p-6 shadow-sm backdrop-blur-sm sm:p-10"
          >
            <div className="border-b border-black/10 pb-5">
              <p className="text-[10px] font-semibold tracking-[0.26em] uppercase text-[#9a6b16]">
                Confidential Partner Dossier • Vedachal &amp; SUFO
              </p>
              <h2 className="mt-1 font-serif text-3xl font-medium text-black">
                Franchisee Partnership Application
              </h2>
            </div>

            <div className="mt-6">
              <label className="mb-2 block text-[11px] font-semibold tracking-[0.2em] uppercase text-[#9a6b16]">
                1. Preferred Partnership Model
              </label>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                {FORMATS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFormat(f.id)}
                    className={`rounded-2xl border p-4 text-left transition ${
                      format === f.id
                        ? "border-[#9a6b16] bg-[#f3e5d8] text-black"
                        : "border-black/12 bg-white text-black hover:border-black/35"
                    }`}
                  >
                    <div className="text-sm font-semibold">{f.title}</div>
                    <div className="mt-1 text-[11px] font-semibold tracking-wider uppercase text-[#9a6b16]">
                      {f.area}
                    </div>
                    <div className="mt-0.5 text-xs font-medium text-black">
                      {f.investment}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-black/80">
                      {f.desc}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#9a6b16]">
                  Applicant Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="w-full rounded-xl border border-black/15 bg-white px-4 py-2.5 text-sm text-black focus:border-[#9a6b16] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#9a6b16]">
                  Company / Hospitality Group
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Optional"
                  className="w-full rounded-xl border border-black/15 bg-white px-4 py-2.5 text-sm text-black focus:border-[#9a6b16] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#9a6b16]">
                  Target City / State *
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Indore, Jaipur, Bhopal, Madhya Pradesh"
                  className="w-full rounded-xl border border-black/15 bg-white px-4 py-2.5 text-sm text-black focus:border-[#9a6b16] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#9a6b16]">
                  Direct Phone / Email *
                </label>
                <input
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="+91 98XXX XXXXX or email"
                  className="w-full rounded-xl border border-black/15 bg-white px-4 py-2.5 text-sm text-black focus:border-[#9a6b16] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#9a6b16]">
                  Property Status
                </label>
                <select
                  value={propertyStatus}
                  onChange={(e) => setPropertyStatus(e.target.value)}
                  className="w-full rounded-xl border border-black/15 bg-white px-4 py-2.5 text-sm text-black focus:border-[#9a6b16] focus:outline-none"
                >
                  <option value="Owned Commercial Space">
                    Owned Commercial Space (1,600–2,600+ sq.ft)
                  </option>
                  <option value="Leased / Identified Site">
                    Leased / Identified Site
                  </option>
                  <option value="Currently Scouting Location">
                    Currently Scouting Location
                  </option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#9a6b16]">
                  Investment Readiness
                </label>
                <select
                  value={investment}
                  onChange={(e) => setInvestment(e.target.value)}
                  className="w-full rounded-xl border border-black/15 bg-white px-4 py-2.5 text-sm text-black focus:border-[#9a6b16] focus:outline-none"
                >
                  <option value="₹1 Crore onwards (State / Master)">
                    ₹1 Crore onwards (State / Master Franchise)
                  </option>
                  <option value="₹1.5 Crore onwards (Premium Café)">
                    ₹1.5 Crore onwards (Premium Café — 1,600+ sq.ft)
                  </option>
                  <option value="₹2.5 Crore onwards (Premium Fine Dine)">
                    ₹2.5 Crore onwards (Premium Fine Dine — 2,600+ sq.ft)
                  </option>
                </select>
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#9a6b16]">
                Prior Hospitality / Business Background (Optional)
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share brief background or site dimensions..."
                className="w-full rounded-xl border border-black/15 bg-white px-4 py-2.5 text-sm text-black focus:border-[#9a6b16] focus:outline-none"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-black/75">
                All enquiries are handled under strict NDA confidentiality.
              </span>
              <button
                type="submit"
                className="rounded-full bg-black px-8 py-3.5 text-xs font-semibold tracking-[0.22em] uppercase text-white transition hover:bg-[#9a6b16]"
              >
                [ Request Franchise Dossier ]
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
