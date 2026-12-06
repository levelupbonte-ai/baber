import { ArrowUpRight, Instagram, MapPin, Phone } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { EssntlLogo } from './components/EssntlLogo';
import { Header } from './components/Header';
import { LevelUpBuiltBy } from './components/LevelUpBuiltBy';
import { Reveal } from './components/Reveal';
import { BARBERS, CUTS, INSTAGRAM_POSTS, SHOP, shopStatus } from './data/shop';

const MARQUEE = ['Walk-ins always welcome', `${BARBERS.length} barbers`, 'Open 7 days', 'El Cajon Blvd', 'San Diego'];

function useShopStatus() {
  const [status, setStatus] = useState(() => shopStatus());
  useEffect(() => {
    const id = window.setInterval(() => setStatus(shopStatus()), 60_000);
    return () => window.clearInterval(id);
  }, []);
  return status;
}

function StatusPill({ status }: { status: { open: boolean; label: string } }) {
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

function Hero({ status }: { status: { open: boolean; label: string } }) {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-end overflow-hidden">
      <img
        src={SHOP.photos.stations}
        alt="Barber stations inside ESSNTL BARBERS"
        className="hero-zoom absolute inset-0 size-full object-cover"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/30" />
      <div className="grain" />

      <div className="relative mx-auto w-full max-w-[1440px] px-5 pb-14 pt-32 sm:px-10 sm:pb-20">
        <Reveal>
          <StatusPill status={status} />
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="font-wordmark mt-7 text-[clamp(4.2rem,15vw,13.5rem)] font-bold uppercase leading-[0.9] tracking-[-0.01em] text-white">
            The essential
            <br />
            <span className="text-outline">cut.</span>
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-9 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-md text-lg leading-relaxed text-white/75">
              {BARBERS.length} barbers under one roof on El Cajon Blvd. Book the chair you want, or just walk in.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#barbers"
                className="group inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-[13px] font-semibold uppercase tracking-[0.18em] text-black"
              >
                Choose your barber
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href={SHOP.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 rounded-full border border-white/30 px-7 py-4 text-[13px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-white/10"
              >
                Get directions
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Marquee() {
  const row = [...MARQUEE, ...MARQUEE];
  return (
    <div className="overflow-hidden border-y border-white/10 bg-white py-4 text-black" aria-hidden>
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

function SectionLabel({ index, children }: { index: string; children: string }) {
  return (
    <p className="flex items-center gap-4 text-[12px] uppercase tracking-[0.3em] text-white/50">
      <span className="text-white">{index}</span>
      <span className="h-px w-10 bg-white/30" />
      {children}
    </p>
  );
}

function Barbers() {
  return (
    <section id="barbers" className="scroll-mt-[72px] px-5 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <SectionLabel index="01">The barbers</SectionLabel>
          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="font-wordmark text-[clamp(3rem,8vw,7rem)] font-bold uppercase leading-[0.88] text-white">
              Pick your
              <br />
              barber.
            </h2>
            <p className="max-w-sm text-white/60">
              Every barber runs their own book. Tap a name to see their services, prices and open times, and book
              straight on their page.
            </p>
          </div>
        </Reveal>

        <ul className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {BARBERS.map((b, i) => (
            <li key={b.handle} className="bg-black">
              <a
                href={b.bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="group relative flex h-full min-h-[132px] flex-col justify-between gap-6 p-5 sm:min-h-[210px] sm:p-7 transition-colors duration-300 hover:bg-white"
              >
                <div className="flex items-start justify-between">
                  <span className="text-[12px] tracking-[0.2em] text-white/40 group-hover:text-black/50">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="grid size-10 place-items-center rounded-full border border-white/20 text-white transition-all group-hover:rotate-45 group-hover:border-black group-hover:bg-black">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
                <div>
                  <p className="font-wordmark text-4xl font-bold uppercase text-white group-hover:text-black sm:text-5xl">
                    {b.name}
                  </p>
                  <div className="mt-3 flex items-center justify-between gap-3 text-sm">
                    <span className="truncate text-white/60 group-hover:text-black/70">@{b.handle}</span>
                    <span className="shrink-0 rounded-full border border-white/15 px-2.5 py-1 text-[11px] uppercase tracking-[0.15em] text-white/50 group-hover:border-black/20 group-hover:text-black/60">
                      Book · {b.platform}
                    </span>
                  </div>
                </div>
              </a>
            </li>
          ))}
          <li className="flex min-h-[132px] flex-col justify-between gap-6 bg-black p-5 sm:min-h-[210px] sm:p-7 lg:col-span-2 xl:col-span-3">
            <span className="text-[12px] uppercase tracking-[0.2em] text-white/40">No appointment?</span>
            <div>
              <p className="font-wordmark text-4xl font-bold uppercase leading-none text-white">Walk-ins welcome</p>
              <p className="mt-3 text-sm text-white/60">Come by, the next free chair is yours.</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}

function TheShop() {
  return (
    <section id="shop" className="scroll-mt-[72px] px-5 pb-24 sm:px-10 sm:pb-32">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <SectionLabel index="03">The shop</SectionLabel>
        </Reveal>
        <div className="mt-10 grid gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl">
              <img
                src={SHOP.photos.shelf}
                alt="Collector shelf by the window"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover transition-transform duration-[1.2s] hover:scale-105"
              />
            </div>
          </Reveal>
          <div className="flex flex-col gap-4 lg:col-span-7">
            <Reveal delay={0.1}>
              <h2 className="font-wordmark text-[clamp(2.6rem,6vw,5.5rem)] font-bold uppercase leading-[0.9] text-white">
                More lounge
                <br />
                than waiting room.
              </h2>
              <p className="mt-5 max-w-lg text-white/60">
                Concrete, black leather and a real lounge to wait in. Grab a seat and get the cut you came for.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="mt-auto">
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={SHOP.photos.lounge}
                  alt="Lounge and waiting area"
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover transition-transform duration-[1.2s] hover:scale-105"
                />
              </div>
            </Reveal>
          </div>
        </div>

        <ol className="mt-20 grid gap-10 border-t border-white/10 pt-12 sm:grid-cols-3">
          {[
            ['Pick', 'Choose a barber above and open their booking page.'],
            ['Book', 'Pick a service and a time that works for you.'],
            ['Sit back', 'Show up at El Cajon Blvd. Or skip all that and walk in.']
          ].map(([title, body], i) => (
            <Reveal key={title} delay={i * 0.08}>
              <li>
                <p className="text-[12px] tracking-[0.25em] text-white/40">STEP {i + 1}</p>
                <p className="font-wordmark mt-3 text-4xl font-bold uppercase text-white">{title}</p>
                <p className="mt-2 text-white/60">{body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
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

function Cuts() {
  return (
    <section id="cuts" className="scroll-mt-[72px] px-5 pb-24 sm:px-10 sm:pb-32">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <SectionLabel index="02">The cuts</SectionLabel>
          <h2 className="font-wordmark mt-6 text-[clamp(3rem,8vw,7rem)] font-bold uppercase leading-[0.88] text-white">
            Fresh out
            <br />
            the chair.
          </h2>
        </Reveal>
        <div className="-mx-5 mt-12 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
          {CUTS.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08} className="w-[78%] shrink-0 snap-start sm:w-auto">
              <article className="group">
                <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-white/5">
                  <CutVideo src={c.video} poster={c.poster} label={`${c.title}, filmed at ${SHOP.name}`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-black/50 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-white/85 backdrop-blur">
                    {c.category}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="font-wordmark text-3xl font-bold uppercase leading-none text-white sm:text-4xl">{c.title}</p>
                    <p className="mt-2 text-sm text-white/65">{c.technique}</p>
                  </div>
                </div>
                <a
                  href="#barbers"
                  className="mt-4 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.2em] text-white/80 hover:text-white"
                >
                  Book this cut <ArrowUpRight className="size-4" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function InstagramFeed() {
  return (
    <section id="instagram" className="scroll-mt-[72px] border-t border-white/10 py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <Reveal>
          <SectionLabel index="04">On Instagram</SectionLabel>
          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="font-wordmark text-[clamp(3rem,8vw,7rem)] font-bold uppercase leading-[0.88] text-white">
              Straight from
              <br />
              the feed.
            </h2>
            <a
              href={`https://www.instagram.com/${SHOP.instagram}/`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-max items-center gap-2.5 rounded-full border border-white/25 px-6 py-3.5 text-[13px] font-semibold uppercase tracking-[0.16em] text-white hover:bg-white/10"
            >
              <Instagram className="size-4" /> Follow @{SHOP.instagram}
            </a>
          </div>
        </Reveal>
      </div>
      <div className="mt-12 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 sm:scroll-px-10 sm:px-10">
        {INSTAGRAM_POSTS.map((post) => (
          <article key={post.code} className="w-[300px] shrink-0 snap-start sm:w-[328px]">
            <div className="h-[540px] overflow-hidden rounded-2xl border border-white/10 bg-white">
              <iframe
                src={`https://www.instagram.com/${post.type}/${post.code}/embed/`}
                title={`${post.barber} (@${post.handle}) on Instagram`}
                loading="lazy"
                allowFullScreen
                className="size-full border-0"
              />
            </div>
            <a
              href={`https://www.instagram.com/${post.handle}/`}
              target="_blank"
              rel="noreferrer"
              className="mt-3 flex items-center justify-between text-sm text-white/60 hover:text-white"
            >
              <span className="text-white">{post.barber}</span>@{post.handle}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function Visit({ status }: { status: { open: boolean; label: string } }) {
  const today = new Intl.DateTimeFormat('en-US', { timeZone: SHOP.timeZone, weekday: 'short' }).format(new Date());
  const todayIdx = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(today);
  // Row 0 is Tuesday – Saturday, row 1 Sunday & Monday.
  const todayRow = todayIdx <= 1 ? 1 : 0;
  return (
    <section id="visit" className="scroll-mt-[72px] border-t border-white/10 px-5 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-14 lg:grid-cols-2">
        <Reveal>
          <SectionLabel index="05">Visit</SectionLabel>
          <h2 className="font-wordmark mt-6 text-[clamp(3rem,8vw,7rem)] font-bold uppercase leading-[0.88] text-white">
            {SHOP.street}
          </h2>
          <p className="mt-3 text-xl text-white/60">{SHOP.city}</p>

          <div className="mt-10">
            <StatusPill status={status} />
          </div>
          <dl className="mt-8 divide-y divide-white/10 border-y border-white/10">
            {SHOP.hoursText.map((h, i) => (
              <div key={h.days} className="flex items-center justify-between py-5">
                <dt className={i === todayRow ? 'text-white' : 'text-white/60'}>
                  {h.days}
                  {i === todayRow && <span className="ml-3 text-[11px] uppercase tracking-[0.2em] text-white/40">Today</span>}
                </dt>
                <dd className="font-wordmark text-2xl font-bold text-white">{h.time}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={SHOP.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-[13px] font-semibold uppercase tracking-[0.16em] text-black"
            >
              <MapPin className="size-4" /> Directions
            </a>
            <a
              href={SHOP.phoneHref}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/25 px-6 py-3.5 text-[13px] font-semibold uppercase tracking-[0.16em] text-white hover:bg-white/10"
            >
              <Phone className="size-4" /> {SHOP.phone}
            </a>
            <a
              href={`https://www.instagram.com/${SHOP.instagram}/`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/25 px-6 py-3.5 text-[13px] font-semibold uppercase tracking-[0.16em] text-white hover:bg-white/10"
            >
              <Instagram className="size-4" /> @{SHOP.instagram}
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="h-full min-h-[380px] overflow-hidden rounded-2xl border border-white/10">
            <iframe
              title="Map to ESSNTL BARBERS"
              src="https://www.google.com/maps?q=5969+El+Cajon+Blvd,+San+Diego,+CA+92115&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="map size-full min-h-[380px]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 pb-10 pt-16 sm:px-10">
      <div className="mx-auto max-w-[1440px]">
        <p className="font-wordmark select-none text-center text-[clamp(4rem,19vw,17rem)] font-bold uppercase leading-[0.8] text-white/[0.06]">
          ESSNTL
        </p>
        <div className="mt-10 flex flex-col gap-6 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <EssntlLogo compact />
            <span>© {new Date().getFullYear()} {SHOP.name}</span>
            <span>
              {SHOP.street}, {SHOP.city}
            </span>
          </div>
          <div className="self-end sm:ml-auto">
            <LevelUpBuiltBy source="essntl" />
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const status = useShopStatus();
  return (
    <div className="min-h-screen bg-black text-white/75">
      <a
        href="#barbers"
        className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[60] focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:text-black"
      >
        Skip to barbers
      </a>
      <Header />
      <main>
        <Hero status={status} />
        <Marquee />
        <Barbers />
        <Cuts />
        <TheShop />
        <InstagramFeed />
        <Visit status={status} />
      </main>
      <Footer />
    </div>
  );
}
