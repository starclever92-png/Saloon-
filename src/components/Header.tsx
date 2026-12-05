import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SALON_CONFIG } from '../data/salonData';

interface HeaderProps {
  selectedCount: number;
  onJumpToBooking: () => void;
}

const NAV_LINKS = [
  { href: '#lookbook', label: 'Lookbook' },
  { href: '#price-list', label: 'Styles & Prices' },
  { href: '#specialists', label: 'Stylists' },
  { href: '#reserve', label: 'Book WhatsApp' },
];

export function Header({ selectedCount, onJumpToBooking }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="relative md:sticky md:top-0 z-30 bg-[#FBF9FA]/95 border-b border-[#E8DFE4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single text element Brand Zone */}
        <a
          href="#top"
          className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#23141E] whitespace-nowrap shrink-0"
        >
          {SALON_CONFIG.brandName}
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#6B5662]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#9E2A5B] underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 py-2"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onJumpToBooking}
            className="min-h-[44px] px-4 sm:px-5 py-2 bg-[#9E2A5B] text-white text-xs sm:text-sm font-semibold rounded-xl hover:bg-[#821F48] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {selectedCount > 0 ? `Book WhatsApp (${selectedCount})` : 'Book WhatsApp'}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-[#E8DFE4] bg-white text-[#23141E] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-[#E8DFE4] bg-white px-4 py-3"
        >
          <ul className="flex flex-col divide-y divide-[#F3ECF0]">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center min-h-[48px] text-sm font-medium text-[#23141E] hover:text-[#9E2A5B]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
