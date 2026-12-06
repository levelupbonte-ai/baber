import { useState } from 'react';
import { SHOP_INFO } from '../data/barbers';

export function LoungeBanner() {
  const [failed, setFailed] = useState(false);

  return (
    <section
      aria-label="ESSNTL Barbers waiting lounge"
      className="relative w-full h-[360px] sm:h-[540px] lg:h-[720px] bg-black overflow-hidden"
    >
      {!failed ? (
        <img
          src={SHOP_INFO.images.lounge}
          alt="ESSNTL Barbers waiting lounge with black velvet modular sofa, leather chairs, abstract rug, and concrete plaster walls"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover object-center"
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-b from-neutral-950 to-black flex items-center justify-center text-white/40 text-sm tracking-widest uppercase">
          ESSNTL Barbers Lounge — San Diego
        </div>
      )}
    </section>
  );
}
