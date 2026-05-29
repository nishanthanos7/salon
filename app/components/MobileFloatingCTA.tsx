"use client";

export default function MobileFloatingCTA() {
  return (
    <>
      {/* Floating WhatsApp Button - Mobile Only */}
      <a
        href="https://wa.me/9779800000000?text=Hi%20New%20Royal!%20I'd%20like%20to%20book%20an%20appointment."
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-24 right-5 md:hidden z-40 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#25D366] to-[#20BA4F] px-5 py-3 text-white shadow-lg hover:shadow-xl transition-all hover:scale-110 font-semibold text-sm"
        aria-label="Chat on WhatsApp"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-5.031 1.378c-3.055 2.2-3.797 6.1-1.65 9.16 1.432 2.032 3.71 3.212 6.019 3.212 1.121 0 2.223-.259 3.26-.751l5.747 1.589.524-3.591c.752-4.067-.182-7.676-3.477-9.9-1.554-1.08-3.479-1.595-5.48-1.595 0 0 .005 0 .004 0m11.701-5.175C18.244 1.664 14.563 0 10.62 0 4.783 0 0 4.783 0 10.62c0 1.888.409 3.763 1.204 5.45L.057 24l8.177-2.287c1.555.905 3.309 1.381 5.122 1.381 5.837 0 10.62-4.783 10.62-10.62 0-2.841-1.112-5.517-3.132-7.532"/>
        </svg>
        <span>Message</span>
      </a>

      {/* Sticky Bottom CTA - Mobile Only */}
      <div className="fixed bottom-0 left-0 right-0 md:hidden z-30 bg-gradient-to-t from-ink via-ink/95 to-transparent p-4 pb-6 pointer-events-none">
        <a
          href="#booking"
          className="btn-magnetic pointer-events-auto block w-full rounded-xl bg-gradient-to-r from-champagne via-[#e6c98a] to-bronze py-4 text-center text-[12px] font-semibold uppercase tracking-[0.34em] text-ink shadow-[0_20px_60px_-18px_rgba(214,179,106,0.7)] hover:shadow-[0_30px_80px_-15px_rgba(214,179,106,0.5)]"
        >
          Book Now
        </a>
      </div>
    </>
  );
}
