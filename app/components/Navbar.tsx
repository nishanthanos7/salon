"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#services", label: "Services" },
  { href: "#gallery", label: "Gallery" },
  { href: "#reels", label: "Reels" },
  { href: "#reviews", label: "Reviews" },
  { href: "#booking", label: "Booking" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-xl bg-ink/60 border-b border-champagne/15"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="group flex items-center gap-2 md:gap-3">
          <span className="relative inline-flex h-12 w-12 md:h-10 md:w-10 items-center justify-center rounded-full border border-champagne/40 bg-ink/60">
            <span className="font-display text-xl md:text-lg text-gold-gradient">N</span>
            <span className="absolute -inset-px rounded-full opacity-0 transition group-hover:opacity-100 ring-1 ring-champagne/60" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-sm md:text-[15px] tracking-[0.18em] text-ivory">
              NEW&nbsp;ROYAL
            </span>
            <span className="text-[8px] md:text-[10px] tracking-[0.42em] text-champagne/80">
              BEAUTY · UNISEX
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group relative text-[12px] uppercase tracking-[0.28em] text-ivory/70 transition hover:text-ivory"
              >
                {l.label}
                <span className="pointer-events-none absolute -bottom-2 left-1/2 h-px w-0 -translate-x-1/2 bg-champagne transition-all duration-500 group-hover:w-6" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#booking"
          className="hidden md:inline-flex btn-magnetic items-center gap-2 rounded-full border border-champagne/40 bg-gradient-to-r from-champagne to-bronze px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.28em] text-ink shadow-[0_10px_40px_-12px_rgba(214,179,106,0.6)]"
        >
          Book Now
          <span aria-hidden>→</span>
        </a>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-champagne/30 text-ivory"
        >
          <span className="relative block h-3 w-5">
            <span
              className={`absolute left-0 top-0 h-px w-5 bg-ivory transition ${
                open ? "translate-y-1.5 rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-1.5 h-px w-5 bg-ivory transition ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-3 h-px w-5 bg-ivory transition ${
                open ? "-translate-y-1.5 -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-500 ${
          open ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-4 mb-6 mt-4 space-y-3">
          <ul className="rounded-2xl glass border border-champagne/20 backdrop-blur-xl divide-y divide-champagne/15">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between px-5 py-4 text-base font-medium uppercase tracking-[0.18em] text-ivory hover:text-champagne transition-colors"
                >
                  {l.label}
                  <span className="text-champagne text-lg">→</span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#booking"
            onClick={() => setOpen(false)}
            className="block w-full rounded-xl bg-gradient-to-r from-champagne to-bronze px-6 py-3.5 text-center text-sm font-semibold uppercase tracking-[0.24em] text-ink hover:shadow-[0_15px_50px_-12px_rgba(214,179,106,0.8)] transition"
          >
            Book Appointment
          </a>
        </div>
      </div>
    </header>
  );
}
