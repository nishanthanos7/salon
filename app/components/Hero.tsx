"use client";

import { useEffect, useRef, useState } from "react";

const heroClips = [
  "/assets/bridal.mp4",
  "/assets/good_video_hair.mp4",
  "/assets/hair_blonde.mp4",
  "/assets/highlight.mp4",
];

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(true);
  const [clipIndex, setClipIndex] = useState(0);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = muted;
    const tryPlay = () => v.play().catch(() => {});
    tryPlay();
  }, [muted, clipIndex]);

  const handleEnded = () => setClipIndex((i) => (i + 1) % heroClips.length);

  return (
    <section
      id="top"
      className="relative h-[100svh] min-h-[720px] w-full overflow-hidden bg-ink"
    >
      <video
        key={heroClips[clipIndex]}
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src={heroClips[clipIndex]}
        autoPlay
        muted={muted}
        playsInline
        onEnded={handleEnded}
        preload="auto"
      />

      {/* Overlays */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/30 to-ink" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(11,11,11,0.85)_100%)]" />

      {/* Floating sound toggle */}
      <button
        onClick={() => setMuted((m) => !m)}
        aria-label={muted ? "Unmute video" : "Mute video"}
        className="group absolute right-5 top-20 md:top-24 z-20 inline-flex h-12 w-12 items-center justify-center rounded-full glass text-champagne transition hover:scale-105 md:right-10"
      >
        {muted ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M11 5 6 9H3v6h3l5 4V5z" />
            <path d="m22 9-6 6M16 9l6 6" />
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M11 5 6 9H3v6h3l5 4V5z" />
            <path d="M16 8c1.5 1.5 1.5 6.5 0 8M19.5 5c3 3 3 11 0 14" />
          </svg>
        )}
      </button>

      {/* Centered content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <span
          className="mb-6 inline-flex items-center gap-3 rounded-full border border-champagne/30 bg-ink/40 px-4 py-1.5 text-[10px] uppercase tracking-[0.5em] text-champagne backdrop-blur-md"
          style={{ animation: "fadeIn 1.2s ease forwards" }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-champagne animate-[pulseGlow_2.4s_ease-in-out_infinite]" />
          New Baneshwor · Kathmandu
        </span>

        <h1
          className="font-display text-[clamp(2.6rem,8vw,7rem)] font-medium leading-[1.02] tracking-tight"
          style={{ animation: "fadeUp 1.1s cubic-bezier(0.16,1,0.3,1) 0.1s both" }}
        >
          <span className="block text-ivory">Where Beauty</span>
          <span className="block text-gold-gradient italic">Meets Royalty</span>
        </h1>

        <p
          className="mt-7 max-w-xl text-[13px] uppercase tracking-[0.42em] text-ivory/70"
          style={{ animation: "fadeUp 1.2s cubic-bezier(0.16,1,0.3,1) 0.35s both" }}
        >
          Hair · Bridal · Nails · Makeover
        </p>

        <p
          className="mt-5 max-w-md text-sm leading-relaxed text-ivory/60 sm:text-base"
          style={{ animation: "fadeUp 1.2s cubic-bezier(0.16,1,0.3,1) 0.5s both" }}
        >
          A luxury beauty experience crafted for the modern muse — bridal artistry,
          editorial hair, and signature nail art under one cinematic roof.
        </p>

        <div
          className="mt-12 flex w-full flex-col items-center gap-4 px-4 sm:flex-row sm:justify-center sm:px-0"
          style={{ animation: "fadeUp 1.2s cubic-bezier(0.16,1,0.3,1) 0.7s both" }}
        >
          <a
            href="#booking"
            className="btn-magnetic w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-champagne via-[#e6c98a] to-bronze px-8 py-4 text-[12px] font-semibold uppercase tracking-[0.34em] text-ink shadow-[0_20px_60px_-18px_rgba(214,179,106,0.7)] hover:shadow-[0_30px_80px_-15px_rgba(214,179,106,0.5)]"
          >
            Book Appointment
            <span aria-hidden>→</span>
          </a>
          <a
            href="#services"
            className="btn-magnetic w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-full border border-ivory/25 px-8 py-4 text-[12px] font-semibold uppercase tracking-[0.34em] text-ivory backdrop-blur-md hover:border-champagne/60"
          >
            View Services
          </a>
        </div>

        {/* Social row */}
        <div
          className="mt-10 flex items-center gap-5 text-ivory/60"
          style={{ animation: "fadeIn 1.4s ease 0.9s both" }}
        >
          <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="transition hover:text-champagne" aria-label="Instagram">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>
          </a>
          <span className="h-3 w-px bg-ivory/20" />
          <a href="https://wa.me/9779800000000" target="_blank" rel="noreferrer" className="transition hover:text-champagne" aria-label="WhatsApp">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 12a9 9 0 1 1-3.6-7.2L21 3l-1.3 4.2A9 9 0 0 1 21 12z"/><path d="M8 11c.5 2 2 3.5 4 4l1.5-1.5 2.5 1L15 17a7 7 0 0 1-6-6l1.5-1 1 2.5L11 14"/></svg>
          </a>
          <span className="h-3 w-px bg-ivory/20" />
          <a href="tel:+97714000000" className="transition hover:text-champagne" aria-label="Call">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>
          </a>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-[10px] uppercase tracking-[0.5em] text-ivory/50">
        <span className="block animate-[float_3s_ease-in-out_infinite]">scroll</span>
      </div>
    </section>
  );
}
