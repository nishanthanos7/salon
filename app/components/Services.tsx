import Reveal from "./Reveal";

type Service = {
  title: string;
  blurb: string;
  media: string;
  kind: "video" | "image";
  tag: string;
};

const services: Service[] = [
  {
    title: "Bridal Couture",
    blurb: "Signature bridal looks crafted to make you radiate on your day.",
    media: "/assets/bridal.mp4",
    kind: "video",
    tag: "Signature",
  },
  {
    title: "Editorial Hair",
    blurb: "Precision cuts, soft layers and luminous styling.",
    media: "/assets/beautiful_girl_haircut.mp4",
    kind: "video",
    tag: "Hair",
  },
  {
    title: "Hair Coloring",
    blurb: "Global tones, balayage and luxurious highlights.",
    media: "/assets/highlight.mp4",
    kind: "video",
    tag: "Color",
  },
  {
    title: "Keratin & Nanoplastia",
    blurb: "Smoothening treatments engineered for glossy, healthy hair.",
    media: "/assets/hair_blonde.mp4",
    kind: "video",
    tag: "Treatment",
  },
  {
    title: "Signature Nail Art",
    blurb: "Editorial nail design — minimal to maximalist.",
    media: "/assets/nails.mp4",
    kind: "video",
    tag: "Nails",
  },
  {
    title: "Curls & Styling",
    blurb: "Soft curls, glossy blowouts and red-carpet finishes.",
    media: "/assets/good_hair_curl.mp4",
    kind: "video",
    tag: "Styling",
  },
  {
    title: "Mehendi Artistry",
    blurb: "Intricate bridal henna in heritage and modern styles.",
    media: "/assets/mehendi.jpg",
    kind: "image",
    tag: "Bridal",
  },
  {
    title: "Beard & Threading",
    blurb: "Crisp grooming for him, soft threading for her.",
    media: "/assets/owner_haircut.mp4",
    kind: "video",
    tag: "Grooming",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative bg-ink py-24 sm:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 md:px-10">
        <Reveal>
          <div className="mb-16 flex flex-col items-start justify-between gap-8 md:mb-24 md:flex-row md:items-end">
            <div>
              <span className="text-[11px] uppercase tracking-[0.5em] text-champagne">
                — The Atelier
              </span>
              <h2 className="mt-4 max-w-2xl font-display text-3xl leading-[1.05] sm:text-5xl lg:text-6xl">
                A curated menu of <span className="italic text-gold-gradient">beauty rituals</span>.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-ivory/60">
              From editorial cuts to bridal couture, every service at New Royal is
              designed as a cinematic experience — intimate, intentional, unforgettable.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 70}>
              <article className="group relative overflow-hidden rounded-3xl border border-champagne/15 bg-charcoal transition-all duration-500 hover:border-champagne/40 hover:shadow-[0_20px_60px_-12px_rgba(214,179,106,0.3)]">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  {s.kind === "video" ? (
                    <video
                      src={s.media}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-105"
                    />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={s.media}
                      alt={s.title}
                      className="h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-105"
                    />
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full border border-champagne/40 bg-ink/50 px-3 py-1 text-[10px] uppercase tracking-[0.32em] text-champagne backdrop-blur-md">
                    {s.tag}
                  </span>
                </div>

                <div className="relative -mt-12 p-6 sm:p-7">
                  <h3 className="font-display text-xl sm:text-2xl text-ivory">{s.title}</h3>
                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-ivory/60">
                    {s.blurb}
                  </p>
                  <div className="mt-5 flex items-center justify-between">
                    <a
                      href="#booking"
                      className="text-[11px] uppercase tracking-[0.3em] text-champagne transition hover:text-ivory"
                    >
                      Book →
                    </a>
                    <span className="h-px w-12 bg-champagne/40 transition-all duration-700 group-hover:w-24" />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
