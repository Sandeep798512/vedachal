"use client";

import Image from "next/image";
import { Check, Crown, Sparkles } from "lucide-react";
import { useState } from "react";

const TIERS = [
  {
    id: "Founding Patron Circle",
    title: "Founding Patron",
    desc: "First-evening tasting table invitation + bespoke brass coffee experience.",
  },
  {
    id: "Inaugural Kansa Thali Preview",
    title: "Inaugural Tasting",
    desc: "Priority reservation window during Vedachal Gwalior opening fortnight.",
  },
  {
    id: "Private Family & Corporate Gala",
    title: "Private Preview",
    desc: "Curated preview dinner for families & corporate hosts (6–14 guests).",
  },
];

export default function WaitlistPage() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [cityArea, setCityArea] = useState("City Centre, Gwalior");
  const [tier, setTier] = useState(TIERS[0].id);
  const [dietary, setDietary] = useState("Pure Vegetarian");
  const [passId, setPassId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Math.floor(1000 + Math.random() * 8999);
    setPassId(`VED-VIP-${num}`);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070506] pt-28 pb-24 text-[#f4ece1]">
      {/* Background Gwalior Fort Twilight */}
      <div className="pointer-events-none absolute inset-0 opacity-25">
        <Image
          src="/images/gwalior-fort.jpg"
          alt="Gwalior Fort twilight"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070506] via-[#070506]/70 to-[#070506]" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 sm:px-10 lg:grid-cols-12">
        {/* Left Story */}
        <div className="flex flex-col justify-center lg:col-span-5">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#1c070b] px-4 py-1.5 text-[10px] tracking-[0.26em] uppercase text-[#f1d98a]">
            <Sparkles className="h-3 w-3" />
            Gwalior Inaugural Registry
          </span>
          <h1 className="mt-5 font-serif text-4xl font-light leading-tight sm:text-5xl">
            Gwalior, get ready.{" "}
            <span className="font-display text-gold-gradient">
              VIP ACCESS.
            </span>
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#c6b7a3] sm:text-base">
            Our inaugural sanctuary in Gwalior opens shortly. Join the VIP
            Waitlist to unlock private pre-launch tastings, priority table
            allocations, and founding patron privileges.
          </p>

          <ul className="mt-7 space-y-3 text-sm text-[#d8cbb8]">
            {[
              "48-hour early access before public table reservations open",
              "Complimentary Rose & Saffron molecular welcome elixir",
              "Dedicated Jain & Sattvic chef consultation for family tables",
            ].map((perk) => (
              <li key={perk} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                <span>{perk}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Form / Digital Gold Pass */}
        <div className="lg:col-span-7">
          {passId ? (
            <div className="overflow-hidden rounded-3xl border border-[#d4af37]/60 bg-gradient-to-br from-[#2b090f] via-[#12080a] to-[#080506] p-8 text-center shadow-[0_30px_90px_rgba(212,175,55,0.16)] sm:p-10">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#d4af37] bg-black/50 text-[#f1d98a]">
                <Crown className="h-7 w-7" />
              </div>
              <p className="mt-5 text-[11px] tracking-[0.28em] uppercase text-[#d4af37]">
                Official Digital Priority Pass
              </p>
              <h2 className="mt-2 font-display text-2xl tracking-[0.18em] text-[#f1d98a] sm:text-3xl">
                {passId}
              </h2>
              <p className="mt-3 font-serif text-xl text-[#f4ece1]">
                Honored Guest: {name}
              </p>
              <div className="mx-auto mt-6 max-w-md space-y-2.5 rounded-2xl border border-[#d4af37]/25 bg-black/45 p-4 text-left text-xs text-[#cbbba6]">
                <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                  <span className="shrink-0 text-[#8d7d6a]">Invitation Tier</span>
                  <span className="break-words text-[#f1d98a] sm:text-right">{tier}</span>
                </div>
                <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                  <span className="shrink-0 text-[#8d7d6a]">Locality</span>
                  <span className="break-words sm:text-right">{cityArea}</span>
                </div>
                <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                  <span className="shrink-0 text-[#8d7d6a]">Dietary Preference</span>
                  <span className="break-words sm:text-right">{dietary}</span>
                </div>
                <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                  <span className="shrink-0 text-[#8d7d6a]">Registered Contact</span>
                  <span className="break-all sm:text-right">{contact}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPassId(null)}
                className="mt-6 rounded-full border border-[#d4af37]/45 px-6 py-2 text-xs tracking-[0.2em] uppercase text-[#d8cbb8] hover:border-[#d4af37]"
              >
                Register Another Guest
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-[#d4af37]/35 bg-[#0e0809]/95 p-6 shadow-2xl backdrop-blur-xl sm:p-8"
            >
              <h2 className="font-serif text-2xl font-light text-[#f4ece1]">
                Request Your Inaugural Invitation
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {TIERS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTier(t.id)}
                    className={`rounded-2xl border p-3.5 text-left transition ${
                      tier === t.id
                        ? "border-[#d4af37] bg-[#2b090f]/80 text-[#f1d98a]"
                        : "border-[#d4af37]/20 bg-[#140b0d] text-[#d8cbb8] hover:border-[#d4af37]/50"
                    }`}
                  >
                    <div className="text-xs font-medium tracking-wider uppercase">
                      {t.title}
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-[#9e8e7a]">
                      {t.desc}
                    </p>
                  </button>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[11px] tracking-[0.18em] uppercase text-[#987a36]">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-[#d4af37]/25 bg-[#140c0e] px-4 py-2.5 text-sm text-[#f4ece1] focus:border-[#d4af37] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] tracking-[0.18em] uppercase text-[#987a36]">
                    WhatsApp Number or Email
                  </label>
                  <input
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full rounded-xl border border-[#d4af37]/25 bg-[#140c0e] px-4 py-2.5 text-sm text-[#f4ece1] focus:border-[#d4af37] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[11px] tracking-[0.18em] uppercase text-[#987a36]">
                    Gwalior Locality / City
                  </label>
                  <input
                    type="text"
                    value={cityArea}
                    onChange={(e) => setCityArea(e.target.value)}
                    className="w-full rounded-xl border border-[#d4af37]/25 bg-[#140c0e] px-4 py-2.5 text-sm text-[#f4ece1] focus:border-[#d4af37] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] tracking-[0.18em] uppercase text-[#987a36]">
                    Dietary Preference
                  </label>
                  <select
                    value={dietary}
                    onChange={(e) => setDietary(e.target.value)}
                    className="w-full rounded-xl border border-[#d4af37]/25 bg-[#140c0e] px-4 py-2.5 text-sm text-[#f4ece1] focus:border-[#d4af37] focus:outline-none"
                  >
                    <option value="Pure Vegetarian">Pure Vegetarian</option>
                    <option value="Jain Friendly">Jain Friendly</option>
                    <option value="Sattvic Ayurvedic">Sattvic Ayurvedic</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 w-full rounded-full border border-[#d4af37] bg-gradient-to-r from-[#3b0d14] to-[#24080d] py-3.5 text-xs font-medium tracking-[0.22em] uppercase text-[#f1d98a] shadow-[0_0_28px_rgba(212,175,55,0.25)] transition hover:brightness-110"
              >
                [ Generate VIP Priority Pass ]
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
