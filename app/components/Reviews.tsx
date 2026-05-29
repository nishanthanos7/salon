"use client";

import { useState } from "react";
import Reveal from "./Reveal";

type Review = {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  highlight: string;
};

const reviews: Review[] = [
  {
    id: "1",
    name: "Sara Shrestha",
    role: "Bride",
    content:
      "I can't thank them enough for making me feel so beautiful on my wedding day. The bridal team was absolutely magical. Every detail was perfection.",
    rating: 5,
    highlight: "Bridal Perfection",
  },
  {
    id: "2",
    name: "Priya Kafle",
    role: "Fashion Influencer",
    content:
      "The hair transformations here are insane! They understand aesthetic editorial work like no one else. Truly a luxury experience that feels like an editorial shoot.",
    rating: 5,
    highlight: "Editorial Excellence",
  },
  {
    id: "3",
    name: "Aisha Patel",
    role: "Regular Client",
    content:
      "The attention to detail is unmatched. From the nail art to the keratin treatments, everything feels premium and carefully executed. I'm obsessed!",
    rating: 5,
    highlight: "Premium Quality",
  },
  {
    id: "4",
    name: "Nikita Sharma",
    role: "Mehendi Client",
    content:
      "My mehendi was absolutely stunning! The henna artistry was intricate and beautiful. The team made me feel so special and pampered throughout.",
    rating: 5,
    highlight: "Artistic Touch",
  },
  {
    id: "5",
    name: "Deepa Joshi",
    role: "Corporate Professional",
    content:
      "The salon has such a luxurious vibe. You feel like you're at a premium beauty studio in Milan or Tokyo. Highly professional and extremely trustworthy.",
    rating: 5,
    highlight: "Luxury Experience",
  },
  {
    id: "6",
    name: "Ananya Bhatta",
    role: "Beauty Enthusiast",
    content:
      "The transformation is real. Not just haircuts and colors, but real artistry. The team understands modern aesthetics and executes flawlessly.",
    rating: 5,
    highlight: "Real Transformation",
  },
];

export default function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((i) => (i - 1 + reviews.length) % reviews.length);
  };

  const handleNext = () => {
    setActiveIndex((i) => (i + 1) % reviews.length);
  };

  const review = reviews[activeIndex];

  return (
    <section id="reviews" className="relative bg-ink py-24 sm:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 md:px-10">
        <Reveal>
          <div className="mb-16 md:mb-24">
            <span className="text-[11px] uppercase tracking-[0.5em] text-champagne">
              — Loved By Our Clients
            </span>
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
              <div>
                <h2 className="font-display text-3xl leading-[1.05] sm:text-5xl lg:text-6xl">
                  Where trust meets{" "}
                  <span className="italic text-gold-gradient">transformation</span>.
                </h2>
              </div>
              <div className="flex flex-col justify-end">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-4xl font-semibold text-champagne">
                      4.9<span className="text-lg">★</span>
                    </p>
                    <p className="mt-1 text-sm text-ivory/60">Average Rating</p>
                  </div>
                  <div>
                    <p className="text-4xl font-semibold text-ivory">250+</p>
                    <p className="mt-1 text-sm text-ivory/60">Happy Clients</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Testimonial Carousel */}
        <div className="relative">
          <Reveal>
            <div className="rounded-3xl border border-champagne/15 bg-charcoal/50 backdrop-blur-sm p-8 sm:p-10 lg:p-12">
              {/* Star rating */}
              <div className="mb-6 flex gap-1">
                {[...Array(review.rating)].map((_, i) => (
                  <svg
                    key={i}
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="text-champagne"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              {/* Review text */}
              <p className="mb-8 font-display text-xl sm:text-2xl lg:text-3xl leading-relaxed text-ivory">
                "{review.content}"
              </p>

              {/* Highlight tag */}
              <div className="mb-8 inline-block rounded-full border border-champagne/30 bg-champagne/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-champagne backdrop-blur-sm">
                {review.highlight}
              </div>

              {/* Author */}
              <div>
                <p className="font-semibold text-ivory">{review.name}</p>
                <p className="text-sm text-ivory/60">{review.role}</p>
              </div>
            </div>
          </Reveal>

          {/* Navigation */}
          <div className="mt-10 flex items-center justify-between md:mt-12">
            <div className="flex gap-2">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 transition-all duration-500 ${
                    idx === activeIndex
                      ? "w-8 bg-champagne"
                      : "w-2 bg-champagne/30 hover:bg-champagne/60"
                  }`}
                  aria-label={`Go to review ${idx + 1}`}
                />
              ))}
            </div>

            <div className="flex gap-4">
              <button
                onClick={handlePrev}
                className="group inline-flex h-12 w-12 items-center justify-center rounded-full border border-champagne/30 text-ivory transition hover:border-champagne/60 hover:text-champagne"
                aria-label="Previous review"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={handleNext}
                className="group inline-flex h-12 w-12 items-center justify-center rounded-full border border-champagne/30 text-ivory transition hover:border-champagne/60 hover:text-champagne"
                aria-label="Next review"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Featured testimonials grid - visible below carousel */}
          <div className="mt-20 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.slice(0, 3).map((rev) => (
              <Reveal key={rev.id}>
                <div className="rounded-2xl border border-champagne/15 bg-charcoal/30 p-6 backdrop-blur-sm">
                  <div className="mb-4 flex gap-1">
                    {[...Array(rev.rating)].map((_, i) => (
                      <svg
                        key={i}
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="text-champagne"
                      >
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                  <p className="mb-4 text-sm leading-relaxed text-ivory/80">
                    {rev.content}
                  </p>
                  <p className="font-medium text-ivory">{rev.name}</p>
                  <p className="text-xs text-ivory/60">{rev.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
