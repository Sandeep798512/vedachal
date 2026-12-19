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
  pauseAudio: () => void;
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

  const audioRef = useRef<HTMLAudioElement | null>(null);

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

    // Preload real HTML5 audio element for reliable mobile & desktop playback
    const audio = new Audio("/audio/vedachal-ambient.mp3");
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0.45;
    audioRef.current = audio;

    const handlePlay = () => setIsAudioPlaying(true);
    const handlePause = () => setIsAudioPlaying(false);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const startAmbientSound = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    // Call play() synchronously inside user gesture for Android & iOS Safari compatibility
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsAudioPlaying(true);
        })
        .catch(() => {
          setIsAudioPlaying(false);
        });
    } else {
      setIsAudioPlaying(true);
    }
  }, []);

  const pauseAudio = useCallback(() => {
    const audio = audioRef.current;
    if (audio && !audio.paused) {
      audio.pause();
    }
    setIsAudioPlaying(false);
  }, []);

  const toggleAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      pauseAudio();
    } else {
      startAmbientSound();
    }
  }, [pauseAudio, startAmbientSound]);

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
        pauseAudio,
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
