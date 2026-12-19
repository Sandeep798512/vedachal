"use client";

import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useVedachal } from "@/context/VedachalContext";

interface LazyAutoVideoProps {
  src: string;
  poster?: string;
  aspectClassName?: string;
  objectClassName?: string;
  overlayCaption?: React.ReactNode;
  unmuteLabel?: string;
  soundOnLabel?: string;
}

export function LazyAutoVideo({
  src,
  poster,
  aspectClassName = "aspect-video",
  objectClassName = "object-contain",
  overlayCaption,
  unmuteLabel = "Unmute",
  soundOnLabel = "Sound On",
}: LazyAutoVideoProps) {
  const { pauseAudio } = useVedachal();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const userPausedRef = useRef(false);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPausedRef.current) {
          void vid.play().catch(() => {});
          setPlaying(true);
        } else if (!entry.isIntersecting && !vid.paused) {
          vid.pause();
          setPlaying(false);
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(vid);
    return () => observer.disconnect();
  }, []);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      userPausedRef.current = false;
      void vid.play();
      setPlaying(true);
    } else {
      userPausedRef.current = true;
      vid.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setMuted(vid.muted);
    if (!vid.muted) {
      pauseAudio();
    }
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#d4af37]/25 bg-black">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        loop
        muted={muted}
        playsInline
        preload="metadata"
        className={`block w-full bg-black ${aspectClassName} ${objectClassName}`}
      />

      {overlayCaption ? (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#090506]/95 via-[#090506]/40 to-transparent p-4 pb-16">
          {overlayCaption}
        </div>
      ) : null}

      <div className="absolute right-3 bottom-3 z-10 flex items-center gap-2">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? "Pause video" : "Play video"}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d4af37]/50 bg-black/75 text-[#f1d98a] backdrop-blur-md transition hover:border-[#f1d98a]"
        >
          {playing ? (
            <Pause className="h-3.5 w-3.5" />
          ) : (
            <Play className="h-3.5 w-3.5" />
          )}
        </button>
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? "Unmute video" : "Mute video"}
          className="flex items-center gap-1.5 rounded-full border border-[#d4af37]/50 bg-black/75 px-3.5 py-2 text-[10px] tracking-[0.18em] uppercase text-[#f1d98a] backdrop-blur-md transition hover:border-[#f1d98a]"
        >
          {muted ? (
            <>
              <VolumeX className="h-3.5 w-3.5" />
              <span>{unmuteLabel}</span>
            </>
          ) : (
            <>
              <Volume2 className="h-3.5 w-3.5" />
              <span>{soundOnLabel}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
