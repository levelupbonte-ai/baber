import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { type Barber, BARBERS, barberPath, type Cut, SHOP, shopStatus } from '../data/shop';
import { Link } from '../lib/router';
import { EssntlLogo } from './EssntlLogo';
import { LevelUpBuiltBy } from './LevelUpBuiltBy';
import { Reveal } from './Reveal';
import { SplitWords } from './anim';

export function useShopStatus() {
  const [status, setStatus] = useState(() => shopStatus());
  useEffect(() => {
    const id = window.setInterval(() => setStatus(shopStatus()), 60_000);
    return () => window.clearInterval(id);
  }, []);
  return status;
}

export function StatusPill({ status }: { status: { open: boolean; label: string } }) {
  return (
    <span className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-[12px] uppercase tracking-[0.18em] text-white/85 backdrop-blur">
      <span className={`relative flex size-2 ${status.open ? 'text-emerald-400' : 'text-white/40'}`}>
        {status.open && <span className="absolute inset-0 animate-ping rounded-full bg-current opacity-60" />}
        <span className="relative size-2 rounded-full bg-current" />
      </span>
      {status.label}
    </span>
  );
}

export function SectionLabel({ index, children }: { index: string; children: string }) {
  return (
    <p className="flex items-center gap-4 text-[12px] uppercase tracking-[0.3em] text-white/50">
      <span className="text-white">{index}</span>
      <motion.span
        className="h-px w-10 origin-left bg-white/30"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
      {children}
    </p>
  );
}

/** White pill button. Internal paths use the router, others open in a new tab. */
export function PillLink({
  to,
  children,
  variant = 'solid',
  icon = true
}: {
  to: string;
  children: ReactNode;
  variant?: 'solid' | 'ghost';
  icon?: boolean;
}) {
  const cls = `group inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 text-[13px] font-semibold uppercase tracking-[0.18em] transition-[background-color,transform] duration-300 active:scale-[0.97] ${
    variant === 'solid' ? 'bg-white text-black hover:bg-white/85' : 'border border-white/30 text-white hover:bg-white/10'
  }`;
  const inner = (
    <>
      {children}
      {icon && (
        <span className="relative size-4 overflow-hidden">
          <ArrowUpRight className="absolute inset-0 size-4 transition-transform duration-500 group-hover:-translate-y-5 group-hover:translate-x-5" />
          <ArrowUpRight className="absolute inset-0 size-4 -translate-x-5 translate-y-5 transition-transform duration-500 group-hover:translate-x-0 group-hover:translate-y-0" />
        </span>
      )}
    </>
  );
  if (to.startsWith('/')) {
    return (
      <Link to={to} className={cls}>
        {inner}
      </Link>
    );
  }
  return (
    <a href={to} target={to.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={cls}>
      {inner}
    </a>
  );
}

/** Big title at the top of every inner page. */
export function PageHero({
  index,
  label,
  title,
  intro,
  children
}: {
  index: string;
  label: string;
  title: string;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden px-5 pb-16 pt-36 sm:px-10 sm:pb-24 sm:pt-48">
      <div className="mx-auto max-w-[1440px]">
        <SectionLabel index={index}>{label}</SectionLabel>
        <SplitWords
          as="h1"
          onView={false}
          delay={0.35}
          text={title}
          className="font-wordmark mt-8 text-[clamp(3.6rem,12vw,11rem)] font-bold uppercase leading-[0.88] text-white"
        />
        {(intro || children) && (
          <Reveal delay={0.6}>
            <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              {intro && <p className="max-w-lg text-lg leading-relaxed text-white/65">{intro}</p>}
              {children}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

const EASE = [0.22, 1, 0.36, 1] as const;

/** One barber tile; opens the barber's own page. */
export function BarberCard({ barber, index }: { barber: Barber; index: number }) {
  const reduce = useReducedMotion();
  const number = BARBERS.indexOf(barber) + 1;
  return (
    <motion.li
      className="bg-black"
      initial={reduce ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -6% 0px' }}
      transition={{ duration: 0.8, ease: EASE, delay: (index % 4) * 0.06 }}
    >
      <Link
        to={barberPath(barber)}
        className="group relative flex h-full min-h-[156px] flex-col justify-between gap-5 overflow-hidden p-4 active:bg-white/[0.06] sm:min-h-[210px] sm:p-7"
      >
        {/* White fill that rises from the bottom on hover */}
        <span className="absolute inset-0 origin-bottom scale-y-0 bg-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100" />
        <div className="relative flex items-start justify-between">
          <span className="text-[12px] tracking-[0.2em] text-white/40 transition-colors duration-500 group-hover:text-black/50">
            {String(number).padStart(2, '0')}
          </span>
          <span className="grid size-8 place-items-center rounded-full border border-white/20 text-white transition-all duration-500 group-hover:rotate-45 group-hover:border-black group-hover:bg-black sm:size-10">
            <ArrowUpRight className="size-4" />
          </span>
        </div>
        <div className="relative">
          <p className="font-wordmark text-[2.6rem] font-bold uppercase leading-none text-white transition-[color,transform] duration-500 group-hover:translate-x-1 group-hover:text-black sm:text-5xl">
            {barber.name}
          </p>
          <div className="mt-2 flex items-center justify-between gap-3 text-[12px] sm:mt-3 sm:text-sm">
            <span className="truncate text-white/60 transition-colors duration-500 group-hover:text-black/70">
              @{barber.handle}
            </span>
            <span className="hidden shrink-0 rounded-full border border-white/15 px-2.5 py-1 text-[11px] uppercase tracking-[0.15em] text-white/50 transition-colors duration-500 group-hover:border-black/20 group-hover:text-black/60 sm:inline">
              View profile
            </span>
          </div>
        </div>
      </Link>
    </motion.li>
  );
}

/** Plays while on screen, pauses when scrolled away (saves battery and data). */
function CutVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) void v.play().catch(() => undefined);
        else v.pause();
      },
      { threshold: 0.35 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      className="absolute inset-0 size-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
    />
  );
}

export function CutCard({ cut, index }: { cut: Cut; index: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      className="group w-[80%] shrink-0 snap-center sm:w-auto"
      initial={reduce ? false : { opacity: 0, y: 60, clipPath: 'inset(12% 0% 0% 0% round 16px)' }}
      whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 16px)' }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 1, ease: EASE, delay: index * 0.12 }}
    >
      <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-white/5">
        <CutVideo src={cut.video} poster={cut.poster} label={`${cut.title}, filmed at ${SHOP.name}`} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-black/50 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-white/85 backdrop-blur">
          {cut.category}
        </span>
        <div className="absolute inset-x-0 bottom-0 p-5">
          <p className="font-wordmark text-3xl font-bold uppercase leading-none text-white sm:text-4xl">{cut.title}</p>
          <p className="mt-2 text-sm text-white/65">{cut.technique}</p>
        </div>
      </div>
      <Link
        to="/barbers"
        className="link-line mt-4 inline-flex items-center gap-2 pb-1 text-[12px] font-semibold uppercase tracking-[0.2em] text-white/80 hover:text-white"
      >
        Book this cut <ArrowUpRight className="size-4" />
      </Link>
    </motion.article>
  );
}

const MARQUEE = ['Walk-ins always welcome', `${BARBERS.length} barbers`, 'Open 7 days', 'El Cajon Blvd', 'San Diego'];

export function Marquee({ inverted = true }: { inverted?: boolean }) {
  const row = [...MARQUEE, ...MARQUEE];
  return (
    <div
      className={`overflow-hidden border-y py-4 ${inverted ? 'border-white/10 bg-white text-black' : 'border-white/10 text-white'}`}
      aria-hidden
    >
      <div className="marquee flex w-max gap-10">
        {[...row, ...row].map((t, i) => (
          <span key={i} className="font-wordmark flex items-center gap-10 text-2xl font-bold uppercase sm:text-3xl">
            {t}
            <span className="text-lg">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/** Shown at the bottom of every page, above the footer. */
export function BookCta() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 px-5 py-24 sm:px-10 sm:py-36">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-10 lg:flex-row lg:items-end lg:justify-between">
        <SplitWords
          as="h2"
          text={'Your chair\nis waiting.'}
          className="font-wordmark text-[clamp(3.4rem,10vw,9rem)] font-bold uppercase leading-[0.88] text-white"
        />
        <Reveal delay={0.2}>
          <div className="flex flex-wrap gap-3">
            <PillLink to="/barbers">Choose your barber</PillLink>
            <PillLink to="/visit" variant="ghost" icon={false}>
              Hours & directions
            </PillLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const FOOTER_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/barbers', label: 'Barbers' },
  { to: '/cuts', label: 'Cuts' },
  { to: '/shop', label: 'The shop' },
  { to: '/visit', label: 'Visit' }
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 pb-28 pt-16 sm:px-10 md:pb-10">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          <div className="col-span-2 space-y-3 sm:col-span-1">
            <EssntlLogo compact />
            <p className="max-w-xs text-sm text-white/50">
              {BARBERS.length} barbers under one roof. Book the chair you want, or just walk in.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="space-y-2">
              {FOOTER_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="link-line pb-0.5 text-sm uppercase tracking-[0.2em] text-white/70 hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-1 text-sm text-white/60">
            <p>{SHOP.street}</p>
            <p>{SHOP.city}</p>
            <a href={SHOP.phoneHref} className="link-line block w-fit pt-2 text-white">
              {SHOP.phone}
            </a>
            <a
              href={`https://www.instagram.com/${SHOP.instagram}/`}
              target="_blank"
              rel="noreferrer"
              className="link-line block w-fit text-white"
            >
              @{SHOP.instagram}
            </a>
          </div>
        </div>
        <p className="font-wordmark mt-16 select-none text-center text-[clamp(4rem,19vw,17rem)] font-bold uppercase leading-[0.8] text-white/[0.06]">
          ESSNTL
        </p>
        <div className="mt-10 flex flex-col gap-6 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {SHOP.name}
          </span>
          <div className="self-end sm:ml-auto">
            <LevelUpBuiltBy source="essntl" />
          </div>
        </div>
      </div>
    </footer>
  );
}

/** The three cut videos: swipe rail with dots on phones, a row of three from tablets up. */
export function CutsRail({ cuts }: { cuts: Cut[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  function onScroll() {
    const el = ref.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    if (!card) return;
    setActive(Math.min(cuts.length - 1, Math.round(el.scrollLeft / (card.offsetWidth + 16))));
  }
  return (
    <>
      <div
        ref={ref}
        onScroll={onScroll}
        className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[10%] pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {cuts.map((c, i) => (
          <CutCard key={c.title} cut={c} index={i} />
        ))}
      </div>
      <div className="mt-5 flex items-center justify-center gap-2 sm:hidden" aria-hidden>
        {cuts.map((c, i) => (
          <span
            key={c.title}
            className={`h-1 rounded-full bg-white transition-all duration-500 ${i === active ? 'w-8' : 'w-2 opacity-30'}`}
          />
        ))}
      </div>
    </>
  );
}

/** Phones only: call, directions and book always one thumb away once past the top. */
export function MobileBar({ book }: { book: { label: string; to: string } }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const icon =
    'grid size-12 shrink-0 place-items-center rounded-full border border-white/15 text-white active:scale-95 transition-transform';
  const main =
    'flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-white text-[12px] font-semibold uppercase tracking-[0.16em] text-black active:scale-[0.98] transition-transform';
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(12px,env(safe-area-inset-bottom))] md:hidden"
          initial={{ y: '120%' }}
          animate={{ y: 0 }}
          exit={{ y: '120%' }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/80 p-1.5 shadow-[0_10px_40px_rgba(0,0,0,0.6)] backdrop-blur-xl">
            <a href={SHOP.phoneHref} aria-label={`Call ${SHOP.name}`} className={icon}>
              <Phone className="size-[18px]" />
            </a>
            <a href={SHOP.mapsUrl} target="_blank" rel="noreferrer" aria-label="Directions" className={icon}>
              <MapPin className="size-[18px]" />
            </a>
            {book.to.startsWith('/') ? (
              <Link to={book.to} className={main}>
                {book.label} <ArrowUpRight className="size-4" />
              </Link>
            ) : (
              <a href={book.to} target="_blank" rel="noreferrer" className={main}>
                {book.label} <ArrowUpRight className="size-4" />
              </a>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
