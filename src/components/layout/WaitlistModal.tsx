"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Crown, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useVedachal } from "@/context/VedachalContext";

export function WaitlistModal() {
  const { waitlistOpen, closeWaitlist } = useVedachal();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [tier, setTier] = useState("Inaugural Tasting Preview");
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  useEffect(() => {
    if (!waitlistOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSubmittedCode(null);
        closeWaitlist();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [waitlistOpen, closeWaitlist]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Math.floor(100 + Math.random() * 899);
    setSubmittedCode(`GWL-VIP-${num}`);
  };

  const resetAndClose = () => {
    setSubmittedCode(null);
    closeWaitlist();
  };

  return (
    <AnimatePresence>
      {waitlistOpen && (
        <motion.div
          key="waitlist-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 p-4 backdrop-blur-lg"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="VIP Inaugural Waitlist"
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl border border-[#d4af37]/40 bg-[#0b0607] p-6 text-[#f4ece1] shadow-[0_30px_90px_rgba(0,0,0,0.9)] sm:p-8"
          >
            <div className="pointer-events-none absolute -top-20 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-[#4a1019]/45 blur-3xl" />

            <div className="relative flex items-start justify-between border-b border-[#d4af37]/15 pb-4">
              <div>
                <p className="text-[10px] tracking-[0.28em] uppercase text-[#d4af37]">
                  Gwalior, Get Ready
                </p>
                <h3 className="mt-1 font-serif text-2xl font-light">
                  VIP Inaugural Waitlist
                </h3>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close waitlist modal"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d4af37]/30 text-[#d8cbb8] hover:border-[#d4af37]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submittedCode ? (
              <div className="relative py-6 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#d4af37] bg-[#2b090f] text-[#f1d98a]">
                  <Crown className="h-6 w-6" />
                </div>
                <p className="mt-4 text-[11px] tracking-[0.25em] uppercase text-[#d4af37]">
                  Priority Pass • {submittedCode}
                </p>
                <h4 className="mt-2 font-serif text-2xl">
                  Welcome to Vedachal, {name}
                </h4>
                <p className="mt-2 text-sm text-[#b3a490]">
                  You are confirmed for <span className="text-[#f1d98a]">{tier}</span>{" "}
                  priority invitations ahead of our Gwalior grand opening.
                </p>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="mt-6 rounded-full border border-[#d4af37]/60 bg-[#2b090f] px-8 py-2.5 text-xs tracking-[0.2em] uppercase text-[#f1d98a]"
                >
                  Close Pass
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="relative mt-5 space-y-4">
                <p className="text-xs leading-relaxed text-[#b3a490]">
                  Receive private pre-launch tasting invitations, inaugural Kansa
                  Thali privileges, and priority weekend seating in Gwalior.
                </p>

                <div>
                  <label className="mb-1.5 block text-[11px] tracking-[0.18em] uppercase text-[#987a36]">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-[#d4af37]/25 bg-[#130c0e] px-4 py-2.5 text-sm text-[#f4ece1] placeholder:text-[#665a4e] focus:border-[#d4af37] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-[11px] tracking-[0.18em] uppercase text-[#987a36]">
                    WhatsApp / Email
                  </label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full rounded-xl border border-[#d4af37]/25 bg-[#130c0e] px-4 py-2.5 text-sm text-[#f4ece1] placeholder:text-[#665a4e] focus:border-[#d4af37] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-[11px] tracking-[0.18em] uppercase text-[#987a36]">
                    Preferred Access
                  </label>
                  <select
                    value={tier}
                    onChange={(e) => setTier(e.target.value)}
                    className="w-full rounded-xl border border-[#d4af37]/25 bg-[#130c0e] px-4 py-2.5 text-sm text-[#f4ece1] focus:border-[#d4af37] focus:outline-none"
                  >
                    <option value="Inaugural Tasting Preview">
                      Inaugural Tasting Preview
                    </option>
                    <option value="Founding Patron Table">
                      Founding Patron Table
                    </option>
                    <option value="Coffee & Baklava Launch Invite">
                      Coffee &amp; Baklava Launch Invite
                    </option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full border border-[#d4af37] bg-gradient-to-r from-[#3b0d14] to-[#24080d] py-3 text-xs font-medium tracking-[0.22em] uppercase text-[#f1d98a] shadow-[0_0_24px_rgba(212,175,55,0.2)] transition hover:brightness-110"
                >
                  [ Claim VIP Priority Access ]
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
