import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { SHOP } from '../data/shop';
import { Link } from '../lib/router';
import { lockScroll } from './anim';
import { EssntlLogo } from './EssntlLogo';

const LINKS = [
  { to: '/barbers', label: 'Barbers' },
  { to: '/cuts', label: 'Cuts' },
  { to: '/shop', label: 'The shop' },
  { to: '/visit', label: 'Visit' }
];

const EASE = [0.76, 0, 0.24, 1] as const;

export function Header({ path }: { path: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = (to: string) => path === to || path.startsWith(`${to}/`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    lockScroll(open);
    return () => lockScroll(false);
  }, [open]);

  // Close the menu when the page changes.
  useEffect(() => setOpen(false), [path]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled && !open ? 'border-b border-white/10 bg-black/85 backdrop-blur-md' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="relative z-10 mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 sm:px-10">
        <Link to="/" aria-label={`${SHOP.name} home`}>
          <EssntlLogo compact />
        </Link>

        <nav className="hidden items-center gap-10 md:flex" aria-label="Main">
          {LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              aria-current={active(l.to) ? 'page' : undefined}
              className={`relative py-1 text-[13px] uppercase tracking-[0.22em] transition-colors hover:text-white ${
                active(l.to) ? 'text-white' : 'text-white/60'
              }`}
            >
              {l.label}
              {active(l.to) && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute -bottom-1 left-0 right-0 h-px bg-white"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/barbers"
            className="rounded-full bg-white px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-black transition-transform hover:scale-[1.03] active:scale-[0.97]"
          >
            Book now
          </Link>
          <button
            type="button"
            className="relative grid size-11 place-items-center text-white md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={`absolute h-[2px] w-6 bg-current transition-transform duration-500 ${open ? 'rotate-45' : '-translate-y-[5px]'}`}
            />
            <span
              className={`absolute h-[2px] w-6 bg-current transition-transform duration-500 ${open ? '-rotate-45' : 'translate-y-[5px]'}`}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            key="menu"
            aria-label="Mobile"
            className="fixed inset-0 flex flex-col justify-between bg-black px-5 pb-10 pt-[104px] md:hidden"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)', transition: { duration: 0.5, ease: EASE, delay: 0.1 } }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <ul className="space-y-1">
              {[{ to: '/', label: 'Home' }, ...LINKS].map((l, i) => (
                <li key={l.to} className="overflow-hidden">
                  <motion.div
                    initial={{ y: '110%' }}
                    animate={{ y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 + i * 0.06 } }}
                    exit={{ y: '110%', transition: { duration: 0.3 } }}
                  >
                    <Link
                      to={l.to}
                      onClick={() => setOpen(false)}
                      className={`font-wordmark flex items-baseline gap-4 py-1 text-6xl font-bold uppercase ${
                        path === l.to || (l.to !== '/' && active(l.to)) ? 'text-white' : 'text-white/45'
                      }`}
                    >
                      <span className="text-[12px] font-normal tracking-[0.2em] text-white/40">0{i}</span>
                      {l.label}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
            <motion.div
              className="space-y-1 text-sm text-white/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.6 } }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
            >
              <p>{SHOP.street}</p>
              <p>{SHOP.city}</p>
              <a href={SHOP.phoneHref} className="block pt-2 text-white">
                {SHOP.phone}
              </a>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
