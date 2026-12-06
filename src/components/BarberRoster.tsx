import { ArrowUpRight, MapPin } from 'lucide-react';
import { BARBERS, SHOP_INFO, type Barber } from '../data/barbers';

interface BarberRosterProps {
  onSelectBarber: (barber: Barber) => void;
  selectedServiceName?: string | null;
}

export function BarberRoster({
  onSelectBarber,
  selectedServiceName,
}: BarberRosterProps) {
  return (
    <section
      id="barbers-roster"
      aria-labelledby="barbers-roster-heading"
      className="w-full bg-black border-t border-white/[0.08] py-16 sm:py-24 px-5 sm:px-10 lg:px-14 scroll-mt-4"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8">
          <div>
            <p className="text-[11px] tracking-[0.14em] text-white/50 uppercase">
              The Roster · {BARBERS.length} Barbers
            </p>
            <h2
              id="barbers-roster-heading"
              className="mt-2 font-heading text-[28px] sm:text-[34px] font-normal tracking-[0.04em] text-white"
            >
              {selectedServiceName
                ? `Choose Your Barber — ${selectedServiceName}`
                : 'Our Barbers'}
            </h2>
          </div>

          <p className="text-[11.5px] tracking-[0.1em] text-white/55 uppercase">
            Sun &amp; Mon 10AM – 6PM · Tue – Sat 10AM – 9PM
          </p>
        </div>

        {/* Hairline 1px Editorial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/10">
          {BARBERS.map((barber) => (
            <button
              key={barber.id}
              type="button"
              onClick={() => onSelectBarber(barber)}
              className="group border-r border-b border-white/10 bg-black p-6 sm:p-7 text-left hover:bg-white/[0.04] transition-colors cursor-pointer flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    {barber.photoUrl && (
                      <div className="w-12 h-12 shrink-0 border border-white/15 bg-neutral-950 overflow-hidden">
                        <img
                          src={barber.photoUrl}
                          alt={`${barber.name} (${barber.handle})`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    )}

                    <div className="min-w-0">
                      <h3 className="font-heading text-[18px] font-normal tracking-[0.08em] text-white truncate">
                        {barber.name}
                      </h3>
                      <p className="mt-0.5 text-[13px] tracking-[0.03em] text-white/55 truncate">
                        {barber.handle}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1 text-[11px] tracking-[0.12em] uppercase text-white/45 group-hover:text-white transition-colors shrink-0 pt-1">
                    Book
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </span>
                </div>

                <p className="mt-4 text-[13.5px] leading-relaxed text-white/70">
                  {barber.specialty}
                </p>
              </div>

              <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2 text-[12px] text-white/45 tabular-nums">
                <span>{barber.availability}</span>
                <span className="text-[11px] tracking-[0.08em] uppercase text-white/40 group-hover:text-white/75 transition-colors">
                  {barber.platform}
                </span>
              </div>
            </button>
          ))}

          {/* Walk-in & Studio Location Filler Cell to keep hairline grid symmetrical */}
          <div className="border-r border-b border-white/10 bg-neutral-950/60 p-6 sm:p-7 flex flex-col justify-between gap-5 lg:col-span-2">
            <div>
              <p className="text-[11px] tracking-[0.14em] text-white/50 uppercase">
                Walk-Ins Always Welcome
              </p>
              <h3 className="mt-2 font-heading text-[18px] sm:text-[20px] font-normal tracking-[0.04em] text-white">
                {SHOP_INFO.brand} — San Diego
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-white/65 max-w-[540px]">
                Select any barber to book an appointment directly, or stop by the shop during studio hours for walk-in availability.
              </p>
            </div>

            <div className="pt-3 border-t border-white/[0.06] flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-white/60">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-white/45" strokeWidth={1.5} />
                {SHOP_INFO.address}
              </span>
              <span className="tabular-nums text-white/45">{SHOP_INFO.phone}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
