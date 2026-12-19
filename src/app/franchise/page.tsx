"use client";

import { Building2, CheckCircle2, Compass, ShieldCheck, Sparkles } from "lucide-react";
import { useState } from "react";

const FORMATS = [
  {
    id: "Flagship Sanctuary (5,500+ sq.ft)",
    title: "Flagship Sanctuary",
    area: "5,500 – 8,500 sq.ft",
    desc: "Full sandstone mural colonnade, copper espresso pavilion, grand dining hall & onyx molecular bar.",
  },
  {
    id: "Heritage Bistro & Coffee Pavilion (2,200+ sq.ft)",
    title: "Heritage Bistro & Coffee Bar",
    area: "2,200 – 3,500 sq.ft",
    desc: "High-street luxury café-bistro featuring brass espresso service, signature thalis, and live baklava counter.",
  },
];

const PILLARS = [
  {
    icon: Sparkles,
    title: "Proprietary Culinary & Molecular IP",
    desc: "Standardized Vedic spice blends, kansa thali service protocols, and zero-proof molecular mixology SOPs.",
  },
  {
    icon: Building2,
    title: "Architectural Design Bible",
    desc: "Turnkey artisan sourcing for carved sandstone wall reliefs, brassware, backlit onyx bars, and lighting.",
  },
  {
    icon: Compass,
    title: "Centralized Procurement Ledger",
    desc: "Single-origin coffee estates, Pampore saffron, and heirloom ingredients audited centrally for consistency.",
  },
  {
    icon: ShieldCheck,
    title: "Launch & Chef Training Team",
    desc: "End-to-end pre-opening kitchen training, hospitality rituals, and luxury brand marketing playbooks.",
  },
];

export default function FranchisePage() {
  const [format, setFormat] = useState(FORMATS[0].id);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [city, setCity] = useState("");
  const [propertyStatus, setPropertyStatus] = useState("Owned Commercial Space");
  const [investment, setInvestment] = useState("₹2.5 Cr – ₹4.5 Cr");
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
            Partnership &amp; Expansion • Franchisee Enquiry
          </p>
          <h1 className="mt-3 max-w-4xl font-serif text-5xl font-normal leading-[0.98] tracking-[-0.025em] text-black sm:text-7xl">
            Bring{" "}
            <span className="font-display font-black tracking-[-0.03em] text-gold-gradient">
              VEDACHAL™
            </span>{" "}
            to Your City.
          </h1>
          <p className="mt-5 max-w-2xl font-serif text-lg leading-[1.45] text-black sm:text-[21px]">
            We invite discerning hospitality groups, real-estate developers, and
            luxury F&amp;B entrepreneurs across Tier-1 and heritage Tier-2
            cities to establish Vedachal sanctuaries.
          </p>

          {/* 4 Pillars */}
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-3xl border border-black/12 bg-white p-6 shadow-sm"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-[#f3e5d8] text-[#6e4a29]">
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
        </div>
      </section>

      {/* Application Section */}
      <section className="mx-auto mt-14 max-w-5xl px-6 sm:px-10">
        {dossierId ? (
          <div className="rounded-3xl border border-black/15 bg-[#f7f5f1] p-8 text-center shadow-[0_24px_70px_rgba(0,0,0,0.06)] sm:p-12">
            <CheckCircle2 className="mx-auto h-14 w-14 text-[#6e4a29]" />
            <p className="mt-4 text-xs tracking-[0.26em] uppercase text-[#6e4a29]">
              Partner Dossier • {dossierId}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-light text-black">
              Thank You, {name}
            </h2>
            <p className="mx-auto mt-3 max-w-lg break-words text-sm text-[#4a453e]">
              Our Expansion &amp; Franchise Advisory desk has logged your
              interest for{" "}
              <span className="font-medium text-[#6e4a29]">{city}</span> ({format}
              ). Expect our confidential Franchise Pitch Deck &amp; unit-economics
              call within 48 hours at{" "}
              <span className="break-all font-medium text-[#6e4a29]">
                {contact}
              </span>
              .
            </p>
            <button
              type="button"
              onClick={() => setDossierId(null)}
              className="mt-7 rounded-full bg-black px-7 py-2.5 text-xs tracking-[0.2em] uppercase text-white transition hover:bg-[#6e4a29]"
            >
              Submit Another City Enquiry
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-black/12 bg-[#f7f5f1] p-6 shadow-sm sm:p-10"
          >
            <div className="border-b border-black/10 pb-5">
              <p className="text-[10px] tracking-[0.26em] uppercase text-[#6e4a29]">
                Confidential Partner Dossier
              </p>
              <h2 className="mt-1 font-serif text-3xl font-light text-black">
                Franchisee Partnership Application
              </h2>
            </div>

            <div className="mt-6">
              <label className="mb-2 block text-[11px] tracking-[0.2em] uppercase text-[#6e4a29]">
                1. Preferred Sanctuary Format
              </label>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {FORMATS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFormat(f.id)}
                    className={`rounded-2xl border p-4 text-left transition ${
                      format === f.id
                        ? "border-[#6e4a29] bg-[#f3e5d8] text-black"
                        : "border-black/12 bg-white text-black hover:border-black/35"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{f.title}</span>
                      <span className="text-[10px] tracking-wider uppercase text-[#6e4a29]">
                        {f.area}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-[#5c554c]">{f.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-[11px] tracking-[0.18em] uppercase text-[#6e4a29]">
                  Applicant Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="w-full rounded-xl border border-black/15 bg-white px-4 py-2.5 text-sm text-black focus:border-[#6e4a29] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[11px] tracking-[0.18em] uppercase text-[#6e4a29]">
                  Company / Hospitality Group
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Optional"
                  className="w-full rounded-xl border border-black/15 bg-white px-4 py-2.5 text-sm text-black focus:border-[#6e4a29] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-[11px] tracking-[0.18em] uppercase text-[#6e4a29]">
                  Target City &amp; State *
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Indore, Jaipur, New Delhi, Bhopal"
                  className="w-full rounded-xl border border-black/15 bg-white px-4 py-2.5 text-sm text-black focus:border-[#6e4a29] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[11px] tracking-[0.18em] uppercase text-[#6e4a29]">
                  Direct Phone / Email *
                </label>
                <input
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="+91 98XXX XXXXX or email"
                  className="w-full rounded-xl border border-black/15 bg-white px-4 py-2.5 text-sm text-black focus:border-[#6e4a29] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-[11px] tracking-[0.18em] uppercase text-[#6e4a29]">
                  Property Status
                </label>
                <select
                  value={propertyStatus}
                  onChange={(e) => setPropertyStatus(e.target.value)}
                  className="w-full rounded-xl border border-black/15 bg-white px-4 py-2.5 text-sm text-black focus:border-[#6e4a29] focus:outline-none"
                >
                  <option value="Owned Commercial Space">
                    Owned Commercial Space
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
                <label className="mb-1.5 block text-[11px] tracking-[0.18em] uppercase text-[#6e4a29]">
                  Capital Commitment Range
                </label>
                <select
                  value={investment}
                  onChange={(e) => setInvestment(e.target.value)}
                  className="w-full rounded-xl border border-black/15 bg-white px-4 py-2.5 text-sm text-black focus:border-[#6e4a29] focus:outline-none"
                >
                  <option value="₹1.5 Cr – ₹2.5 Cr">₹1.5 Cr – ₹2.5 Cr</option>
                  <option value="₹2.5 Cr – ₹4.5 Cr">₹2.5 Cr – ₹4.5 Cr</option>
                  <option value="₹4.5 Cr+ (Multi-City)">
                    ₹4.5 Cr+ (Multi-City Rights)
                  </option>
                </select>
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block text-[11px] tracking-[0.18em] uppercase text-[#6e4a29]">
                Prior Hospitality / Business Background (Optional)
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share brief background or site dimensions..."
                className="w-full rounded-xl border border-black/15 bg-white px-4 py-2.5 text-sm text-black focus:border-[#6e4a29] focus:outline-none"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-[#766e64]">
                All enquiries are handled under strict NDA confidentiality.
              </span>
              <button
                type="submit"
                className="rounded-full bg-black px-8 py-3.5 text-xs font-medium tracking-[0.22em] uppercase text-white transition hover:bg-[#6e4a29]"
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
