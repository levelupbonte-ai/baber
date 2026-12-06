import { useEffect } from 'react';
import { Instagram, ShoppingBag, User, X } from 'lucide-react';
import { BARBERS, SHOP_INFO, type Barber } from '../data/barbers';
import type { AppView } from './Header';

interface MobileMenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectBarber: (barber: Barber) => void;
  onNavigate: (view: AppView) => void;
  onOpenInstagram: () => void;
}

export function MobileMenuDrawer({
  isOpen,
  onClose,
  onSelectBarber,
  onNavigate,
  onOpenInstagram,
}: MobileMenuDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
      className="fixed inset-0 z-50 flex bg-black/75"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[340px] h-full bg-black border-r border-white/15 flex flex-col justify-between overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08]">
          <span className="text-[12px] tracking-[0.14em] text-white/60 uppercase">
            Book a Barber
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="inline-flex items-center justify-center w-11 h-11 -mr-2 text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        <nav
          aria-label="Mobile barber roster"
          className="flex-1 overflow-y-auto py-3"
        >
          <ul className="list-none m-0 p-0">
            {BARBERS.map((barber) => (
              <li key={barber.id}>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectBarber(barber);
                  }}
                  className="w-full px-6 py-3 text-left text-[15px] tracking-[0.04em] text-white/85 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
                >
                  {barber.displayLabel}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-t border-white/[0.08] bg-neutral-950 px-6 py-5 space-y-4">
          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigate('collection');
            }}
            className="w-full flex items-center gap-3 text-[14px] tracking-[0.04em] text-white/85 hover:text-white transition-colors cursor-pointer py-1"
          >
            <ShoppingBag className="w-4 h-4" strokeWidth={1.5} />
            <span>Products</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigate('account');
            }}
            className="w-full flex items-center gap-3 text-[14px] tracking-[0.04em] text-white/85 hover:text-white transition-colors cursor-pointer py-1"
          >
            <User className="w-4 h-4" strokeWidth={1.5} />
            <span>Log in</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenInstagram();
            }}
            className="w-full flex items-center gap-3 text-[14px] tracking-[0.04em] text-white/75 hover:text-white transition-colors cursor-pointer py-1"
          >
            <Instagram className="w-4 h-4" strokeWidth={1.5} />
            <span>{SHOP_INFO.instagramHandle}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
