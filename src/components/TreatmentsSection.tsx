import { useMemo, useState } from 'react';
import { Check, Plus } from 'lucide-react';
import {
  formatNaira,
  SALON_STYLES,
  STYLE_CATEGORIES,
  type SalonStyle,
  type StyleCategory,
} from '../data/salonData';
import { ResilientImage } from './ResilientImage';

interface TreatmentsSectionProps {
  selectedStyleIds: string[];
  onToggleStyle: (id: string) => void;
  onJumpToBooking: () => void;
}

export function TreatmentsSection({
  selectedStyleIds,
  onToggleStyle,
  onJumpToBooking,
}: TreatmentsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<StyleCategory>('all');

  const signatureLookbook = useMemo(
    () => SALON_STYLES.filter((s) => Boolean(s.featuredImage)),
    []
  );

  const groupedByCategory = useMemo(() => {
    const categoriesToShow =
      activeCategory === 'all'
        ? STYLE_CATEGORIES.filter((c) => c.id !== 'all')
        : STYLE_CATEGORIES.filter((c) => c.id === activeCategory);

    return categoriesToShow.map((cat) => ({
      id: cat.id,
      label: cat.label,
      items: SALON_STYLES.filter((s) => s.category === cat.id),
    }));
  }, [activeCategory]);

  const totalSelectedNaira = useMemo(() => {
    return SALON_STYLES.filter((s) => selectedStyleIds.includes(s.id)).reduce(
      (sum, s) => sum + s.priceNgn,
      0
    );
  }, [selectedStyleIds]);

  const renderSelectButton = (style: SalonStyle, variant: 'plum' | 'light', fullWidth = false) => {
    const isSelected = selectedStyleIds.includes(style.id);

    if (variant === 'plum') {
      return (
        <button
          type="button"
          onClick={() => onToggleStyle(style.id)}
          aria-pressed={isSelected}
          className={`${
            fullWidth ? 'w-full' : ''
          } min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
            isSelected
              ? 'bg-[#9E2A5B] text-white hover:bg-[#821F48]'
              : 'bg-[#321E2B] text-[#FAF5F7] border border-[#4A2F40] hover:border-[#F0A6C4]'
          }`}
        >
          {isSelected ? (
            <>
              <Check className="w-4 h-4" aria-hidden="true" />
              <span>Added to Booking</span>
            </>
          ) : (
            <>
              <Plus className="w-4 h-4 text-[#F0A6C4]" aria-hidden="true" />
              <span>Pick This Style</span>
            </>
          )}
        </button>
      );
    }

    return (
      <button
        type="button"
        onClick={() => onToggleStyle(style.id)}
        aria-pressed={isSelected}
        className={`${
          fullWidth ? 'w-full' : ''
        } min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
          isSelected
            ? 'bg-[#9E2A5B] text-white'
            : 'bg-[#FAF5F7] text-[#23141E] border border-[#E4D8DF] hover:border-[#9E2A5B]'
        }`}
      >
        {isSelected ? (
          <>
            <Check className="w-4 h-4" aria-hidden="true" />
            <span>Added</span>
          </>
        ) : (
          <>
            <Plus className="w-4 h-4 text-[#9E2A5B]" aria-hidden="true" />
            <span>Add Style</span>
          </>
        )}
      </button>
    );
  };

  return (
    <>
      {/* Band 1: Deep Plum-Espresso Lookbook Showcase */}
      <section id="lookbook" className="py-14 sm:py-20 bg-[#23141E] text-[#FAF5F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#3D2535]">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold text-[#F0A6C4]">Lagos Favourites</p>
              <h2
                className="font-display font-bold text-white mt-2 tracking-[-0.02em] leading-[1.08]"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.85rem)', textWrap: 'balance' }}
              >
                Most-Booked Styles This Week
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#D7C6CF] max-w-[44ch]">
              Tap any look below to add it straight to your WhatsApp booking, or scroll down to
              browse all 22 styles and Naira prices.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {signatureLookbook.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between bg-[#2D1A27] border border-[#44293B] rounded-2xl overflow-hidden transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div>
                  <div className="aspect-[4/3] w-full bg-[#1B0F17] overflow-hidden">
                    <ResilientImage
                      src={item.featuredImage}
                      alt={item.featuredAlt || item.name}
                      fallbackLabel={item.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  <div className="p-5 sm:p-6">
                    <div className="flex items-center gap-2 text-xs text-[#D7C6CF] tabular-nums">
                      <span className="text-[#F0A6C4] font-medium">{item.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.durationMin} min</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.finishNote}</span>
                    </div>

                    <div className="mt-2.5 flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-white leading-snug">
                        {item.name}
                      </h3>
                      <span className="text-lg font-bold text-[#F0A6C4] tabular-nums shrink-0">
                        {formatNaira(item.priceNgn)}
                      </span>
                    </div>

                    <p className="mt-2.5 text-sm text-[#D7C6CF] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-2">
                  {renderSelectButton(item, 'plum', true)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Band 2: Silk Blush Complete Styles & Naira Price List */}
      <section
        id="price-list"
        className="py-14 sm:py-20 bg-[#FBF9FA] text-[#23141E] border-b border-[#E8DFE4]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E8DFE4]">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold text-[#9E2A5B]">
                Full Style Menu · All Prices in Naira (₦)
              </p>
              <h2
                className="font-display font-bold text-[#23141E] mt-2 tracking-[-0.02em] leading-[1.08]"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.85rem)', textWrap: 'balance' }}
              >
                Pick Your Style &amp; Check Prices
              </h2>
            </div>

            {/* Single-line horizontal touch-scrollable category tabs */}
            <div
              role="tablist"
              aria-label="Filter salon styles by category"
              className="flex items-center gap-1.5 p-1.5 bg-[#EFE6EB] rounded-xl overflow-x-auto no-scrollbar max-w-full"
            >
              {STYLE_CATEGORIES.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#23141E] text-white'
                        : 'text-[#5C4954] hover:text-[#23141E]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 space-y-10">
            {groupedByCategory.map((group) => (
              <div key={group.id}>
                <div className="flex items-baseline justify-between gap-4 pb-3">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#23141E]">
                    {group.label}
                  </h3>
                  <span className="text-xs sm:text-sm font-medium text-[#6B5662] tabular-nums">
                    {group.items.length} {group.items.length === 1 ? 'style' : 'styles'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {group.items.map((style) => {
                    const isSelected = selectedStyleIds.includes(style.id);
                    return (
                      <div
                        key={style.id}
                        className={`p-5 rounded-2xl border flex flex-col justify-between gap-4 transition-colors duration-150 ${
                          isSelected
                            ? 'bg-[#FDF4F8] border-[#9E2A5B]'
                            : 'bg-white border-[#E8DFE4] hover:border-[#C7B3BE]'
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-2 text-xs text-[#6B5662] tabular-nums">
                            <span className="font-semibold text-[#9E2A5B]">{style.code}.</span>
                            <span>{style.durationMin} min</span>
                            <span aria-hidden="true">·</span>
                            <span>{style.finishNote}</span>
                          </div>
                          <h4 className="font-display text-lg sm:text-xl font-semibold text-[#23141E] mt-1.5">
                            {style.name}
                          </h4>
                          <p className="text-sm text-[#5C4954] mt-1.5 leading-relaxed">
                            {style.description}
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-4 pt-3 border-t border-[#F2EAEF]">
                          <span className="text-lg sm:text-xl font-bold text-[#23141E] tabular-nums">
                            {formatNaira(style.priceNgn)}
                          </span>
                          {renderSelectButton(style, 'light')}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {selectedStyleIds.length > 0 && (
            <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 sm:p-6 bg-[#23141E] text-white rounded-2xl">
              <div className="tabular-nums">
                <p className="text-xs text-[#F0A6C4] font-medium">Ready to Book</p>
                <p className="text-base sm:text-lg font-semibold mt-0.5">
                  {selectedStyleIds.length}{' '}
                  {selectedStyleIds.length === 1 ? 'style' : 'styles'} picked · Total{' '}
                  <span className="text-[#F0A6C4]">{formatNaira(totalSelectedNaira)}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={onJumpToBooking}
                className="min-h-[44px] px-5 py-2.5 bg-[#9E2A5B] text-white text-sm font-semibold rounded-xl hover:bg-[#821F48] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Finish on WhatsApp
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
