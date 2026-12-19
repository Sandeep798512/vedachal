"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Sparkles, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useVedachal } from "@/context/VedachalContext";

const EXPERIENCES = [
  {
    name: "Main Dining Hall",
    desc: "Carved sandstone colonnade & kansa thali service",
  },
  {
    name: "Artisan Coffee Pavilion",
    desc: "Copper espresso bar, hammered brass cups & baklava",
  },
  {
    name: "Onyx Molecular Bar",
    desc: "Theatrical botanical mocktails & smoke infusions",
  },
  {
    name: "Private Vedic Alcove",
    desc: "Curated multi-course tasting for 6–14 guests",
  },
];

const TIME_SLOTS = [
  "12:30 PM • Lunch",
  "4:30 PM • Coffee & Baklava",
  "7:30 PM • First Dinner",
  "9:30 PM • Candlelight",
];

const DIETARY_PREFS = [
  "Pure Vegetarian",
  "Jain Friendly (No Onion/Garlic)",
  "Sattvic Ayurvedic",
];

export function ReservationModal() {
  const { reservationOpen, closeReservation, presetExperience } = useVedachal();
  const [step, setStep] = useState(1);
  const [experience, setExperience] = useState(presetExperience);
  const [guests, setGuests] = useState("2 Guests");
  const [date, setDate] = useState("2026-12-26");
  const [slot, setSlot] = useState(TIME_SLOTS[2]);
  const [dietary, setDietary] = useState(DIETARY_PREFS[0]);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [notes, setNotes] = useState("");
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  useEffect(() => {
    if (reservationOpen) {
      setExperience(presetExperience);
      setStep(1);
      setBookingRef(null);
    }
  }, [reservationOpen, presetExperience]);

  useEffect(() => {
    if (!reservationOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeReservation();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [reservationOpen, closeReservation]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setBookingRef(`VED-GWL-${randomCode}`);
  };

  return (
    <AnimatePresence>
      {reservationOpen && (
        <motion.div
          key="reservation-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 p-4 backdrop-blur-lg"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Reserve Your Sanctuary"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[#d4af37]/35 bg-[#0c0708] p-5 text-[#f4ece1] shadow-[0_30px_90px_rgba(0,0,0,0.9)] sm:p-7"
          >
            <div className="pointer-events-none absolute -top-24 right-0 h-56 w-56 rounded-full bg-[#4a1019]/40 blur-3xl" />

            {/* Header */}
            <div className="relative flex items-start justify-between border-b border-[#d4af37]/15 pb-4">
              <div>
                <p className="text-[10px] tracking-[0.28em] uppercase text-[#d4af37]">
                  Vedachal Table Concierge • Gwalior
                </p>
                <h3 className="mt-1 font-serif text-2xl font-light sm:text-3xl">
                  {bookingRef ? "Table Request Recorded" : "Reserve Your Sanctuary"}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeReservation}
                aria-label="Close reservation modal"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d4af37]/30 text-[#d8cbb8] transition hover:border-[#d4af37] hover:text-[#f1d98a]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {bookingRef ? (
              <div className="relative py-6 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#d4af37]/60 bg-[#2b090f] text-[#f1d98a]">
                  <Check className="h-6 w-6" />
                </div>
                <p className="mt-4 text-xs tracking-[0.25em] uppercase text-[#d4af37]">
                  Reference ID: {bookingRef}
                </p>
                <h4 className="mt-2 font-serif text-2xl text-[#f4ece1]">
                  Namaste, {name || "Honored Guest"}
                </h4>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#b3a490]">
                  Our Gwalior Maitre D&apos; has received your request for{" "}
                  <span className="text-[#f1d98a]">{guests}</span> at{" "}
                  <span className="text-[#f1d98a]">{experience}</span> on{" "}
                  <span className="text-[#f1d98a]">{date}</span> ({slot}).
                </p>
                <div className="mt-6 space-y-2 rounded-2xl border border-[#d4af37]/20 bg-[#140a0c] p-4 text-left text-xs text-[#cbbba6]">
                  <div className="flex flex-col gap-0.5 py-1 sm:flex-row sm:justify-between sm:gap-4">
                    <span className="shrink-0 text-[#8d7d6a]">Dietary Protocol</span>
                    <span className="break-words sm:text-right">{dietary}</span>
                  </div>
                  <div className="flex flex-col gap-0.5 py-1 sm:flex-row sm:justify-between sm:gap-4">
                    <span className="shrink-0 text-[#8d7d6a]">Confirmation Channel</span>
                    <span className="break-all sm:text-right">{contact}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closeReservation}
                  className="mt-6 rounded-full border border-[#d4af37]/60 bg-[#2b090f] px-8 py-2.5 text-xs tracking-[0.22em] uppercase text-[#f1d98a] transition hover:border-[#f1d98a]"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="relative mt-5">
                {/* Step indicator */}
                <div className="mb-6 flex items-center justify-between text-[11px] tracking-[0.2em] uppercase text-[#987a36]">
                  <span>Step {step} of 3</span>
                  <div className="flex gap-1.5">
                    {[1, 2, 3].map((s) => (
                      <span
                        key={s}
                        className={`h-1.5 w-8 rounded-full transition ${
                          s <= step ? "bg-[#d4af37]" : "bg-[#d4af37]/20"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {step === 1 && (
                  <div className="space-y-3">
                    <p className="font-serif text-lg text-[#e8dccb]">
                      Choose your dining atmosphere:
                    </p>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {EXPERIENCES.map((item) => {
                        const selected = experience === item.name;
                        return (
                          <button
                            key={item.name}
                            type="button"
                            onClick={() => setExperience(item.name)}
                            className={`rounded-2xl border p-4 text-left transition ${
                              selected
                                ? "border-[#d4af37] bg-[#2b090f]/80 text-[#f1d98a]"
                                : "border-[#d4af37]/20 bg-[#130c0e] text-[#d8cbb8] hover:border-[#d4af37]/50"
                            }`}
                          >
                            <div className="text-sm font-medium">{item.name}</div>
                            <div className="mt-1 text-xs text-[#9e8e7a]">
                              {item.desc}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex justify-end pt-4">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="rounded-full border border-[#d4af37]/70 bg-[#2b090f] px-7 py-2.5 text-xs tracking-[0.2em] uppercase text-[#f1d98a] transition hover:border-[#f1d98a]"
                      >
                        Continue →
                      </button>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-[11px] tracking-[0.18em] uppercase text-[#987a36]">
                          Date
                        </label>
                        <input
                          type="date"
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full rounded-xl border border-[#d4af37]/25 bg-[#130c0e] px-3.5 py-2.5 text-sm text-[#f4ece1] focus:border-[#d4af37] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-[11px] tracking-[0.18em] uppercase text-[#987a36]">
                          Party Size
                        </label>
                        <select
                          value={guests}
                          onChange={(e) => setGuests(e.target.value)}
                          className="w-full rounded-xl border border-[#d4af37]/25 bg-[#130c0e] px-3.5 py-2.5 text-sm text-[#f4ece1] focus:border-[#d4af37] focus:outline-none"
                        >
                          {["2 Guests", "4 Guests", "6 Guests", "8+ Private Table"].map(
                            (g) => (
                              <option key={g} value={g}>
                                {g}
                              </option>
                            )
                          )}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-[11px] tracking-[0.18em] uppercase text-[#987a36]">
                        Preferred Seating
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {TIME_SLOTS.map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setSlot(s)}
                            className={`rounded-xl border px-3 py-2 text-xs transition ${
                              slot === s
                                ? "border-[#d4af37] bg-[#2b090f] text-[#f1d98a]"
                                : "border-[#d4af37]/20 bg-[#130c0e] text-[#cbbba6]"
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-[11px] tracking-[0.18em] uppercase text-[#987a36]">
                        Dietary Discipline
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {DIETARY_PREFS.map((d) => (
                          <button
                            key={d}
                            type="button"
                            onClick={() => setDietary(d)}
                            className={`rounded-full border px-3.5 py-1.5 text-xs transition ${
                              dietary === d
                                ? "border-[#d4af37] bg-[#2b090f] text-[#f1d98a]"
                                : "border-[#d4af37]/20 bg-[#130c0e] text-[#cbbba6]"
                            }`}
                          >
                            {d}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="text-xs tracking-[0.18em] uppercase text-[#9e8e7a] hover:text-[#f4ece1]"
                      >
                        ← Back
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="rounded-full border border-[#d4af37]/70 bg-[#2b090f] px-7 py-2.5 text-xs tracking-[0.2em] uppercase text-[#f1d98a] transition hover:border-[#f1d98a]"
                      >
                        Continue →
                      </button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-4">
                    <div>
                      <label className="mb-1.5 block text-[11px] tracking-[0.18em] uppercase text-[#987a36]">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Aarav Scindia"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-xl border border-[#d4af37]/25 bg-[#130c0e] px-4 py-2.5 text-sm text-[#f4ece1] placeholder:text-[#665a4e] focus:border-[#d4af37] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[11px] tracking-[0.18em] uppercase text-[#987a36]">
                        WhatsApp / Mobile or Email
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="+91 98XXX XXXXX or name@domain.com"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        className="w-full rounded-xl border border-[#d4af37]/25 bg-[#130c0e] px-4 py-2.5 text-sm text-[#f4ece1] placeholder:text-[#665a4e] focus:border-[#d4af37] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[11px] tracking-[0.18em] uppercase text-[#987a36]">
                        Special Occasion or Notes (Optional)
                      </label>
                      <textarea
                        rows={2}
                        placeholder="Anniversary candlelit table, live baklava request..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full rounded-xl border border-[#d4af37]/25 bg-[#130c0e] px-4 py-2 text-sm text-[#f4ece1] placeholder:text-[#665a4e] focus:border-[#d4af37] focus:outline-none"
                      />
                    </div>

                    <div className="flex items-center justify-between pt-3">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="text-xs tracking-[0.18em] uppercase text-[#9e8e7a] hover:text-[#f4ece1]"
                      >
                        ← Back
                      </button>
                      <button
                        type="submit"
                        className="flex items-center gap-2 rounded-full border border-[#d4af37] bg-gradient-to-r from-[#3b0d14] to-[#24080d] px-7 py-3 text-xs font-medium tracking-[0.2em] uppercase text-[#f1d98a] shadow-[0_0_24px_rgba(212,175,55,0.25)] transition hover:brightness-110"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        [ Request Table ]
                      </button>
                    </div>
                  </div>
                )}
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
