import { Menu, Search, ShoppingBag, User } from 'lucide-react';
import { EssntlLogo } from './EssntlLogo';

export type AppView =
  | 'home'
  | 'cart'
  | 'collection'
  | 'account'
  | 'booking'
  | 'style-detail'
  | 'search'
  | 'studio';

interface HeaderProps {
  currentView: AppView;
  cartCount: number;
  appointmentCount: number;
  onNavigate: (view: AppView) => void;
  onOpenSearch: () => void;
  onOpenMobileMenu: () => void;
}

export function Header({
  currentView,
  cartCount,
  appointmentCount,
  onNavigate,
  onOpenSearch,
  onOpenMobileMenu,
}: HeaderProps) {
  const logoButton = (
    <button
      type="button"
      onClick={() => onNavigate('home')}
      aria-label="ESSNTL BARBERS Home"
      className="cursor-pointer transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
    >
      <EssntlLogo />
    </button>
  );

  return (
    <header className="w-full bg-black border-b border-white/[0.08]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14 py-4 lg:py-5">
        <div className="grid grid-cols-3 items-center">
          {/* Left Zone: Menu + Search */}
          <div className="flex items-center justify-start gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onOpenMobileMenu}
              aria-label="Open menu"
              className="inline-flex items-center justify-center w-11 h-11 lg:w-10 lg:h-10 -ml-2 text-white/85 hover:text-white transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search barbers and services"
              className="hidden lg:inline-flex items-center justify-center w-10 h-10 text-white/85 hover:text-white transition-colors cursor-pointer"
            >
              <Search className="w-[19px] h-[19px]" strokeWidth={1.5} />
            </button>
          </div>

          {/* Center Zone: ESSNTL BARBERS Wordmark */}
          <div className="flex items-center justify-center">
            {currentView === 'home' ? (
              <h1 className="m-0 flex items-center justify-center">{logoButton}</h1>
            ) : (
              logoButton
            )}
          </div>

          {/* Right Zone: Mobile Search + Desktop Account + Cart */}
          <div className="flex items-center justify-end gap-2 sm:gap-4">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search barbers and services"
              className="inline-flex lg:hidden items-center justify-center w-11 h-11 text-white/85 hover:text-white transition-colors cursor-pointer"
            >
              <Search className="w-[19px] h-[19px]" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('account')}
              aria-label={
                appointmentCount > 0
                  ? `Account (${appointmentCount} appointments)`
                  : 'Log in'
              }
              className={`hidden lg:inline-flex relative items-center justify-center w-10 h-10 transition-colors cursor-pointer ${
                currentView === 'account'
                  ? 'text-white'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              <User className="w-[19px] h-[19px]" strokeWidth={1.5} />
              {appointmentCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-white text-black text-[10px] font-semibold flex items-center justify-center tabular-nums">
                  {appointmentCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => onNavigate('cart')}
              aria-label={cartCount > 0 ? `Cart (${cartCount} items)` : 'Cart'}
              className={`relative inline-flex items-center justify-center w-11 h-11 lg:w-10 lg:h-10 -mr-2 transition-colors cursor-pointer ${
                currentView === 'cart'
                  ? 'text-white'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              <ShoppingBag className="w-[19px] h-[19px]" strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 lg:-top-0.5 lg:-right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-white text-black text-[10px] font-semibold flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
