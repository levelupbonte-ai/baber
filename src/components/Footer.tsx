import { SHOP_INFO } from '../data/barbers';
import type { AppView } from './Header';

interface FooterProps {
  onNavigate: (view: AppView) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="w-full bg-black border-t border-white/[0.08] py-9 px-6">
      <div className="mx-auto max-w-[1440px] flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[11px] tracking-[0.04em] text-white/55">
        <span>© 2026,</span>
        <button
          type="button"
          onClick={() => {
            onNavigate('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="text-white/75 hover:text-white hover:underline underline-offset-4 transition-colors cursor-pointer"
        >
          {SHOP_INFO.brand}
        </button>
        <span aria-hidden="true" className="text-white/30">
          ·
        </span>
        <span>5969 El Cajon Blvd, San Diego, CA 92115</span>
      </div>
    </footer>
  );
}
