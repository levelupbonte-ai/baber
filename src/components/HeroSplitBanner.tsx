import { useState } from 'react';
import { SHOP_INFO } from '../data/barbers';

interface HeroSplitBannerProps {
  onShowBarbers: () => void;
  onShowStyles: () => void;
}

export function HeroSplitBanner({
  onShowBarbers,
  onShowStyles,
}: HeroSplitBannerProps) {
  const [leftFailed, setLeftFailed] = useState(false);
  const [rightFailed, setRightFailed] = useState(false);

  return (
    <section
      aria-label="Featured studio banner"
      className="relative w-full bg-black overflow-hidden"
    >
      {/* Desktop Split 50/50 Layout (720px height matching live site) */}
      <div className="hidden md:grid md:grid-cols-2 h-[640px] lg:h-[720px] w-full">
        <div className="relative w-full h-full bg-neutral-950 overflow-hidden">
          {!leftFailed ? (
            <img
              src={SHOP_INFO.images.stations}
              alt="ESSNTL Barbers cutting stations with matte black chairs and concrete walls"
              referrerPolicy="no-referrer"
              onError={() => setLeftFailed(true)}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-neutral-900 to-black flex items-center justify-center p-8 text-white/40 text-sm tracking-widest uppercase">
              ESSNTL Studio Floor
            </div>
          )}
        </div>

        <div className="relative w-full h-full bg-neutral-950 overflow-hidden">
          {!rightFailed ? (
            <img
              src={SHOP_INFO.images.collector}
              alt="ESSNTL Barbers chrome collector bear sculpture and streetwear design books"
              referrerPolicy="no-referrer"
              onError={() => setRightFailed(true)}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-bl from-neutral-900 to-black flex items-center justify-center p-8 text-white/40 text-sm tracking-widest uppercase">
              ESSNTL Studio Gallery
            </div>
          )}
        </div>

        {/* Desktop Centered Solid Black Overlay Card */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-6">
          <div className="pointer-events-auto bg-black w-full max-w-[510px] px-10 py-10 flex flex-col items-center justify-center text-center">
            <p className="font-heading text-[16px] leading-[1.8] tracking-[0.04em] text-white/75 font-normal max-w-[430px]">
              {SHOP_INFO.heroHeadline}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onShowBarbers}
                className="inline-flex items-center justify-center bg-white text-black text-[14px] font-normal tracking-[0.08em] px-8 py-3 hover:bg-white/90 active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                OUR BARBERS
              </button>
              <button
                type="button"
                onClick={onShowStyles}
                className="inline-flex items-center justify-center border border-white/35 bg-black text-white text-[14px] font-normal tracking-[0.08em] px-7 py-3 hover:border-white active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                HAIRSTYLES
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Stacked Layout matching mobile reference */}
      <div className="flex flex-col md:hidden w-full">
        <div className="relative w-full h-[420px] bg-neutral-950 overflow-hidden">
          {!leftFailed ? (
            <img
              src={SHOP_INFO.images.stations}
              alt="ESSNTL Barbers cutting stations with matte black chairs and concrete walls"
              referrerPolicy="no-referrer"
              onError={() => setLeftFailed(true)}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full bg-neutral-950" />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/45 to-black/35 flex flex-col items-center justify-center px-6 text-center">
            <p className="font-heading text-[15px] leading-[1.7] tracking-[0.05em] text-white font-normal max-w-[320px] [text-wrap:balance] drop-shadow-sm">
              {SHOP_INFO.heroHeadline}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onShowBarbers}
                className="inline-flex items-center justify-center bg-white text-black text-[13.5px] font-normal tracking-[0.1em] px-7 py-3.5 hover:bg-white/90 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                OUR BARBERS
              </button>
              <button
                type="button"
                onClick={onShowStyles}
                className="inline-flex items-center justify-center border border-white/50 bg-black/60 text-white text-[13.5px] font-normal tracking-[0.1em] px-6 py-3.5 hover:border-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                HAIRSTYLES
              </button>
            </div>
          </div>
        </div>

        <div className="relative w-full h-[390px] bg-neutral-950 overflow-hidden">
          {!rightFailed ? (
            <img
              src={SHOP_INFO.images.collector}
              alt="ESSNTL Barbers chrome collector bear sculpture and streetwear design books"
              referrerPolicy="no-referrer"
              onError={() => setRightFailed(true)}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full bg-neutral-950" />
          )}
        </div>
      </div>
    </section>
  );
}
