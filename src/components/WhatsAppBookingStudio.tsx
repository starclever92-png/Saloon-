import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, Plus, X } from 'lucide-react';
import {
  formatNaira,
  getUpcomingDays,
  SALON_CONFIG,
  SALON_STYLES,
  SPECIALISTS,
  TIME_SLOTS,
  type BookingDay,
} from '../data/salonData';

interface WhatsAppBookingStudioProps {
  selectedStyleIds: string[];
  onToggleStyle: (id: string) => void;
  selectedSpecialistId: string;
  onSelectSpecialist: (id: string) => void;
}

const HAIR_OPTIONS = [
  'Bringing Own Hair / Wig',
  'Salon Provides Extensions',
  'Natural Hair Only',
] as const;

export function WhatsAppBookingStudio({
  selectedStyleIds,
  onToggleStyle,
  selectedSpecialistId,
  onSelectSpecialist,
}: WhatsAppBookingStudioProps) {
  const [days, setDays] = useState<BookingDay[]>([]);
  const [selectedDateIso, setSelectedDateIso] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('11:00');
  const [guestName, setGuestName] = useState<string>('');
  const [guestPhone, setGuestPhone] = useState<string>('');
  const [visitType, setVisitType] = useState<'First Visit' | 'Returning Guest'>('First Visit');
  const [hairSource, setHairSource] =
    useState<(typeof HAIR_OPTIONS)[number]>('Bringing Own Hair / Wig');
  const [notes, setNotes] = useState<string>('');
  const [showValidationErrors, setShowValidationErrors] = useState<boolean>(false);
  const [dispatched, setDispatched] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [bookingRef, setBookingRef] = useState<string>('ZC-NEW');

  const nameInputRef = useRef<HTMLInputElement>(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const upcoming = getUpcomingDays(14);
    setDays(upcoming);
    const firstOpen = upcoming.find((d) => !d.isClosed)?.iso ?? upcoming[0]?.iso ?? '';
    setSelectedDateIso((prev) => prev || firstOpen);
    const suffix = String(Math.floor(1000 + (Date.now() % 9000)));
    setBookingRef(`ZC-${suffix}`);
  }, []);

  const selectedStyles = useMemo(
    () => SALON_STYLES.filter((s) => selectedStyleIds.includes(s.id)),
    [selectedStyleIds]
  );

  const totalDuration = useMemo(
    () => selectedStyles.reduce((acc, item) => acc + item.durationMin, 0),
    [selectedStyles]
  );

  const totalPriceNgn = useMemo(
    () => selectedStyles.reduce((acc, item) => acc + item.priceNgn, 0),
    [selectedStyles]
  );

  const selectedSpecialist =
    SPECIALISTS.find((s) => s.id === selectedSpecialistId) ?? SPECIALISTS[0];

  const selectedDayObj = days.find((d) => d.iso === selectedDateIso);

  const cleanPhoneDigits = guestPhone.replace(/\D/g, '');
  const hasStyles = selectedStyles.length > 0;
  const hasValidName = guestName.trim().length >= 2;
  const hasValidPhone = cleanPhoneDigits.length >= 7;
  const hasValidDate = Boolean(selectedDayObj && !selectedDayObj.isClosed);
  const hasValidTime = Boolean(selectedTime);

  const isFormComplete =
    hasStyles && hasValidName && hasValidPhone && hasValidDate && hasValidTime;

  const formattedWhatsAppMessage = useMemo(() => {
    const styleLines =
      selectedStyles.length > 0
        ? selectedStyles
            .map((s) => `• ${s.name} (${s.durationMin} min — ${formatNaira(s.priceNgn)})`)
            .join('\n')
        : '• [Please pick at least one style]';

    const lines = [
      `Hi Zuri & Crown! I’d like to book an appointment (${bookingRef}):`,
      ``,
      `Styles:`,
      styleLines,
      ``,
      `Estimated Time: ${totalDuration} min`,
      `Estimated Total: ${formatNaira(totalPriceNgn)}`,
      `Hair Option: ${hairSource}`,
      `Stylist: ${selectedSpecialist.name}`,
      `Date: ${selectedDayObj ? selectedDayObj.fullLabel : 'Choose preferred day'}`,
      `Time: ${selectedTime || 'Not selected'}`,
      ``,
      `Name: ${guestName.trim() || '[Your Name]'}`,
      `WhatsApp: ${guestPhone.trim() || '[Your Number]'}`,
      `Visit: ${visitType}`,
    ];

    if (notes.trim()) {
      lines.push(`Extra Notes: ${notes.trim()}`);
    }

    lines.push(``, `Let me know once my seat at Victoria Island is confirmed. Thanks!`);
    return lines.join('\n');
  }, [
    bookingRef,
    guestName,
    guestPhone,
    hairSource,
    notes,
    selectedDayObj,
    selectedSpecialist.name,
    selectedStyles,
    selectedTime,
    totalDuration,
    totalPriceNgn,
    visitType,
  ]);

  const whatsappUrl = `https://wa.me/${SALON_CONFIG.whatsappNumberE164}?text=${encodeURIComponent(
    formattedWhatsAppMessage
  )}`;

  const handleIncompleteAttempt = () => {
    setShowValidationErrors(true);
    if (!hasValidName && nameInputRef.current) {
      nameInputRef.current.focus();
      return;
    }
    if (!hasValidPhone && phoneInputRef.current) {
      phoneInputRef.current.focus();
    }
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(formattedWhatsAppMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const quickAddStyles = useMemo(
    () =>
      SALON_STYLES.filter((s) =>
        ['boho-knotless', 'hd-frontal-melt', 'glass-silk-press', 'wig-revamp', 'mens-stitch'].includes(
          s.id
        )
      ),
    []
  );

  return (
    <section id="reserve" className="py-14 sm:py-20 bg-[#FBF9FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl pb-8 border-b border-[#E8DFE4]">
          <p className="text-xs sm:text-sm font-semibold text-[#9E2A5B]">Instant Booking</p>
          <h2
            className="font-display font-bold text-[#23141E] mt-2 tracking-[-0.02em] leading-[1.08]"
            style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.85rem)', textWrap: 'balance' }}
          >
            Send Your Booking Straight to WhatsApp
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5C4954] leading-relaxed">
            Pick your date, time, and details below—then tap once to open a ready-to-send message
            in WhatsApp ({SALON_CONFIG.whatsappDisplay}).
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Friendly 4-Step Builder */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 01: Your Styles */}
            <div className="bg-white border border-[#E8DFE4] rounded-2xl p-5 sm:p-7">
              <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#F2EAEF]">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#23141E]">
                  1. Your Chosen Styles
                </h3>
                <span className="text-xs sm:text-sm font-medium text-[#9E2A5B] tabular-nums">
                  {selectedStyles.length} picked · {totalDuration} min
                </span>
              </div>

              {selectedStyles.length > 0 ? (
                <ul className="mt-4 divide-y divide-[#F2EAEF]">
                  {selectedStyles.map((item) => (
                    <li
                      key={item.id}
                      className="py-3.5 flex items-center justify-between gap-4 min-h-[52px]"
                    >
                      <div className="min-w-0">
                        <p className="text-sm sm:text-base font-semibold text-[#23141E] truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#6B5662] tabular-nums mt-0.5">
                          {item.durationMin} min · {formatNaira(item.priceNgn)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleStyle(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-[#E8DFE4] text-[#6B5662] hover:text-[#23141E] hover:border-[#9E2A5B] transition-colors cursor-pointer shrink-0"
                      >
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-4 p-4 rounded-xl bg-[#FAF5F7] border border-[#E8DFE4]">
                  <p className="text-sm text-[#5C4954]">
                    Nothing picked yet! Tap a popular style below or scroll up to the full list.
                  </p>
                </div>
              )}

              <div className="mt-5 pt-4 border-t border-[#F2EAEF]">
                <p className="text-xs font-semibold text-[#6B5662] mb-3">Quick Add Popular Looks</p>
                <div className="flex flex-wrap gap-2">
                  {quickAddStyles.map((item) => {
                    const active = selectedStyleIds.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onToggleStyle(item.id)}
                        aria-pressed={active}
                        className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#9E2A5B] text-white'
                            : 'bg-[#FAF5F7] text-[#23141E] border border-[#E8DFE4] hover:border-[#9E2A5B]'
                        }`}
                      >
                        {active ? (
                          <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        ) : (
                          <Plus className="w-3.5 h-3.5 text-[#9E2A5B] shrink-0" aria-hidden="true" />
                        )}
                        <span className="truncate max-w-[230px]">
                          {item.name} ({formatNaira(item.priceNgn)})
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {showValidationErrors && !hasStyles && (
                <p role="alert" className="mt-3 text-xs sm:text-sm font-semibold text-[#B91C1C]">
                  Please pick at least one style before sending your WhatsApp booking.
                </p>
              )}
            </div>

            {/* Step 02: Pick Your Stylist */}
            <div className="bg-white border border-[#E8DFE4] rounded-2xl p-5 sm:p-7">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#23141E] pb-4 border-b border-[#F2EAEF]">
                2. Who Should Style You?
              </h3>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {SPECIALISTS.map((spec) => {
                  const active = selectedSpecialistId === spec.id;
                  return (
                    <button
                      key={spec.id}
                      type="button"
                      onClick={() => onSelectSpecialist(spec.id)}
                      aria-pressed={active}
                      className={`min-h-[72px] p-4 rounded-xl text-left border transition-colors duration-150 cursor-pointer flex flex-col justify-between ${
                        active
                          ? 'bg-[#23141E] text-white border-[#23141E]'
                          : 'bg-[#FAF5F7] text-[#23141E] border-[#E8DFE4] hover:border-[#9E2A5B]'
                      }`}
                    >
                      <span className="text-sm font-semibold leading-snug">{spec.name}</span>
                      <span
                        className={`text-xs mt-1.5 ${
                          active ? 'text-[#F0A6C4]' : 'text-[#6B5662]'
                        }`}
                      >
                        {spec.role}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 03: Date & Time */}
            <div className="bg-white border border-[#E8DFE4] rounded-2xl p-5 sm:p-7">
              <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#F2EAEF]">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#23141E]">
                  3. Day &amp; Time
                </h3>
                <span className="text-xs text-[#6B5662]">Closed Mondays</span>
              </div>

              <div className="mt-4">
                <p className="text-xs font-semibold text-[#6B5662] mb-2.5">Swipe to pick a day</p>
                <div
                  role="radiogroup"
                  aria-label="Appointment date"
                  className="flex items-stretch gap-2.5 overflow-x-auto no-scrollbar snap-x pb-1 min-h-[80px]"
                >
                  {days.map((day) => {
                    const isSelected = selectedDateIso === day.iso;
                    return (
                      <button
                        key={day.iso}
                        type="button"
                        disabled={day.isClosed}
                        aria-disabled={day.isClosed}
                        aria-checked={isSelected}
                        role="radio"
                        onClick={() => !day.isClosed && setSelectedDateIso(day.iso)}
                        className={`snap-start min-w-[74px] min-h-[76px] px-3 py-2.5 rounded-xl border flex flex-col items-center justify-center transition-colors duration-150 shrink-0 ${
                          day.isClosed
                            ? 'bg-[#F3EEF1] border-[#EAE1E6] text-[#9A8A93] cursor-not-allowed'
                            : isSelected
                            ? 'bg-[#9E2A5B] border-[#9E2A5B] text-white cursor-pointer'
                            : 'bg-[#FAF5F7] border-[#E8DFE4] text-[#23141E] hover:border-[#9E2A5B] cursor-pointer'
                        }`}
                      >
                        <span className="text-[11px] font-medium">{day.dayShort}</span>
                        <span className="text-lg font-bold tabular-nums mt-0.5">{day.dateNum}</span>
                        <span className="text-[11px] opacity-85">
                          {day.isClosed ? 'Closed' : day.monthShort}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold text-[#6B5662] mb-2.5">What time works best?</p>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-2.5">
                  {TIME_SLOTS.map((slot) => {
                    const active = selectedTime === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedTime(slot)}
                        className={`min-h-[44px] px-3 py-2 rounded-xl text-sm font-semibold tabular-nums border transition-colors duration-150 cursor-pointer ${
                          active
                            ? 'bg-[#23141E] text-white border-[#23141E]'
                            : 'bg-[#FAF5F7] text-[#23141E] border-[#E8DFE4] hover:border-[#9E2A5B]'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Step 04: About You (16px zoom-safe inputs) */}
            <div className="bg-white border border-[#E8DFE4] rounded-2xl p-5 sm:p-7">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#23141E] pb-4 border-b border-[#F2EAEF]">
                4. Your Details
              </h3>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="guest-name"
                    className="block text-xs sm:text-sm font-semibold text-[#23141E] mb-1.5"
                  >
                    Your Name <span className="text-[#9E2A5B]">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="guest-name"
                    type="text"
                    autoComplete="name"
                    value={guestName}
                    onChange={(e) => {
                      setGuestName(e.target.value);
                      setDispatched(false);
                    }}
                    placeholder="e.g. Tolu Adeyinka"
                    className="w-full min-h-[48px] px-3.5 py-2.5 text-base bg-[#FAF5F7] text-[#23141E] placeholder:text-[#9A8A93] border border-[#E0D4DB] rounded-xl focus:border-[#9E2A5B] focus:outline-none"
                  />
                  {showValidationErrors && !hasValidName && (
                    <p role="alert" className="mt-1.5 text-xs text-[#B91C1C]">
                      Please enter your name (at least 2 letters).
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="guest-phone"
                    className="block text-xs sm:text-sm font-semibold text-[#23141E] mb-1.5"
                  >
                    WhatsApp Number <span className="text-[#9E2A5B]">*</span>
                  </label>
                  <input
                    ref={phoneInputRef}
                    id="guest-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={guestPhone}
                    onChange={(e) => {
                      setGuestPhone(e.target.value);
                      setDispatched(false);
                    }}
                    placeholder="e.g. +234 803 123 4567"
                    className="w-full min-h-[48px] px-3.5 py-2.5 text-base bg-[#FAF5F7] text-[#23141E] placeholder:text-[#9A8A93] border border-[#E0D4DB] rounded-xl focus:border-[#9E2A5B] focus:outline-none tabular-nums"
                  />
                  {showValidationErrors && !hasValidPhone && (
                    <p role="alert" className="mt-1.5 text-xs text-[#B91C1C]">
                      Please enter your mobile number so we can reply on WhatsApp.
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="block text-xs sm:text-sm font-semibold text-[#23141E] mb-2">
                    Hair / Extensions
                  </span>
                  <div className="flex flex-col gap-2">
                    {HAIR_OPTIONS.map((opt) => {
                      const active = hairSource === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setHairSource(opt)}
                          aria-pressed={active}
                          className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium text-left border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#9E2A5B] text-white border-[#9E2A5B]'
                              : 'bg-[#FAF5F7] text-[#23141E] border-[#E8DFE4] hover:border-[#9E2A5B]'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="block text-xs sm:text-sm font-semibold text-[#23141E] mb-2">
                    Visited Us Before?
                  </span>
                  <div className="inline-flex p-1 bg-[#F2EAEF] rounded-xl w-full">
                    {(['First Visit', 'Returning Guest'] as const).map((status) => {
                      const active = visitType === status;
                      return (
                        <button
                          key={status}
                          type="button"
                          onClick={() => setVisitType(status)}
                          aria-pressed={active}
                          className={`flex-1 min-h-[40px] px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#23141E] text-white'
                              : 'text-[#5C4954] hover:text-[#23141E]'
                          }`}
                        >
                          {status}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-4">
                    <label
                      htmlFor="guest-notes"
                      className="block text-xs sm:text-sm font-semibold text-[#23141E] mb-1.5"
                    >
                      Any Extra Notes?
                    </label>
                    <textarea
                      id="guest-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. Waist length, natural colour #1B, or dropping my wig off a day early..."
                      className="w-full px-3.5 py-2.5 text-base bg-[#FAF5F7] text-[#23141E] placeholder:text-[#9A8A93] border border-[#E0D4DB] rounded-xl focus:border-[#9E2A5B] focus:outline-none resize-y"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Live WhatsApp Message Preview */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-[#23141E] text-[#FAF5F7] rounded-3xl p-6 sm:p-7">
              <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#3D2535]">
                <div>
                  <p className="text-xs font-medium text-[#F0A6C4]">Live Preview</p>
                  <h3 className="font-display text-2xl font-bold mt-1">Your WhatsApp Message</h3>
                </div>
                <span className="text-xs text-[#D7C6CF] tabular-nums">{bookingRef}</span>
              </div>

              <div className="mt-5 p-4 rounded-2xl bg-[#2E1B28] border border-[#452A3C] text-xs sm:text-sm text-[#FAF5F7] leading-relaxed whitespace-pre-line tabular-nums max-h-[320px] overflow-y-auto">
                {formattedWhatsAppMessage}
              </div>

              <div className="mt-5 pt-4 border-t border-[#3D2535] flex items-baseline justify-between gap-4">
                <span className="text-sm text-[#D7C6CF]">Estimated Total</span>
                <div className="text-right tabular-nums">
                  <span className="font-display text-3xl font-bold text-[#F0A6C4]">
                    {formatNaira(totalPriceNgn)}
                  </span>
                  <span className="block text-xs text-[#D7C6CF]">{totalDuration} mins total</span>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {isFormComplete ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setDispatched(true)}
                    className="w-full min-h-[52px] px-5 py-3 bg-[#15803D] hover:bg-[#166534] text-white text-sm sm:text-base font-semibold rounded-xl inline-flex items-center justify-center gap-2.5 transition-colors duration-150"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>Send Booking on WhatsApp</span>
                    <ExternalLink className="w-4 h-4 opacity-85 shrink-0" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={handleIncompleteAttempt}
                    className="w-full min-h-[52px] px-5 py-3 bg-[#9E2A5B] hover:bg-[#821F48] text-white text-sm sm:text-base font-semibold rounded-xl inline-flex items-center justify-center gap-2.5 transition-colors duration-150 cursor-pointer"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>Add Name &amp; Number to Book</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="w-full min-h-[44px] px-4 py-2.5 bg-transparent hover:bg-[#2E1B28] text-[#FAF5F7] border border-[#452A3C] text-xs sm:text-sm font-medium rounded-xl inline-flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#F0A6C4]" aria-hidden="true" />
                      <span>Copied! Ready to paste</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy Message Instead</span>
                    </>
                  )}
                </button>
              </div>

              {dispatched && (
                <div
                  role="status"
                  className="mt-4 p-3.5 rounded-xl bg-[#163122] border border-[#2B593F] text-xs sm:text-sm text-[#DCFCE7] leading-relaxed"
                >
                  WhatsApp opened with your booking (<span className="tabular-nums font-semibold">{bookingRef}</span>).
                  Hit send in WhatsApp and our Victoria Island desk will confirm right away.
                </div>
              )}

              <p className="mt-4 text-xs text-[#C6B1BC] leading-relaxed">
                No card payment needed online—your message goes straight to our WhatsApp desk (
                <a
                  href={`https://wa.me/${SALON_CONFIG.whatsappNumberE164}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tabular-nums text-[#F0A6C4] underline underline-offset-2 hover:text-white transition-colors"
                >
                  {SALON_CONFIG.whatsappDisplay}
                </a>
                ).
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
