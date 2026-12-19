"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

interface VedachalContextValue {
  hasEntered: boolean;
  enterSite: (withAudio?: boolean) => void;
  isAudioPlaying: boolean;
  toggleAudio: () => void;
  reservationOpen: boolean;
  openReservation: (presetExperience?: string) => void;
  closeReservation: () => void;
  presetExperience: string;
  waitlistOpen: boolean;
  openWaitlist: () => void;
  closeWaitlist: () => void;
  shortlistIds: string[];
  toggleShortlist: (id: string) => void;
  clearShortlist: () => void;
}

const VedachalContext = createContext<VedachalContextValue | null>(null);

const SHORTLIST_STORAGE_KEY = "vedachal_shortlist_v1";

export function VedachalProvider({ children }: { children: React.ReactNode }) {
  const [hasEntered, setHasEntered] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [reservationOpen, setReservationOpen] = useState(false);
  const [presetExperience, setPresetExperience] = useState("Main Dining Hall");
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const [shortlistIds, setShortlistIds] = useState<string[]>([]);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(SHORTLIST_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setShortlistIds(parsed);
        }
      }
      const entered = window.sessionStorage.getItem("vedachal_entered");
      if (entered === "1") {
        setHasEntered(true);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  // Gentle serene ambient drone synthesized cleanly via Web Audio API (no external mp3 dependency)
  const startAmbientSound = useCallback(() => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      if (!audioCtxRef.current) {
        const ctx = new AudioCtx();
        const master = ctx.createGain();
        master.gain.setValueAtTime(0.0001, ctx.currentTime);

        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(420, ctx.currentTime);

        // Warm tanpura-inspired fifth & octave harmonic chord (D3, A3, D4)
        const freqs = [146.83, 220.0, 293.66];
        freqs.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const oscGain = ctx.createGain();
          osc.type = idx === 1 ? "triangle" : "sine";
          osc.frequency.setValueAtTime(freq, ctx.currentTime);
          oscGain.gain.setValueAtTime(idx === 0 ? 0.12 : 0.06, ctx.currentTime);
          osc.connect(oscGain);
          oscGain.connect(filter);
          osc.start();
        });

        filter.connect(master);
        master.connect(ctx.destination);
        audioCtxRef.current = ctx;
        masterGainRef.current = master;
      }

      const ctx = audioCtxRef.current;
      const master = masterGainRef.current;
      if (ctx.state === "suspended") {
        void ctx.resume();
      }
      if (master) {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 1.2);
      }
      setIsAudioPlaying(true);
    } catch {
      setIsAudioPlaying(false);
    }
  }, []);

  const stopAmbientSound = useCallback(() => {
    const ctx = audioCtxRef.current;
    const master = masterGainRef.current;
    if (ctx && master) {
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.6);
    }
    setIsAudioPlaying(false);
  }, []);

  const toggleAudio = useCallback(() => {
    if (isAudioPlaying) {
      stopAmbientSound();
    } else {
      startAmbientSound();
    }
  }, [isAudioPlaying, startAmbientSound, stopAmbientSound]);

  const enterSite = useCallback(
    (withAudio = true) => {
      setHasEntered(true);
      try {
        window.sessionStorage.setItem("vedachal_entered", "1");
      } catch {
        // ignore
      }
      if (withAudio) {
        startAmbientSound();
      }
    },
    [startAmbientSound]
  );

  const openReservation = useCallback((preset?: string) => {
    if (preset) setPresetExperience(preset);
    setReservationOpen(true);
  }, []);

  const closeReservation = useCallback(() => setReservationOpen(false), []);
  const openWaitlist = useCallback(() => setWaitlistOpen(true), []);
  const closeWaitlist = useCallback(() => setWaitlistOpen(false), []);

  const toggleShortlist = useCallback((id: string) => {
    setShortlistIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        window.localStorage.setItem(SHORTLIST_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const clearShortlist = useCallback(() => {
    setShortlistIds([]);
    try {
      window.localStorage.removeItem(SHORTLIST_STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  return (
    <VedachalContext.Provider
      value={{
        hasEntered,
        enterSite,
        isAudioPlaying,
        toggleAudio,
        reservationOpen,
        openReservation,
        closeReservation,
        presetExperience,
        waitlistOpen,
        openWaitlist,
        closeWaitlist,
        shortlistIds,
        toggleShortlist,
        clearShortlist,
      }}
    >
      {children}
    </VedachalContext.Provider>
  );
}

export function useVedachal() {
  const ctx = useContext(VedachalContext);
  if (!ctx) {
    throw new Error("useVedachal must be used inside VedachalProvider");
  }
  return ctx;
}
