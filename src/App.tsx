import { useEffect, useState } from 'react';
import { AccountView } from './components/AccountView';
import { BarberRoster } from './components/BarberRoster';
import { BookingView } from './components/BookingView';
import { CartView } from './components/CartView';
import { CollectionView } from './components/CollectionView';
import { Footer } from './components/Footer';
import { HairstylesShowcase } from './components/HairstylesShowcase';
import { Header, type AppView } from './components/Header';
import { HeroSplitBanner } from './components/HeroSplitBanner';
import { InstagramFeedSection } from './components/InstagramFeedSection';
import { LoungeBanner } from './components/LoungeBanner';
import { MobileMenuDrawer } from './components/MobileMenuDrawer';
import { SearchView } from './components/SearchView';
import { StudioView } from './components/StudioView';
import { StyleDetailView } from './components/StyleDetailView';
import type { Barber, HairstyleReel, ShopProduct } from './data/barbers';
import {
  calculateCartTotals,
  type BookingRecord,
  type CartItem,
} from './utils/bookingLogic';

const STORAGE_KEYS = {
  appointments: 'essntl_barbers_appointments_v1',
  cart: 'essntl_barbers_cart_v1',
  userEmail: 'essntl_barbers_user_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [selectedBarber, setSelectedBarber] = useState<Barber | null>(null);
  const [selectedReel, setSelectedReel] = useState<HairstyleReel | null>(null);
  const [preferredStyle, setPreferredStyle] = useState<{
    serviceId: string;
    title: string;
  } | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [appointments, setAppointments] = useState<BookingRecord[]>(() =>
    readStorage<BookingRecord[]>(STORAGE_KEYS.appointments, []),
  );
  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(STORAGE_KEYS.cart, []),
  );
  const [userEmail, setUserEmail] = useState<string | null>(() =>
    readStorage<string | null>(STORAGE_KEYS.userEmail, null),
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.appointments,
        JSON.stringify(appointments),
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [appointments]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.userEmail,
        JSON.stringify(userEmail),
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [userEmail]);

  const { itemCount: cartCount } = calculateCartTotals(cartItems);
  const confirmedAppointmentCount = appointments.filter(
    (a) => a.status === 'Confirmed',
  ).length;

  const handleNavigate = (view: AppView) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBarberBooking = (barber: Barber) => {
    setSelectedBarber(barber);
    handleNavigate('booking');
  };

  const handleOpenStyleDetail = (reel: HairstyleReel) => {
    setSelectedReel(reel);
    handleNavigate('style-detail');
  };

  const handleBookingConfirmed = (record: BookingRecord) => {
    setAppointments((prev) => [record, ...prev]);
  };

  const handleCancelAppointment = (id: string) => {
    setAppointments((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: 'Cancelled' } : item,
      ),
    );
  };

  const handleAddToCart = (product: ShopProduct) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          subtitle: product.category,
          price: product.price,
          quantity: 1,
          image: product.image,
        },
      ];
    });
  };

  const handleUpdateCartQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveCartItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-black text-white/75">
      <a
        href="#MainContent"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-white focus:text-black focus:px-4 focus:py-2 focus:text-sm"
      >
        Skip to content
      </a>

      <Header
        currentView={currentView}
        cartCount={cartCount}
        appointmentCount={confirmedAppointmentCount}
        onNavigate={handleNavigate}
        onOpenSearch={() => handleNavigate('search')}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      />

      <main id="MainContent" className="flex-1 w-full bg-black">
        {currentView === 'home' && (
          <>
            <HeroSplitBanner
              onShowBarbers={() => {
                document
                  .getElementById('barbers-roster')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              onShowStyles={() => {
                document
                  .getElementById('hairstyles')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
            />
            <BarberRoster
              selectedServiceName={preferredStyle?.title ?? null}
              onSelectBarber={handleOpenBarberBooking}
            />
            <HairstylesShowcase
              onSelectReel={handleOpenStyleDetail}
              onBookStyle={(serviceId, styleTitle) => {
                setPreferredStyle({ serviceId, title: styleTitle });
                document
                  .getElementById('barbers-roster')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
            />
            <InstagramFeedSection onSelectBarber={handleOpenBarberBooking} />
            <LoungeBanner
              onBookNow={() => {
                document
                  .getElementById('barbers-roster')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              onOpenShop={() => handleNavigate('collection')}
            />
          </>
        )}

        {currentView === 'booking' && selectedBarber && (
          <BookingView
            barber={selectedBarber}
            defaultServiceId={preferredStyle?.serviceId ?? null}
            onBack={() => handleNavigate('home')}
            onBookingConfirmed={handleBookingConfirmed}
            onViewAppointments={() => handleNavigate('account')}
          />
        )}

        {currentView === 'style-detail' && selectedReel && (
          <StyleDetailView
            reel={selectedReel}
            onBack={() => handleNavigate('home')}
            onSelectBarberForStyle={(barber, serviceId, styleTitle) => {
              setPreferredStyle({ serviceId, title: styleTitle });
              handleOpenBarberBooking(barber);
            }}
          />
        )}

        {currentView === 'search' && (
          <SearchView
            onBack={() => handleNavigate('home')}
            onSelectBarber={handleOpenBarberBooking}
          />
        )}

        {currentView === 'studio' && (
          <StudioView
            onBack={() => handleNavigate('home')}
            onSelectBarber={handleOpenBarberBooking}
          />
        )}

        {currentView === 'cart' && (
          <CartView
            items={cartItems}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveItem={handleRemoveCartItem}
            onClearCart={handleClearCart}
            onNavigate={handleNavigate}
          />
        )}

        {currentView === 'collection' && (
          <CollectionView
            onAddToCart={handleAddToCart}
            onOpenCart={() => handleNavigate('cart')}
          />
        )}

        {currentView === 'account' && (
          <AccountView
            userEmail={userEmail}
            appointments={appointments}
            onLogin={(email) => setUserEmail(email)}
            onLogout={() => setUserEmail(null)}
            onCancelAppointment={handleCancelAppointment}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <MobileMenuDrawer
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onSelectBarber={handleOpenBarberBooking}
        onNavigate={handleNavigate}
        onOpenInstagram={() => handleNavigate('studio')}
      />
    </div>
  );
}
