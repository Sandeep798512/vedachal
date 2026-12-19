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
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/55 p-4 backdrop-blur-md"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Reserve Your Sanctuary"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-black/15 bg-white p-5 text-black shadow-[0_30px_90px_rgba(0,0,0,0.25)] sm:p-7"
          >
            <div className="pointer-events-none absolute -top-24 right-0 h-56 w-56 rounded-full bg-[#f3e5d8]/75 blur-3xl" />

            {/* Header */}
            <div className="relative flex items-start justify-between border-b border-black/10 pb-4">
              <div>
                <p className="text-[10px] tracking-[0.28em] uppercase text-[#6e4a29]">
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
                className="flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-white text-black transition hover:border-black"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {bookingRef ? (
              <div className="relative py-6 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#6e4a29] bg-[#f3e5d8] text-[#6e4a29]">
                  <Check className="h-6 w-6" />
                </div>
                <p className="mt-4 text-xs tracking-[0.25em] uppercase text-[#6e4a29]">
                  Reference ID: {bookingRef}
                </p>
                <h4 className="mt-2 font-serif text-2xl text-black">
                  Namaste, {name || "Honored Guest"}
                </h4>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#4a453e]">
                  Our Gwalior Maitre D&apos; has received your request for{" "}
                  <span className="font-medium text-[#6e4a29]">{guests}</span> at{" "}
                  <span className="font-medium text-[#6e4a29]">{experience}</span> on{" "}
                  <span className="font-medium text-[#6e4a29]">{date}</span> ({slot}).
                </p>
                <div className="mt-6 space-y-2 rounded-2xl border border-black/10 bg-[#f7f5f1] p-4 text-left text-xs text-black">
                  <div className="flex flex-col gap-0.5 py-1 sm:flex-row sm:justify-between sm:gap-4">
                    <span className="shrink-0 text-[#766e64]">Dietary Protocol</span>
                    <span className="break-words sm:text-right">{dietary}</span>
                  </div>
                  <div className="flex flex-col gap-0.5 py-1 sm:flex-row sm:justify-between sm:gap-4">
                    <span className="shrink-0 text-[#766e64]">Confirmation Channel</span>
                    <span className="break-all sm:text-right">{contact}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closeReservation}
                  className="mt-6 rounded-full bg-black px-8 py-2.5 text-xs tracking-[0.22em] uppercase text-white transition hover:bg-[#6e4a29]"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="relative mt-5">
                {/* Step indicator */}
                <div className="mb-6 flex items-center justify-between text-[11px] tracking-[0.2em] uppercase text-[#6e4a29]">
                  <span>Step {step} of 3</span>
                  <div className="flex gap-1.5">
                    {[1, 2, 3].map((s) => (
                      <span
                        key={s}
                        className={`h-1.5 w-8 rounded-full transition ${
                          s <= step ? "bg-[#6e4a29]" : "bg-black/10"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {step === 1 && (
                  <div className="space-y-3">
                    <p className="font-serif text-lg text-black">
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
                                ? "border-[#6e4a29] bg-[#f3e5d8] text-black"
                                : "border-black/12 bg-[#f7f5f1] text-black hover:border-black/35"
                            }`}
                          >
                            <div className="text-sm font-medium">{item.name}</div>
                            <div className="mt-1 text-xs text-[#665f56]">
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
                        className="rounded-full bg-black px-7 py-2.5 text-xs tracking-[0.2em] uppercase text-white transition hover:bg-[#6e4a29]"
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
                        <label className="mb-1.5 block text-[11px] tracking-[0.18em] uppercase text-[#6e4a29]">
                          Date
                        </label>
                        <input
                          type="date"
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full rounded-xl border border-black/15 bg-[#f7f5f1] px-3.5 py-2.5 text-sm text-black focus:border-[#6e4a29] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-[11px] tracking-[0.18em] uppercase text-[#6e4a29]">
                          Party Size
                        </label>
                        <select
                          value={guests}
                          onChange={(e) => setGuests(e.target.value)}
                          className="w-full rounded-xl border border-black/15 bg-[#f7f5f1] px-3.5 py-2.5 text-sm text-black focus:border-[#6e4a29] focus:outline-none"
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
                      <label className="mb-1.5 block text-[11px] tracking-[0.18em] uppercase text-[#6e4a29]">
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
                                ? "border-black bg-black text-white"
                                : "border-black/12 bg-[#f7f5f1] text-black"
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-[11px] tracking-[0.18em] uppercase text-[#6e4a29]">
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
                                ? "border-black bg-black text-white"
                                : "border-black/12 bg-[#f7f5f1] text-black"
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
                        className="text-xs tracking-[0.18em] uppercase text-[#766e64] hover:text-black"
                      >
                        ← Back
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="rounded-full bg-black px-7 py-2.5 text-xs tracking-[0.2em] uppercase text-white transition hover:bg-[#6e4a29]"
                      >
                        Continue →
                      </button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-4">
                    <div>
                      <label className="mb-1.5 block text-[11px] tracking-[0.18em] uppercase text-[#6e4a29]">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Aarav Scindia"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-xl border border-black/15 bg-[#f7f5f1] px-4 py-2.5 text-sm text-black placeholder:text-[#9c9388] focus:border-[#6e4a29] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[11px] tracking-[0.18em] uppercase text-[#6e4a29]">
                        WhatsApp / Mobile or Email
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="+91 98XXX XXXXX or name@domain.com"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        className="w-full rounded-xl border border-black/15 bg-[#f7f5f1] px-4 py-2.5 text-sm text-black placeholder:text-[#9c9388] focus:border-[#6e4a29] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[11px] tracking-[0.18em] uppercase text-[#6e4a29]">
                        Special Occasion or Notes (Optional)
                      </label>
                      <textarea
                        rows={2}
                        placeholder="Anniversary candlelit table, live baklava request..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full rounded-xl border border-black/15 bg-[#f7f5f1] px-4 py-2 text-sm text-black placeholder:text-[#9c9388] focus:border-[#6e4a29] focus:outline-none"
                      />
                    </div>

                    <div className="flex items-center justify-between pt-3">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="text-xs tracking-[0.18em] uppercase text-[#766e64] hover:text-black"
                      >
                        ← Back
                      </button>
                      <button
                        type="submit"
                        className="flex items-center gap-2 rounded-full bg-black px-7 py-3 text-xs font-medium tracking-[0.2em] uppercase text-white transition hover:bg-[#6e4a29]"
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
