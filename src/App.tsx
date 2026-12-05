import { useMemo, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SpecialistsSection } from './components/SpecialistsSection';
import { TreatmentsSection } from './components/TreatmentsSection';
import { WhatsAppBookingStudio } from './components/WhatsAppBookingStudio';
import { formatNaira, SALON_STYLES } from './data/salonData';

export default function App() {
  const [selectedStyleIds, setSelectedStyleIds] = useState<string[]>(['boho-knotless']);
  const [selectedSpecialistId, setSelectedSpecialistId] = useState<string>('any');

  const handleToggleStyle = (id: string) => {
    setSelectedStyleIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const scrollToBooking = () => {
    const el = document.getElementById('reserve');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectSpecialistAndJump = (id: string) => {
    setSelectedSpecialistId(id);
    scrollToBooking();
  };

  const selectedTotalNgn = useMemo(() => {
    return SALON_STYLES.filter((s) => selectedStyleIds.includes(s.id)).reduce(
      (sum, item) => sum + item.priceNgn,
      0
    );
  }, [selectedStyleIds]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9FA] text-[#23141E]">
      <Header selectedCount={selectedStyleIds.length} onJumpToBooking={scrollToBooking} />

      <main className="flex-1 pb-20 md:pb-0">
        <Hero onJumpToBooking={scrollToBooking} />

        <TreatmentsSection
          selectedStyleIds={selectedStyleIds}
          onToggleStyle={handleToggleStyle}
          onJumpToBooking={scrollToBooking}
        />

        <SpecialistsSection
          selectedSpecialistId={selectedSpecialistId}
          onSelectSpecialist={handleSelectSpecialistAndJump}
        />

        <WhatsAppBookingStudio
          selectedStyleIds={selectedStyleIds}
          onToggleStyle={handleToggleStyle}
          selectedSpecialistId={selectedSpecialistId}
          onSelectSpecialist={setSelectedSpecialistId}
        />
      </main>

      <Footer />

      {/* Mobile-only Thumb-Zone Booking Bar (< 9% viewport height; header is non-sticky on mobile) */}
      {selectedStyleIds.length > 0 && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[#E8DFE4] px-4 pt-2.5 pb-safe">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs text-[#6B5662] tabular-nums truncate">
                {selectedStyleIds.length}{' '}
                {selectedStyleIds.length === 1 ? 'style picked' : 'styles picked'}
              </p>
              <p className="text-sm font-bold text-[#23141E] tabular-nums">
                Est. {formatNaira(selectedTotalNgn)}
              </p>
            </div>
            <button
              type="button"
              onClick={scrollToBooking}
              className="min-h-[44px] px-4 py-2 bg-[#9E2A5B] text-white text-xs font-semibold rounded-xl inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Book WhatsApp</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
