import { SALON_CONFIG } from '../data/salonData';

export function Footer() {
  return (
    <footer className="bg-[#23141E] text-[#FAF5F7] border-t border-[#3D2535]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#3D2535]">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-bold tracking-tight text-[#F0A6C4]">
              {SALON_CONFIG.brandName}
            </p>
            <p className="mt-3 text-sm text-[#D7C6CF] max-w-[38ch] leading-relaxed">
              Your neighbourhood luxury hair lounge in Victoria Island for knotless braids,
              seamless frontal melts, silk presses, and wedding hair.
            </p>
          </div>

          <div className="md:col-span-4 space-y-2 text-sm">
            <p className="text-xs font-semibold text-[#F0A6C4]">Visit Us in Lagos</p>
            <p className="text-white">{SALON_CONFIG.address}</p>
            <p className="text-[#D7C6CF]">{SALON_CONFIG.hours}</p>
            <p className="text-[#D7C6CF] tabular-nums">
              WhatsApp:{' '}
              <a
                href={`https://wa.me/${SALON_CONFIG.whatsappNumberE164}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline underline-offset-2 hover:text-[#F0A6C4] transition-colors"
              >
                {SALON_CONFIG.whatsappDisplay}
              </a>
            </p>
          </div>

          <div className="md:col-span-3 space-y-2 text-sm">
            <p className="text-xs font-semibold text-[#F0A6C4]">Explore</p>
            <ul className="space-y-2 text-[#FAF5F7]">
              <li>
                <a href="#lookbook" className="hover:text-[#F0A6C4] transition-colors">
                  Lookbook
                </a>
              </li>
              <li>
                <a href="#price-list" className="hover:text-[#F0A6C4] transition-colors">
                  Styles &amp; ₦ Prices
                </a>
              </li>
              <li>
                <a href="#specialists" className="hover:text-[#F0A6C4] transition-colors">
                  Meet the Stylists
                </a>
              </li>
              <li>
                <a href="#reserve" className="hover:text-[#F0A6C4] transition-colors">
                  Book on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B9A4B0]">
          <p>© <span suppressHydrationWarning>{new Date().getFullYear()}</span> {SALON_CONFIG.brandName} Lagos.</p>
          <p>All prices are in Nigerian Naira (₦). Just send a quick WhatsApp if you need to reschedule.</p>
        </div>
      </div>
    </footer>
  );
}
