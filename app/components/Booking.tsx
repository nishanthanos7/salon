"use client";

import { useState } from "react";
import Reveal from "./Reveal";

export default function Booking() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi New Royal! I'd like to book ${formData.service} for ${formData.date}. Name: ${formData.name}, Phone: ${formData.phone}`;
    const whatsappUrl = `https://wa.me/9779800000000?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  const services = [
    "Bridal Couture",
    "Haircut",
    "Hair Coloring",
    "Keratin Treatment",
    "Nanoplastia",
    "Nail Art",
    "Beard Styling",
    "Threading",
    "Facial",
    "Hair Spa",
    "Saree Draping",
    "Party Makeup",
  ];

  return (
    <section id="booking" className="relative bg-charcoal py-24 sm:py-40 pb-32 sm:pb-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 md:px-10">
        <Reveal>
          <div className="mb-16 md:mb-24">
            <span className="text-[11px] uppercase tracking-[0.5em] text-champagne">
              — Your Next Moment
            </span>
            <h2 className="mt-4 font-display text-3xl leading-[1.05] sm:text-5xl lg:text-6xl">
              Book your <span className="italic text-gold-gradient">luxury</span>{" "}
              experience.
            </h2>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-ivory/60">
              From intimate consultations to full transformations. Reserve your
              appointment and let our artistry speak for itself.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Booking Form */}
          <Reveal>
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-champagne/15 bg-gradient-to-br from-charcoal/80 to-ink/80 backdrop-blur-xl p-7 sm:p-10 lg:p-12"
            >
              <h3 className="mb-8 font-display text-2xl sm:text-3xl text-ivory">
                Book Your Appointment
              </h3>

              <div className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-xs uppercase tracking-[0.3em] text-ivory/70 mb-3">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-champagne/20 bg-ivory/5 px-4 py-3.5 text-base text-ivory placeholder:text-ivory/40 transition focus:border-champagne/60 focus:outline-none focus:ring-1 focus:ring-champagne/40"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs uppercase tracking-[0.3em] text-ivory/70 mb-3">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+977 98..."
                    className="w-full rounded-xl border border-champagne/20 bg-ivory/5 px-4 py-3.5 text-base text-ivory placeholder:text-ivory/40 transition focus:border-champagne/60 focus:outline-none focus:ring-1 focus:ring-champagne/40"
                  />
                </div>

                {/* Service */}
                <div>
                  <label className="block text-xs uppercase tracking-[0.3em] text-ivory/70 mb-3">
                    Select Service
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-champagne/20 bg-ivory/5 px-4 py-3.5 text-base text-ivory transition focus:border-champagne/60 focus:outline-none focus:ring-1 focus:ring-champagne/40 appearance-none cursor-pointer"
                  >
                    <option value="" disabled>
                      Choose a service
                    </option>
                    {services.map((service) => (
                      <option
                        key={service}
                        value={service}
                        className="bg-charcoal text-ivory"
                      >
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Date */}
                <div>
                  <label className="block text-xs uppercase tracking-[0.3em] text-ivory/70 mb-3">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-champagne/20 bg-ivory/5 px-4 py-3.5 text-base text-ivory transition focus:border-champagne/60 focus:outline-none focus:ring-1 focus:ring-champagne/40"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="mt-8 w-full rounded-xl bg-gradient-to-r from-champagne via-[#e6c98a] to-bronze py-4 text-[12px] font-semibold uppercase tracking-[0.34em] text-ink shadow-[0_20px_60px_-18px_rgba(214,179,106,0.7)] transition hover:shadow-[0_30px_80px_-15px_rgba(214,179,106,0.5)] hover:scale-105"
                >
                  Book Now via WhatsApp
                </button>

                <p className="text-center text-xs text-ivory/50">
                  Our team will confirm your booking shortly.
                </p>
              </div>
            </form>
          </Reveal>

          {/* Contact Info */}
          <Reveal>
            <div className="space-y-8">
              {/* Quick Contact Cards */}
              <div className="rounded-3xl border border-champagne/15 bg-charcoal/50 backdrop-blur-sm p-8">
                <h3 className="mb-6 font-display text-2xl text-ivory">
                  Get In Touch
                </h3>

                <div className="space-y-6">
                  {/* WhatsApp */}
                  <a
                    href="https://wa.me/9779800000000"
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border border-champagne/15 bg-champagne/5 p-4 transition hover:border-champagne/40 hover:bg-champagne/10"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-champagne/20">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        className="text-champagne"
                      >
                        <path d="M21 12a9 9 0 1 1-3.6-7.2L21 3l-1.3 4.2A9 9 0 0 1 21 12z" />
                        <path d="M8 11c.5 2 2 3.5 4 4l1.5-1.5 2.5 1L15 17a7 7 0 0 1-6-6l1.5-1 1 2.5L11 14" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ivory">WhatsApp</p>
                      <p className="text-xs text-ivory/60">98xxxxxxxx</p>
                    </div>
                    <span className="ml-auto text-champagne transition group-hover:translate-x-1">
                      →
                    </span>
                  </a>

                  {/* Phone */}
                  <a
                    href="tel:+97714000000"
                    className="group flex items-center gap-4 rounded-2xl border border-champagne/15 bg-champagne/5 p-4 transition hover:border-champagne/40 hover:bg-champagne/10"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-champagne/20">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        className="text-champagne"
                      >
                        <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ivory">Call Us</p>
                      <p className="text-xs text-ivory/60">+977 1 4000 000</p>
                    </div>
                    <span className="ml-auto text-champagne transition group-hover:translate-x-1">
                      →
                    </span>
                  </a>

                  {/* Location */}
                  <div className="flex items-center gap-4 rounded-2xl border border-champagne/15 bg-champagne/5 p-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-champagne/20">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        className="text-champagne"
                      >
                        <path d="M12 1C7.03 1 3 5.03 3 10c0 5.25 9 13 9 13s9-7.75 9-13c0-4.97-4.03-9-9-9zm0 12c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ivory">Visit Us</p>
                      <p className="text-xs text-ivory/60">
                        New Baneshwor, Kathmandu
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="rounded-3xl border border-champagne/15 bg-charcoal/50 backdrop-blur-sm p-8">
                <h4 className="mb-4 font-display text-lg text-ivory">
                  Opening Hours
                </h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-ivory/70">
                    <span>Monday - Friday</span>
                    <span className="text-ivory">10:00 AM - 8:00 PM</span>
                  </div>
                  <div className="flex justify-between text-ivory/70">
                    <span>Saturday</span>
                    <span className="text-ivory">10:00 AM - 9:00 PM</span>
                  </div>
                  <div className="flex justify-between text-ivory/70">
                    <span>Sunday</span>
                    <span className="text-ivory">11:00 AM - 7:00 PM</span>
                  </div>
                </div>
              </div>

              {/* Instagram CTA */}
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 rounded-3xl border border-champagne/15 bg-gradient-to-br from-champagne/10 to-bronze/5 p-6 transition hover:border-champagne/40"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-champagne/20">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-champagne"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-ivory">Follow Us</p>
                  <p className="text-xs text-ivory/60">@newroyalbeauty</p>
                </div>
                <span className="text-champagne transition group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Floating WhatsApp button */}
      <a
        href="https://wa.me/9779800000000"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-40 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-champagne to-bronze shadow-2xl transition hover:scale-110 md:h-14 md:w-14"
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="text-ink"
        >
          <path d="M21 12a9 9 0 1 1-3.6-7.2L21 3l-1.3 4.2A9 9 0 0 1 21 12z" />
        </svg>
      </a>
    </section>
  );
}
