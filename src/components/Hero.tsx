import { ArrowRight, MessageCircle } from 'lucide-react';
import { SALON_CONFIG } from '../data/salonData';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onJumpToBooking: () => void;
}

const STUDIO_INDEX = [
  { label: 'Find Us', value: '14 Adeola Odeku, VI Lagos' },
  { label: 'Open Hours', value: 'Tue – Sun · 9am – 8pm' },
  { label: 'Pricing', value: 'All Rates in Naira (₦)' },
  { label: 'Booking', value: 'Direct WhatsApp Reply' },
];

export function Hero({ onJumpToBooking }: HeroProps) {
  return (
    <section id="top" className="bg-[#FBF9FA] border-b border-[#E8DFE4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 sm:pt-12 sm:pb-14 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-1 lg:py-4">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-[#9E2A5B]">
                Victoria Island, Lagos · Hair &amp; Beauty Lounge
              </p>

              <h1
                className="font-display font-bold text-[#23141E] mt-3.5 tracking-[-0.03em] leading-[1.05]"
                style={{
                  fontSize: 'clamp(2.4rem, 4.5vw, 4.1rem)',
                  textWrap: 'balance',
                }}
              >
                Effortless Braids, Seamless Melts &amp; Soft-Life Hair.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#5C4954] leading-relaxed max-w-[52ch]">
                Welcome to Zuri &amp; Crown on Adeola Odeku. Pick the exact look you want, check
                transparent Naira prices upfront, and lock in your chair on WhatsApp in seconds.
              </p>
            </div>

            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <button
                type="button"
                onClick={onJumpToBooking}
                className="min-h-[48px] px-6 py-3 bg-[#9E2A5B] text-white text-sm font-semibold rounded-xl hover:bg-[#821F48] active:scale-[0.98] transition-all duration-150 inline-flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Book on WhatsApp</span>
              </button>

              <a
                href="#price-list"
                className="min-h-[48px] px-5 py-3 text-sm font-semibold text-[#23141E] border border-[#DFD2D9] bg-white rounded-xl hover:border-[#9E2A5B] transition-colors duration-150 inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
              >
                <span>See Styles &amp; ₦ Prices</span>
                <ArrowRight className="w-4 h-4 text-[#9E2A5B]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-3xl overflow-hidden border border-[#E8DFE4] bg-[#F2EAEF] aspect-[4/3] lg:aspect-auto">
              <ResilientImage
                src={SALON_CONFIG.heroImage}
                alt={SALON_CONFIG.heroImageAlt}
                priority={true}
                fallbackLabel="ZURI & CROWN · LAGOS"
                className="w-full h-full lg:h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Lounge Snapshot */}
        <div className="mt-10 pt-7 border-t border-[#E8DFE4] grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-5">
          {STUDIO_INDEX.map((item) => (
            <div key={item.label} className="min-w-0">
              <p className="text-xs text-[#6B5662]">{item.label}</p>
              <p className="text-sm sm:text-base font-semibold text-[#23141E] mt-1 tabular-nums">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
