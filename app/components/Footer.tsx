const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="relative border-t border-champagne/10 bg-ink py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="group flex items-center gap-2 mb-4">
              <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-champagne/40 bg-ink/60">
                <span className="font-display text-lg text-gold-gradient">N</span>
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-display text-sm tracking-[0.15em] text-ivory">
                  NEW ROYAL
                </span>
                <span className="text-[9px] tracking-[0.32em] text-champagne/80">
                  BEAUTY · UNISEX
                </span>
              </span>
            </div>
            <p className="text-xs leading-relaxed text-ivory/60">
              Luxury beauty experience in New Baneshwor, Kathmandu.
            </p>
          </div>

          {/* Navigate */}
          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-ivory">
              Navigate
            </h4>
            <ul className="space-y-3 text-xs text-ivory/60">
              <li>
                <a href="#top" className="transition hover:text-champagne">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="transition hover:text-champagne">
                  Services
                </a>
              </li>
              <li>
                <a href="#gallery" className="transition hover:text-champagne">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#reviews" className="transition hover:text-champagne">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#booking" className="transition hover:text-champagne">
                  Booking
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-ivory">
              Contact
            </h4>
            <ul className="space-y-3 text-xs text-ivory/60">
              <li>
                <a
                  href="tel:+97714000000"
                  className="transition hover:text-champagne"
                >
                  +977 1 4000 000
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/9779800000000"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-champagne"
                >
                  WhatsApp
                </a>
              </li>
              <li className="text-xs text-ivory/60">
                New Baneshwor, Kathmandu
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-ivory">
              Follow
            </h4>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-champagne/30 text-ivory/60 transition hover:border-champagne/60 hover:text-champagne"
                aria-label="Instagram"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-champagne/30 text-ivory/60 transition hover:border-champagne/60 hover:text-champagne"
                aria-label="Facebook"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-current">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5c-.563-.074-1.396-.139-2.805-.139-2.866 0-4.835 1.75-4.835 4.958v1.181z" />
                </svg>
              </a>
              <a
                href="https://wa.me/9779800000000"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-champagne/30 text-ivory/60 transition hover:border-champagne/60 hover:text-champagne"
                aria-label="WhatsApp"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M21 12a9 9 0 1 1-3.6-7.2L21 3l-1.3 4.2A9 9 0 0 1 21 12z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 h-px bg-champagne/10" />

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 text-xs text-ivory/40 sm:flex-row">
          <p>
            &copy; {currentYear} New Royal Beauty & Unisex Salon. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="transition hover:text-ivory">
              Privacy Policy
            </a>
            <a href="#" className="transition hover:text-ivory">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
