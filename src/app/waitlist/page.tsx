"use client";

import Image from "next/image";
import { Check, Crown } from "lucide-react";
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
    <div className="relative min-h-screen overflow-hidden bg-transparent pt-28 pb-24 text-black">
      {/* Subtle Gwalior Fort Twilight Watermark Backdrop */}
      <div className="pointer-events-none absolute inset-0 opacity-12">
        <Image
          src="/images/gwalior-fort.jpg"
          alt="Gwalior Fort twilight"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-white/20 to-white/60" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 sm:px-10 lg:grid-cols-12">
        {/* Left Story + The Vedachal Times Press Card */}
        <div className="flex flex-col justify-center lg:col-span-5">
          {/* Vintage Press Edition Block from Script 3 */}
          <div className="mb-6 rounded-2xl border-2 border-black bg-[#f7f5f1] p-5 shadow-sm">
            <div className="flex items-center justify-between border-b border-black/20 pb-2 text-[10px] font-bold tracking-[0.26em] uppercase text-black">
              <span>The Vedachal Times</span>
              <span className="text-[#9a6b16]">Special Gwalior Edition</span>
            </div>
            <p className="mt-3 font-display text-xs font-black tracking-[0.18em] uppercase text-[#9a6b16]">
              Breaking News • Gwalior, Be Ready!
            </p>
            <p className="mt-1 font-serif text-lg font-medium text-black">
              Something extraordinary is coming. Vedachal — Premium Vegetarian
              Cuisine.
            </p>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-black/15 bg-[#f3e5d8] px-4 py-1.5 text-[10px] tracking-[0.26em] uppercase text-[#6e4a29]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#6e4a29]" />
            Gwalior Inaugural Registry
          </span>
          <h1 className="mt-5 font-serif text-5xl font-normal leading-[0.98] tracking-[-0.025em] text-black sm:text-6xl">
            Gwalior, get ready.{" "}
            <span className="font-display font-black tracking-[-0.03em] text-gold-gradient">
              VIP ACCESS.
            </span>
          </h1>
          <p className="mt-5 font-serif text-lg leading-[1.45] text-black sm:text-[21px]">
            Our inaugural sanctuary in Gwalior opens shortly. Join the VIP
            Waitlist to unlock private pre-launch tastings, priority table
            allocations, and founding patron privileges.
          </p>

          <ul className="mt-7 space-y-3 text-sm text-black">
            {[
              "48-hour early access before public table reservations open",
              "Complimentary Rose & Saffron molecular welcome elixir",
              "Dedicated Jain & Sattvic chef consultation for family tables",
            ].map((perk) => (
              <li key={perk} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#6e4a29]" />
                <span>{perk}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Form / Digital Pass */}
        <div className="lg:col-span-7">
          {passId ? (
            <div className="overflow-hidden rounded-3xl border border-black/15 bg-[#f7f5f1] p-8 text-center shadow-[0_30px_90px_rgba(0,0,0,0.08)] sm:p-10">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#6e4a29] bg-[#f3e5d8] text-[#6e4a29]">
                <Crown className="h-7 w-7" />
              </div>
              <p className="mt-5 text-[11px] tracking-[0.28em] uppercase text-[#6e4a29]">
                Official Digital Priority Pass
              </p>
              <h2 className="mt-2 font-display text-2xl tracking-[0.18em] text-black sm:text-3xl">
                {passId}
              </h2>
              <p className="mt-3 font-serif text-xl text-black">
                Honored Guest: {name}
              </p>
              <div className="mx-auto mt-6 max-w-md space-y-2.5 rounded-2xl border border-black/10 bg-white p-4 text-left text-xs text-black">
                <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                  <span className="shrink-0 text-[#766e64]">Invitation Tier</span>
                  <span className="break-words font-medium text-[#6e4a29] sm:text-right">
                    {tier}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                  <span className="shrink-0 text-[#766e64]">Locality</span>
                  <span className="break-words sm:text-right">{cityArea}</span>
                </div>
                <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                  <span className="shrink-0 text-[#766e64]">Dietary Preference</span>
                  <span className="break-words sm:text-right">{dietary}</span>
                </div>
                <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                  <span className="shrink-0 text-[#766e64]">Registered Contact</span>
                  <span className="break-all sm:text-right">{contact}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPassId(null)}
                className="mt-6 rounded-full bg-black px-6 py-2.5 text-xs tracking-[0.2em] uppercase text-white transition hover:bg-[#6e4a29]"
              >
                Register Another Guest
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-black/12 bg-white/95 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.08)] backdrop-blur-xl sm:p-8"
            >
              <h2 className="font-serif text-2xl font-light text-black">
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
                        ? "border-[#6e4a29] bg-[#f3e5d8] text-black"
                        : "border-black/12 bg-[#f7f5f1] text-black hover:border-black/35"
                    }`}
                  >
                    <div className="text-xs font-medium tracking-wider uppercase">
                      {t.title}
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-[#5c554c]">
                      {t.desc}
                    </p>
                  </button>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[11px] tracking-[0.18em] uppercase text-[#6e4a29]">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-black/15 bg-[#f7f5f1] px-4 py-2.5 text-sm text-black focus:border-[#6e4a29] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] tracking-[0.18em] uppercase text-[#6e4a29]">
                    WhatsApp Number or Email
                  </label>
                  <input
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full rounded-xl border border-black/15 bg-[#f7f5f1] px-4 py-2.5 text-sm text-black focus:border-[#6e4a29] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[11px] tracking-[0.18em] uppercase text-[#6e4a29]">
                    Gwalior Locality / City
                  </label>
                  <input
                    type="text"
                    value={cityArea}
                    onChange={(e) => setCityArea(e.target.value)}
                    className="w-full rounded-xl border border-black/15 bg-[#f7f5f1] px-4 py-2.5 text-sm text-black focus:border-[#6e4a29] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] tracking-[0.18em] uppercase text-[#6e4a29]">
                    Dietary Preference
                  </label>
                  <select
                    value={dietary}
                    onChange={(e) => setDietary(e.target.value)}
                    className="w-full rounded-xl border border-black/15 bg-[#f7f5f1] px-4 py-2.5 text-sm text-black focus:border-[#6e4a29] focus:outline-none"
                  >
                    <option value="Pure Vegetarian">Pure Vegetarian</option>
                    <option value="Jain Friendly">Jain Friendly</option>
                    <option value="Sattvic Ayurvedic">Sattvic Ayurvedic</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 w-full rounded-full bg-black py-3.5 text-xs font-medium tracking-[0.22em] uppercase text-white transition hover:bg-[#6e4a29]"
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
