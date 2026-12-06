import { Instagram, MapPin, Phone } from 'lucide-react';
import { ParallaxImage } from '../components/anim';
import { Reveal } from '../components/Reveal';
import { CutCard, Marquee, PageHero, SectionLabel, StatusPill, useShopStatus } from '../components/ui';
import { CUTS, SHOP } from '../data/shop';

export function CutsPage() {
  return (
    <>
      <PageHero
        index="02"
        label="The cuts"
        title={'Fresh out\nthe chair.'}
        intro="Filmed at the shop. Tapers, mullets and all-natural cuts, finished with a straight-razor line."
      />
      <section className="px-5 pb-24 sm:px-10 sm:pb-32">
        <div className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 sm:mx-auto sm:grid sm:max-w-[1440px] sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0">
          {CUTS.map((c, i) => (
            <CutCard key={c.title} cut={c} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}

const STEPS = [
  ['Pick', 'Choose a barber and open their profile.'],
  ['Book', 'Pick a service and a time that works for you.'],
  ['Sit back', 'Show up at El Cajon Blvd. Or skip all that and walk in.']
];

export function ShopPage() {
  return (
    <>
      <PageHero
        index="03"
        label="The shop"
        title={'More lounge\nthan waiting room.'}
        intro="Concrete, black leather and a real lounge to wait in. Grab a seat and get the cut you came for."
      />
      <section className="px-5 sm:px-10">
        <div className="mx-auto max-w-[1440px]">
          <ParallaxImage src={SHOP.photos.stations} alt="Barber stations inside ESSNTL BARBERS" className="aspect-[4/5] sm:aspect-[21/9]" />
          <div className="mt-4 grid gap-4 sm:grid-cols-12">
            <ParallaxImage src={SHOP.photos.shelf} alt="Collector shelf by the window" className="aspect-[4/5] sm:col-span-5" />
            <ParallaxImage src={SHOP.photos.lounge} alt="Lounge and waiting area" className="aspect-[4/3] self-end sm:col-span-7" />
          </div>
        </div>
      </section>
      <div className="mt-24 sm:mt-32">
        <Marquee inverted={false} />
      </div>
      <section className="px-5 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto max-w-[1440px]">
          <SectionLabel index="→">How it works</SectionLabel>
          <ol className="mt-12 grid gap-10 sm:grid-cols-3">
            {STEPS.map(([title, body], i) => (
              <Reveal key={title} delay={i * 0.1}>
                <li className="border-t border-white/10 pt-8">
                  <p className="text-[12px] tracking-[0.25em] text-white/40">STEP {i + 1}</p>
                  <p className="font-wordmark mt-3 text-5xl font-bold uppercase text-white">{title}</p>
                  <p className="mt-3 text-white/60">{body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

export function VisitPage() {
  const status = useShopStatus();
  const today = new Intl.DateTimeFormat('en-US', { timeZone: SHOP.timeZone, weekday: 'short' }).format(new Date());
  const todayIdx = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(today);
  // Row 0 is Tuesday – Saturday, row 1 Sunday & Monday.
  const todayRow = todayIdx <= 1 ? 1 : 0;
  return (
    <>
      <PageHero index="04" label="Visit" title={SHOP.street} intro={SHOP.city} />
      <section className="px-5 pb-24 sm:px-10 sm:pb-32">
        <div className="mx-auto grid max-w-[1440px] gap-14 lg:grid-cols-2">
          <Reveal>
            <StatusPill status={status} />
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
                className="inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-[13px] font-semibold uppercase tracking-[0.16em] text-black transition-transform active:scale-[0.97]"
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
    </>
  );
}
