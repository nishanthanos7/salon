import Reveal from "./Reveal";

type Feature = {
  icon: string;
  title: string;
  description: string;
};

const features: Feature[] = [
  {
    icon: "✨",
    title: "Editorial Artistry",
    description:
      "Our team specializes in fashion and magazine-style beauty work — not basic salon services.",
  },
  {
    icon: "👑",
    title: "Luxury Experience",
    description:
      "Every detail is curated for premium comfort — from ambiance to technique to aftercare.",
  },
  {
    icon: "🎯",
    title: "Precision & Care",
    description:
      "We don't rush. Each service is executed with meticulous attention and premium products only.",
  },
  {
    icon: "💎",
    title: "Premium Products",
    description:
      "We use only luxury, professional-grade products — Korean, Japanese, and international brands.",
  },
  {
    icon: "📸",
    title: "Instagram-Ready Results",
    description:
      "Your transformation will be stunning on camera and in person — truly luminous and magazine-quality.",
  },
  {
    icon: "💖",
    title: "Trusted Since Day One",
    description:
      "4.9★ rating from 250+ real clients. Brides trust us for their big day. Period.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative bg-charcoal py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <Reveal>
          <div className="mb-16 text-center md:mb-20">
            <span className="text-[11px] uppercase tracking-[0.5em] text-champagne">
              — Why New Royal
            </span>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] sm:text-6xl">
              We're not your typical <span className="italic text-gold-gradient">salon</span>.
            </h2>
            <p className="mt-6 mx-auto max-w-2xl text-sm leading-relaxed text-ivory/60">
              Premium beauty studio meets editorial magazine meets luxury brand. We focus
              on artistry, precision, and creating transformations that feel
              cinematic and unforgettable.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, idx) => (
            <Reveal key={feature.title} delay={idx * 80}>
              <div className="group rounded-3xl border border-champagne/15 bg-gradient-to-br from-charcoal/60 to-ink/60 p-8 backdrop-blur-sm transition hover:border-champagne/40 hover:bg-charcoal/80">
                <div className="mb-4 text-3xl">{feature.icon}</div>
                <h3 className="mb-3 font-display text-xl text-ivory">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-ivory/60">
                  {feature.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
