import { AnimatePresence } from 'motion/react';
import { type ReactNode, useEffect } from 'react';
import { Cursor, Intro, PageTransition, scrollToTop, useSmoothScroll } from './components/anim';
import { Header } from './components/Header';
import { NotFound } from './components/NotFound';
import { BookCta, Footer, MobileBar } from './components/ui';
import { BARBERS, barberSlug, SHOP } from './data/shop';
import { BarberPage } from './pages/Barber';
import { BarbersPage } from './pages/Barbers';
import { HomePage } from './pages/Home';
import { CutsPage, ShopPage, VisitPage } from './pages/Inner';
import { usePath } from './lib/router';

type Route = { title: string; page: ReactNode; book?: { label: string; to: string } } | null;

function resolve(path: string): Route {
  if (path === '/' || path === '/index.html') {
    return { title: `${SHOP.name} · Barbershop on El Cajon Blvd, San Diego`, page: <HomePage /> };
  }
  if (path === '/barbers') return { title: `Barbers · ${SHOP.name}`, page: <BarbersPage /> };
  if (path === '/cuts') return { title: `Cuts · ${SHOP.name}`, page: <CutsPage /> };
  if (path === '/shop') return { title: `The shop · ${SHOP.name}`, page: <ShopPage /> };
  if (path === '/visit') return { title: `Visit · ${SHOP.name}`, page: <VisitPage /> };
  const m = path.match(/^\/barbers\/([a-z0-9-]+)$/);
  const barber = m && BARBERS.find((b) => barberSlug(b) === m[1]);
  if (barber) {
    return {
      title: `${barber.name} (@${barber.handle}) · ${SHOP.name}`,
      page: <BarberPage barber={barber} />,
      book: { label: `Book with ${barber.name}`, to: barber.bookingUrl }
    };
  }
  return null;
}

export default function App() {
  const path = usePath();
  const route = resolve(path);
  useSmoothScroll();

  const title = route?.title;
  useEffect(() => {
    if (title) document.title = title;
  }, [title]);

  if (!route) {
    return <NotFound name="ESSNTL BARBERS" source="essntl" bg="#000" fg="#fff" accent="#fff" accentText="#000" />;
  }

  return (
    <div className="min-h-screen bg-black text-white/75">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[90] focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:text-black"
      >
        Skip to content
      </a>
      <Intro />
      <Cursor active={false} />
      <Header path={path} />
      <MobileBar key={path} book={route.book ?? { label: 'Book a barber', to: '/barbers' }} />
      <AnimatePresence mode="wait" onExitComplete={scrollToTop}>
        <PageTransition key={path}>
          <main id="main">{route.page}</main>
          <BookCta />
          <Footer />
        </PageTransition>
      </AnimatePresence>
    </div>
  );
}
