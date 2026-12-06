import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { ParallaxImage, SplitWords } from '../components/anim';
import { Reveal } from '../components/Reveal';
import { BarberCard, CutsRail, Marquee, PillLink, SectionLabel, StatusPill, useShopStatus } from '../components/ui';
import { BARBERS, CUTS, SHOP } from '../data/shop';
import { Link } from '../lib/router';

const EASE = [0.22, 1, 0.36, 1] as const;

const HERO_CUT = CUTS[5];

function HeroVideo() {
  const [phone, setPhone] = useState(false);
  const [still, setStill] = useState(true);
  useEffect(() => {
    setPhone(window.matchMedia('(max-width: 767px)').matches);
    setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);
  if (!phone) return null;
  return (
    <video
      src={still ? undefined : HERO_CUT.video}
      poster={HERO_CUT.poster}
      autoPlay={!still}
      muted
      loop
      playsInline
      aria-hidden
      className="size-full object-cover md:hidden"
    />
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const line = (text: string, delay: number, outline = false) => (
    <span className="block overflow-hidden pb-[0.04em]">
      <motion.span
        className={`block ${outline ? 'text-outline' : ''}`}
        initial={reduce ? false : { y: '105%' }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, ease: EASE, delay }}
      >
        {text}
      </motion.span>
    </span>
  );
  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-end overflow-hidden">
      <motion.div className="absolute inset-0" style={reduce ? undefined : { y: imgY }}>
        <img
          src={SHOP.photos.stations}
          alt="Barber stations inside ESSNTL BARBERS"
          className="hero-zoom hidden size-full object-cover md:block"
          fetchPriority="high"
        />
        {/* Phones: a real cut from the shop, filmed upright, fills the screen */}
        <HeroVideo />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/30" />
      <div className="grain" />

      <motion.div
        className="relative mx-auto w-full max-w-[1440px] px-5 pb-14 pt-32 sm:px-10 sm:pb-20"
        style={reduce ? undefined : { y: textY, opacity: fade }}
      >
        <h1 className="font-wordmark text-[clamp(4.2rem,15vw,13.5rem)] font-bold uppercase leading-[0.9] tracking-[-0.01em] text-white">
          {line('The essential', 0.35)}
          {line('cut.', 0.5, true)}
        </h1>
        <Reveal delay={0.8}>
          <div className="mt-9 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-md text-lg leading-relaxed text-white/75">
              {BARBERS.length} barbers under one roof on El Cajon Blvd. Book the chair you want, or just walk in.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <PillLink to="/barbers">Choose your barber</PillLink>
              <PillLink to={SHOP.mapsUrl} variant="ghost" icon={false}>
                Get directions
              </PillLink>
            </div>
          </div>
        </Reveal>
      </motion.div>
      <motion.span
        aria-hidden
        className="absolute bottom-6 left-1/2 hidden h-10 w-px -translate-x-1/2 origin-top bg-white/50 sm:block"
        animate={reduce ? undefined : { scaleY: [0, 1, 0], originY: [0, 0, 1] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: 1.6 }}
      />
    </section>
  );
}

/** Barbers shown on the home page before "See all". */
const PREVIEW = 7;

function BarbersPreview() {
  return (
    <section className="px-5 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-[1440px]">
        <SectionLabel index="01">The barbers</SectionLabel>
        <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SplitWords
            as="h2"
            text={'Pick your\nbarber.'}
            className="font-wordmark text-[clamp(3rem,8vw,7rem)] font-bold uppercase leading-[0.88] text-white"
          />
          <Reveal delay={0.2}>
            <p className="max-w-sm text-white/60">
              Every barber runs their own book. Open a profile to see who they are, then book straight on their page.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-3 xl:grid-cols-4">
          {BARBERS.slice(0, PREVIEW).map((b, i) => (
            <BarberCard key={b.handle} barber={b} index={i} />
          ))}
          <li className="bg-black lg:col-span-2 xl:col-span-1">
            <Link
              to="/barbers"
              className="group flex size-full min-h-[156px] flex-col justify-between gap-5 bg-white p-4 text-left text-black active:bg-white/85 sm:min-h-[210px] sm:p-7"
            >
              <span className="text-[12px] uppercase tracking-[0.2em] text-black/50">+{BARBERS.length - PREVIEW} more</span>
              <span className="flex items-end justify-between gap-4">
                <span className="font-wordmark text-[2rem] font-bold uppercase leading-none sm:text-5xl">
                  See all
                  <br />
                  barbers
                </span>
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-black text-white transition-transform duration-500 group-hover:rotate-45 sm:size-10">
                  <ArrowUpRight className="size-4" />
                </span>
              </span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}

function CutsTeaser() {
  return (
    <section className="px-5 pb-24 sm:px-10 sm:pb-32">
      <div className="mx-auto max-w-[1440px]">
        <SectionLabel index="02">The cuts</SectionLabel>
        <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SplitWords
            as="h2"
            text={'Fresh out\nthe chair.'}
            className="font-wordmark text-[clamp(3rem,8vw,7rem)] font-bold uppercase leading-[0.88] text-white"
          />
          <Reveal delay={0.2}>
            <Link
              to="/cuts"
              className="link-line inline-flex items-center gap-2 pb-1 text-[12px] font-semibold uppercase tracking-[0.2em] text-white/80 hover:text-white"
            >
              All cuts <ArrowUpRight className="size-4" />
            </Link>
          </Reveal>
        </div>
        <div className="mt-12">
          <CutsRail cuts={CUTS.slice(0, 3)} />
        </div>
      </div>
    </section>
  );
}

function ShopTeaser() {
  return (
    <section className="px-5 pb-24 sm:px-10 sm:pb-32">
      <div className="mx-auto grid max-w-[1440px] items-end gap-10 lg:grid-cols-12">
        <ParallaxImage src={SHOP.photos.shopReal} alt="Inside ESSNTL BARBERS: chairs, lounge and TV" className="aspect-square sm:aspect-[4/3] lg:col-span-7" />
        <div className="lg:col-span-5">
          <SectionLabel index="03">The shop</SectionLabel>
          <SplitWords
            as="h2"
            text={'More lounge\nthan waiting\nroom.'}
            className="font-wordmark mt-6 text-[clamp(2.6rem,6vw,5.5rem)] font-bold uppercase leading-[0.9] text-white"
          />
          <Reveal delay={0.2}>
            <p className="mt-5 max-w-md text-white/60">
              Concrete, black leather and a real lounge to wait in. Grab a seat and get the cut you came for.
            </p>
            <div className="mt-8 flex flex-col sm:block">
              <PillLink to="/shop" variant="ghost">
                Inside the shop
              </PillLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function VisitTeaser() {
  const status = useShopStatus();
  return (
    <section className="border-t border-white/10 px-5 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-2 lg:items-end">
        <div>
          <SectionLabel index="04">Visit</SectionLabel>
          <SplitWords
            as="h2"
            text={SHOP.street}
            className="font-wordmark mt-6 text-[clamp(3rem,8vw,7rem)] font-bold uppercase leading-[0.88] text-white"
          />
          <Reveal delay={0.15}>
            <p className="mt-3 text-xl text-white/60">{SHOP.city}</p>
            <div className="mt-8">
              <StatusPill status={status} />
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.2}>
          <dl className="divide-y divide-white/10 border-y border-white/10">
            {SHOP.hoursText.map((h) => (
              <div key={h.days} className="flex items-center justify-between py-5">
                <dt className="text-white/60">{h.days}</dt>
                <dd className="font-wordmark text-2xl font-bold text-white">{h.time}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-col sm:block">
            <PillLink to="/visit">Hours & map</PillLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <BarbersPreview />
      <CutsTeaser />
      <ShopTeaser />
      <VisitTeaser />
    </>
  );
}
