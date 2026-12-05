import { SPECIALISTS, STUDIO_METRICS, TESTIMONIALS } from '../data/salonData';
import { ResilientImage } from './ResilientImage';

interface SpecialistsSectionProps {
  selectedSpecialistId: string;
  onSelectSpecialist: (id: string) => void;
}

export function SpecialistsSection({
  selectedSpecialistId,
  onSelectSpecialist,
}: SpecialistsSectionProps) {
  const featuredSpecialists = SPECIALISTS.filter((s) => Boolean(s.image));

  return (
    <section id="specialists" className="py-14 sm:py-20 bg-[#F5EFF3] border-b border-[#E8DFE4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl pb-8 border-b border-[#E4D8DF]">
          <p className="text-xs sm:text-sm font-semibold text-[#9E2A5B]">Meet Your Stylists</p>
          <h2
            className="font-display font-bold text-[#23141E] mt-2 tracking-[-0.02em] leading-[1.08]"
            style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.85rem)', textWrap: 'balance' }}
          >
            Friendly Hands, Serious Skill
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5C4954] leading-relaxed">
            Good music, cold drinks, zero waiting around, and stylists who listen properly before
            touching your edges.
          </p>
        </div>

        {/* 2-Column Stylist Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {featuredSpecialists.map((stylist) => {
            const isSelected = selectedSpecialistId === stylist.id;
            return (
              <article
                key={stylist.id}
                className="bg-white border border-[#E8DFE4] rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[3/4] sm:aspect-[4/4] w-full bg-[#EFE6EB] overflow-hidden">
                    <ResilientImage
                      src={stylist.image}
                      alt={stylist.imageAlt || stylist.name}
                      fallbackLabel={stylist.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B5662]">
                      <span className="font-semibold text-[#9E2A5B]">{stylist.role}</span>
                      <span aria-hidden="true">·</span>
                      <span>{stylist.yearsExperience}</span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#23141E] mt-2">
                      {stylist.name}
                    </h3>

                    <p className="text-sm font-semibold text-[#23141E] mt-1">{stylist.specialty}</p>
                    <p className="text-sm text-[#5C4954] mt-3 leading-relaxed">{stylist.bio}</p>
                  </div>
                </div>

                <div className="px-6 pb-6 sm:px-7 sm:pb-7">
                  <button
                    type="button"
                    onClick={() => onSelectSpecialist(stylist.id)}
                    className={`w-full min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors duration-150 cursor-pointer ${
                      isSelected
                        ? 'bg-[#9E2A5B] text-white'
                        : 'bg-[#23141E] text-white hover:bg-[#3A2232]'
                    }`}
                  >
                    {isSelected
                      ? `Booked with ${stylist.name.split(' ')[0]}`
                      : `Book with ${stylist.name.split(' ')[0]}`}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Lagos Client Proof & Reviews */}
        <div className="mt-14 pt-12 border-t border-[#E4D8DF]">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pb-10 border-b border-[#E4D8DF]">
            {STUDIO_METRICS.map((metric) => (
              <div key={metric.label} className="min-w-0">
                <p className="font-display text-3xl sm:text-4xl font-bold text-[#9E2A5B] tabular-nums">
                  {metric.value}
                </p>
                <p className="text-sm font-semibold text-[#23141E] mt-1.5">{metric.label}</p>
                <p className="text-xs text-[#6B5662] mt-0.5">{metric.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {TESTIMONIALS.map((note) => (
              <blockquote
                key={note.id}
                className="bg-white border border-[#E8DFE4] rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
              >
                <p className="text-sm sm:text-base text-[#23141E] leading-relaxed">
                  “{note.quote}”
                </p>
                <footer className="mt-5 pt-4 border-t border-[#F2EAEF]">
                  <p className="text-sm font-semibold text-[#9E2A5B]">{note.clientName}</p>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B5662] mt-0.5">
                    <span>{note.clientContext}</span>
                    <span aria-hidden="true">·</span>
                    <span>{note.styleName}</span>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
