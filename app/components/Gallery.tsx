"use client";

import { useState } from "react";
import Reveal from "./Reveal";

type GalleryItem = {
  id: string;
  title: string;
  category: string;
  media: string;
  type: "image" | "video";
};

const galleryItems: GalleryItem[] = [
  {
    id: "1",
    title: "Bridal Transformation",
    category: "Bridal",
    media: "/assets/bridal.mp4",
    type: "video",
  },
  {
    id: "2",
    title: "Hair Color Magic",
    category: "Color",
    media: "/assets/highlight.mp4",
    type: "video",
  },
  {
    id: "3",
    title: "Precision Haircut",
    category: "Haircut",
    media: "/assets/beautiful_girl_haircut.mp4",
    type: "video",
  },
  {
    id: "4",
    title: "Nail Artistry",
    category: "Nails",
    media: "/assets/nails.mp4",
    type: "video",
  },
  {
    id: "5",
    title: "Luxe Keratin",
    category: "Treatment",
    media: "/assets/hair_blonde.mp4",
    type: "video",
  },
  {
    id: "6",
    title: "Curl Perfection",
    category: "Styling",
    media: "/assets/good_hair_curl.mp4",
    type: "video",
  },
  {
    id: "7",
    title: "Mehendi Art",
    category: "Bridal",
    media: "/assets/mehendi.jpg",
    type: "image",
  },
  {
    id: "8",
    title: "Editorial Styling",
    category: "Styling",
    media: "/assets/beautiful_girl_hair.mp4",
    type: "video",
  },
  {
    id: "9",
    title: "Beard & Grooming",
    category: "Grooming",
    media: "/assets/owner_haircut.mp4",
    type: "video",
  },
  {
    id: "10",
    title: "Nail Transformation",
    category: "Nails",
    media: "/assets/nails2.mp4",
    type: "video",
  },
  {
    id: "11",
    title: "Hair Transformation",
    category: "Color",
    media: "/assets/curly_hair.mp4",
    type: "video",
  },
  {
    id: "12",
    title: "Modern Hair",
    category: "Haircut",
    media: "/assets/good_video_hair.mp4",
    type: "video",
  },
];

const categories = [
  "All",
  "Bridal",
  "Color",
  "Haircut",
  "Nails",
  "Treatment",
  "Styling",
  "Grooming",
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const filtered =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" className="relative bg-charcoal py-24 sm:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 md:px-10">
        <Reveal>
          <div className="mb-14 md:mb-20">
            <span className="text-[11px] uppercase tracking-[0.5em] text-champagne">
              — The Gallery
            </span>
            <h2 className="mt-4 font-display text-3xl leading-[1.05] sm:text-5xl lg:text-6xl">
              Our <span className="italic text-gold-gradient">most glamorous</span>{" "}
              moments.
            </h2>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-ivory/60">
              Every transformation tells a story. Welcome to our curated collection
              of luxury beauty moments — from cinematic bridal looks to editorial hair
              transformations.
            </p>
          </div>
        </Reveal>

        {/* Filter buttons */}
        <Reveal className="mb-12">
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 sm:px-5 py-2 sm:py-2.5 text-[10px] sm:text-[11px] uppercase tracking-[0.3em] transition-all duration-500 ${
                  activeCategory === cat
                    ? "bg-champagne text-ink shadow-[0_10px_40px_-12px_rgba(214,179,106,0.6)]"
                    : "border border-champagne/30 text-ivory/70 hover:border-champagne/60"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Masonry grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {filtered.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 50}>
              <div
                className="group relative overflow-hidden rounded-2xl aspect-square cursor-pointer"
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {/* Media */}
                <div className="relative h-full w-full overflow-hidden bg-charcoal">
                  {item.type === "video" ? (
                    <video
                      src={item.media}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.media}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  )}

                  {/* Overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40" />

                  {/* Info on hover */}
                  <div
                    className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-500 ${
                      hoveredId === item.id ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <p className="text-center font-display text-lg text-ivory">
                      {item.title}
                    </p>
                    <span className="mt-2 text-[10px] uppercase tracking-[0.3em] text-champagne">
                      {item.category}
                    </span>
                  </div>

                  {/* Category badge */}
                  <div className="absolute right-3 top-3 rounded-full bg-champagne/10 backdrop-blur-md border border-champagne/30 px-3 py-1 text-[9px] uppercase tracking-[0.28em] text-champagne">
                    {item.category}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
