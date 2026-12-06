import { ArrowLeft, ArrowRight, ArrowUpRight, Instagram } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { ParallaxImage, SplitWords } from '../components/anim';
import { Reveal } from '../components/Reveal';
import { BarberCard, PillLink, SectionLabel } from '../components/ui';
import { type Barber, BARBERS, barberPath, SHOP } from '../data/shop';
import { Link } from '../lib/router';

const EASE = [0.22, 1, 0.36, 1] as const;

/** No photo yet: the barber's initial over the shop, until the real portrait arrives. */
function Portrait({ barber }: { barber: Barber }) {
  const reduce = useReducedMotion();
  if (barber.photo) {
    return <ParallaxImage src={barber.photo} alt={`${barber.name}, barber at ${SHOP.name}`} className="aspect-[4/5]" eager />;
  }
  return (
    <motion.div
      className="relative aspect-[5/4] overflow-hidden rounded-2xl border border-white/10 lg:aspect-[4/5]"
      initial={reduce ? false : { clipPath: 'inset(100% 0% 0% 0% round 16px)' }}
      animate={{ clipPath: 'inset(0% 0% 0% 0% round 16px)' }}
      transition={{ duration: 1.2, ease: EASE, delay: 0.3 }}
    >
      <img
        src={SHOP.photos.stations}
        alt=""
        className="hero-zoom absolute inset-0 size-full object-cover opacity-40 grayscale"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10" />
      <div className="grain" />
      <span
        aria-hidden
        className="font-wordmark text-outline absolute inset-0 grid place-items-center text-[clamp(9rem,42vw,22rem)] font-bold uppercase leading-none"
      >
        {barber.name.slice(0, barber.name.length > 2 ? 1 : 2)}
      </span>
      <p className="absolute inset-x-0 bottom-0 p-6 text-[12px] uppercase tracking-[0.25em] text-white/60">
        Chair at {SHOP.name}
      </p>
    </motion.div>
  );
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1.5 py-5 sm:grid-cols-[180px_1fr] sm:gap-6 sm:py-6">
      <dt className="text-[12px] uppercase tracking-[0.22em] text-white/40">{label}</dt>
      <dd className="text-base text-white sm:text-lg">{children}</dd>
    </div>
  );
}

export function BarberPage({ barber }: { barber: Barber }) {
  const i = BARBERS.indexOf(barber);
  const prev = BARBERS[(i - 1 + BARBERS.length) % BARBERS.length];
  const next = BARBERS[(i + 1) % BARBERS.length];
  const others = [1, 2, 3, 4].map((k) => BARBERS[(i + k) % BARBERS.length]);

  return (
    <>
      <section className="px-5 pb-20 pt-32 sm:px-10 sm:pb-28 sm:pt-40">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <Link
              to="/barbers"
              className="group inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.2em] text-white/60 hover:text-white"
            >
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" /> All barbers
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="flex flex-col lg:col-span-7">
              <SectionLabel index={String(i + 1).padStart(2, '0')}>{`Barber · ${i + 1} of ${BARBERS.length}`}</SectionLabel>
              <SplitWords
                as="h1"
                onView={false}
                delay={0.3}
                text={barber.name}
                className="font-wordmark mt-6 text-[clamp(5.5rem,27vw,16rem)] font-bold uppercase leading-[0.85] text-white"
              />
              <Reveal delay={0.55}>
                <a
                  href={`https://www.instagram.com/${barber.handle}/`}
                  target="_blank"
                  rel="noreferrer"
                  className="link-line mt-4 inline-block pb-1 text-xl text-white/70 hover:text-white"
                >
                  @{barber.handle}
                </a>
                {barber.bio && <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/70">{barber.bio}</p>}
                <div className="mt-8 lg:hidden">
                  <Portrait barber={barber} />
                </div>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:mt-10">
                  <PillLink to={barber.bookingUrl}>Book with {barber.name}</PillLink>
                  <a
                    href={`https://www.instagram.com/${barber.handle}/`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-3 rounded-full border border-white/30 px-7 py-4 text-[13px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-white/10"
                  >
                    <Instagram className="size-4" /> See their work
                  </a>
                </div>
              </Reveal>

              <Reveal delay={0.7} className="mt-auto">
                <dl className="mt-12 divide-y divide-white/10 border-y border-white/10">
                  {barber.specialties && barber.specialties.length > 0 && (
                    <Fact label="Specialties">
                      <span className="flex flex-wrap gap-2">
                        {barber.specialties.map((s) => (
                          <span key={s} className="rounded-full border border-white/20 px-3 py-1 text-sm">
                            {s}
                          </span>
                        ))}
                      </span>
                    </Fact>
                  )}
                  {barber.experience && <Fact label="Experience">{barber.experience}</Fact>}
                  {barber.days && <Fact label="In the chair">{barber.days}</Fact>}
                  {barber.languages && barber.languages.length > 0 && (
                    <Fact label="Speaks">{barber.languages.join(', ')}</Fact>
                  )}
                  <Fact label="Booking">Online on {barber.platform}, pick a service and a time</Fact>
                  <Fact label="Shop">
                    {SHOP.street}, {SHOP.city}
                  </Fact>
                  {!barber.days && (
                    <Fact label="Shop hours">
                      {SHOP.hoursText.map((h) => (
                        <span key={h.days} className="block">
                          {h.days} · {h.time}
                        </span>
                      ))}
                    </Fact>
                  )}
                </dl>
              </Reveal>
            </div>

            <div className="hidden lg:col-span-5 lg:block">
              <div className="lg:sticky lg:top-28">
                <Portrait barber={barber} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Previous / next barber */}
      <nav aria-label="More barbers" className="grid grid-cols-2 border-y border-white/10">
        {[
          { b: prev, label: 'Previous', Icon: ArrowLeft },
          { b: next, label: 'Next', Icon: ArrowRight }
        ].map(({ b, label, Icon }, k) => (
          <Link
            key={label}
            to={barberPath(b)}
            className={`group relative overflow-hidden px-5 py-9 active:bg-white/[0.06] sm:px-10 sm:py-16 ${k === 1 ? 'border-l border-white/10 text-right' : ''}`}
          >
            <span className="absolute inset-0 origin-bottom scale-y-0 bg-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100" />
            <span
              className={`relative flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-white/50 transition-colors duration-500 group-hover:text-black/60 sm:text-[12px] ${k === 1 ? 'justify-end' : ''}`}
            >
              {k === 0 && <Icon className="size-4" />}
              {label}<span className="hidden sm:inline"> barber</span>
              {k === 1 && <Icon className="size-4" />}
            </span>
            <span className="font-wordmark relative mt-2 block truncate text-4xl font-bold uppercase text-white transition-colors duration-500 group-hover:text-black sm:mt-3 sm:text-7xl">
              {b.name}
            </span>
          </Link>
        ))}
      </nav>

      <section className="px-5 py-20 sm:px-10 sm:py-32">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex items-end justify-between gap-6">
            <SplitWords
              as="h2"
              text="Other barbers"
              className="font-wordmark text-[clamp(2.6rem,6vw,5rem)] font-bold uppercase leading-[0.9] text-white"
            />
            <Link
              to="/barbers"
              className="link-line inline-flex shrink-0 items-center gap-2 pb-1 text-[12px] font-semibold uppercase tracking-[0.2em] text-white/80 hover:text-white"
            >
              See all <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <ul className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 xl:grid-cols-4">
            {others.map((b, k) => (
              <BarberCard key={b.handle} barber={b} index={k} />
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
