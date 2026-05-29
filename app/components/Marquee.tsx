const words = [
  "Bridal Couture",
  "Editorial Hair",
  "Signature Nails",
  "Keratin",
  "Nanoplastia",
  "Glow Facial",
  "Hair Spa",
  "Saree Draping",
  "Threading",
  "Beard Styling",
];

export default function Marquee() {
  const row = (
    <div className="flex shrink-0 items-center gap-12 pr-12">
      {words.map((w) => (
        <span
          key={w}
          className="flex items-center gap-12 font-display text-3xl italic text-ivory/85 sm:text-5xl"
        >
          {w}
          <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
        </span>
      ))}
    </div>
  );

  return (
    <section className="relative overflow-hidden border-y border-champagne/15 bg-ink py-8">
      <div className="flex animate-[marquee_38s_linear_infinite] whitespace-nowrap">
        {row}
        {row}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink to-transparent" />
    </section>
  );
}
