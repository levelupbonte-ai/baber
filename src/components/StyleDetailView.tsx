import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import {
  BARBERS,
  SHOP_INFO,
  type Barber,
  type HairstyleReel,
} from '../data/barbers';

interface StyleDetailViewProps {
  reel: HairstyleReel;
  onBack: () => void;
  onSelectBarberForStyle: (barber: Barber, serviceId: string, styleTitle: string) => void;
}

export function StyleDetailView({
  reel,
  onBack,
  onSelectBarberForStyle,
}: StyleDetailViewProps) {
  return (
    <section className="mx-auto max-w-[1280px] px-5 sm:px-10 py-12 sm:py-16">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-[12px] tracking-[0.1em] uppercase text-white/60 hover:text-white transition-colors cursor-pointer mb-8"
      >
        <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
        Back to Hairstyles
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Clean Unobstructed Video Frame */}
        <div className="lg:col-span-5 border border-white/15 bg-neutral-950 overflow-hidden">
          <div className="aspect-[9/14] w-full bg-black">
            <video
              src={reel.videoUrl}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        {/* Editorial Details & Barber Selection */}
        <div className="lg:col-span-7 space-y-8">
          <div className="border-b border-white/15 pb-8">
            <p className="text-[11px] tracking-[0.14em] uppercase text-white/50 tabular-nums">
              {reel.number} · {reel.category} · {reel.duration} · ${reel.price}
            </p>
            <h1 className="mt-2 font-heading text-[32px] sm:text-[44px] font-normal tracking-[0.03em] text-white">
              {reel.title}
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-white/75 max-w-[580px]">
              {reel.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-b border-white/15 pb-8 text-[13.5px]">
            <div>
              <p className="text-[11px] tracking-[0.12em] uppercase text-white/45">
                Technique
              </p>
              <p className="mt-2 text-white/85 leading-relaxed">{reel.technique}</p>
            </div>
            <div>
              <p className="text-[11px] tracking-[0.12em] uppercase text-white/45">
                Studio Details
              </p>
              <p className="mt-2 text-white/85">{reel.barberTag}</p>
              <p className="mt-1 text-white/55">{SHOP_INFO.address}</p>
            </div>
          </div>

          <div>
            <p className="text-[11px] tracking-[0.14em] uppercase text-white/50 mb-4">
              Choose A Barber To Book This Style
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {BARBERS.map((barber) => (
                <button
                  key={barber.id}
                  type="button"
                  onClick={() =>
                    onSelectBarberForStyle(barber, reel.serviceId, reel.title)
                  }
                  className="group border border-white/15 bg-black p-4 text-left hover:border-white hover:bg-white/[0.04] transition-colors cursor-pointer flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="font-heading text-[16px] tracking-[0.06em] text-white">
                      {barber.name}
                    </div>
                    <div className="text-[12.5px] text-white/55 truncate">
                      {barber.handle} · {barber.platform}
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-white/45 group-hover:text-white shrink-0"
                    strokeWidth={1.5}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
