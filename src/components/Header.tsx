import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SHOP } from '../data/shop';
import { EssntlLogo } from './EssntlLogo';

const LINKS = [
  { href: '#barbers', label: 'Barbers' },
  { href: '#cuts', label: 'Cuts' },
  { href: '#shop', label: 'The shop' },
  { href: '#visit', label: 'Visit' }
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled || open ? 'bg-black/85 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 sm:px-10">
        <a href="#top" aria-label={`${SHOP.name} home`} onClick={() => setOpen(false)}>
          <EssntlLogo compact />
        </a>

        <nav className="hidden items-center gap-10 md:flex" aria-label="Main">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13px] uppercase tracking-[0.22em] text-white/70 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#barbers"
            onClick={() => setOpen(false)}
            className="rounded-full bg-white px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-black transition-transform hover:scale-[1.03]"
          >
            Book now
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center text-white md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="flex h-[calc(100svh-72px)] flex-col justify-between bg-black px-5 pb-10 pt-8 md:hidden"
          aria-label="Mobile"
        >
          <ul className="space-y-2">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-wordmark block py-2 text-6xl font-bold uppercase text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="space-y-1 text-sm text-white/60">
            <p>{SHOP.street}</p>
            <p>{SHOP.city}</p>
            <a href={SHOP.phoneHref} className="block pt-2 text-white">
              {SHOP.phone}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
