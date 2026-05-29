"use client";

import { useState } from "react";
import Reveal from "./Reveal";

type Transformation = {
  id: string;
  title: string;
  description: string;
  category: string;
  videoUrl: string;
};

const transformations: Transformation[] = [
  {
    id: "1",
    title: "Hair Color Transformation",
    description: "From dark to luminous blonde with global balayage technique",
    category: "Color",
    videoUrl: "/assets/highlight.mp4",
  },
  {
    id: "2",
    title: "Precision Haircut",
    description: "Creating dimensional layers and modern silhouette",
    category: "Haircut",
    videoUrl: "/assets/beautiful_girl_haircut.mp4",
  },
  {
    id: "3",
    title: "Bridal Glow-Up",
    description: "Complete makeover with editorial bridal makeup artistry",
    category: "Bridal",
    videoUrl: "/assets/bridal.mp4",
  },
];

export default function Transform() {
  const [activeId, setActiveId] = useState("1");

  const active = transformations.find((t) => t.id === activeId) || transformations[0];

  return (
    <section id="transform" className="relative bg-ink py-24 sm:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 md:px-10">
        <Reveal>
          <div className="mb-16 md:mb-20 text-center">
            <span className="text-[11px] uppercase tracking-[0.5em] text-champagne">
              — Client Transformations
            </span>
            <h2 className="mt-4 font-display text-3xl leading-[1.05] sm:text-5xl lg:text-6xl">
              The <span className="italic text-gold-gradient">glow-up</span> is real.
            </h2>
            <p className="mt-6 mx-auto max-w-2xl text-sm leading-relaxed text-ivory/60">
              Real clients, real transformations. Watch as our creative team brings
              beauty visions to life through precision artistry and luxury care.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-12">
          {/* Video showcase */}
          <Reveal className="lg:col-span-2">
            <div className="relative overflow-hidden rounded-3xl border border-champagne/15 bg-charcoal">
              <div className="relative aspect-video w-full overflow-hidden">
                <video
                  key={active.id}
                  src={active.videoUrl}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Title overlay */}
              <div className="absolute inset-0 flex flex-col items-start justify-end p-6 sm:p-8 lg:p-10">
                <h3 className="font-display text-xl sm:text-2xl lg:text-3xl text-ivory">
                  {active.title}
                </h3>
                <p className="mt-2 text-sm text-ivory/70">{active.description}</p>
              </div>
            </div>
          </Reveal>

          {/* Transformation list */}
          <Reveal className="flex flex-col gap-4">
            {transformations.map((transform) => (
              <button
                key={transform.id}
                onClick={() => setActiveId(transform.id)}
                className={`group rounded-2xl border px-6 py-5 text-left transition-all duration-500 ${
                  activeId === transform.id
                    ? "border-champagne/50 bg-champagne/10 backdrop-blur-sm"
                    : "border-champagne/15 bg-charcoal/30 hover:border-champagne/30 hover:bg-charcoal/50"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-semibold text-ivory">{transform.title}</h4>
                    <p className="mt-1 text-xs text-ivory/60">
                      {transform.description}
                    </p>
                  </div>
                  <span
                    className={`mt-1 inline-flex h-2 w-2 rounded-full transition ${
                      activeId === transform.id
                        ? "bg-champagne scale-150"
                        : "bg-champagne/30 group-hover:bg-champagne/60"
                    }`}
                  />
                </div>
                <span className="mt-3 inline-block rounded-full border border-champagne/30 bg-champagne/5 px-3 py-1 text-[9px] uppercase tracking-[0.28em] text-champagne">
                  {transform.category}
                </span>
              </button>
            ))}

            {/* CTA */}
            <div className="mt-6 rounded-2xl border border-champagne/20 bg-gradient-to-br from-champagne/5 to-bronze/5 p-6 backdrop-blur-sm">
              <p className="mb-4 text-sm text-ivory">
                Ready to see your transformation?
              </p>
              <a
                href="#booking"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-champagne to-bronze px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.3em] text-ink transition hover:shadow-lg"
              >
                Book Now
                <span>→</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
