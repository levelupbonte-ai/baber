import { motion, useReducedMotion } from 'motion/react';
import { BarberCard, PageHero } from '../components/ui';
import { ParallaxImage, SplitWords } from '../components/anim';
import { BARBERS, SHOP } from '../data/shop';

export function BarbersPage() {
  const reduce = useReducedMotion();
  return (
    <>
      <PageHero
        index="01"
        label="The barbers"
        title={'All the\nbarbers.'}
        intro={`${BARBERS.length} barbers, one shop. Every barber runs their own book: open a profile, then book straight on their page.`}
      />
      <section className="px-5 pb-12 sm:px-10 sm:pb-16">
        <div className="mx-auto grid max-w-[1440px] items-end gap-8 lg:grid-cols-12">
          <figure className="lg:col-span-7">
            <ParallaxImage src={SHOP.photos.crew} alt="The ESSNTL BARBERS crew" className="aspect-[4/3]" strength={5} />
            <figcaption className="mt-4 text-[12px] uppercase tracking-[0.22em] text-white/50">The crew</figcaption>
          </figure>
          <div className="lg:col-span-4 lg:col-start-9 lg:pb-10">
            <SplitWords
              as="p"
              text={`${BARBERS.length} barbers.\nOne roof.`}
              className="font-wordmark text-[clamp(2.6rem,6vw,5rem)] font-bold uppercase leading-[0.9] text-white"
            />
            <p className="mt-4 max-w-sm text-white/60">Pick the one whose work you like below, or walk in and take the next free chair.</p>
          </div>
        </div>
      </section>
      <section className="px-5 pb-24 sm:px-10 sm:pb-32">
        <ul className="mx-auto grid max-w-[1440px] grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-3 xl:grid-cols-4">
          {BARBERS.map((b, i) => (
            <BarberCard key={b.handle} barber={b} index={i} />
          ))}
          <motion.li
            className="flex min-h-[156px] flex-col justify-between gap-5 bg-black p-4 sm:min-h-[210px] sm:p-7 lg:col-span-2 xl:col-span-3"
            initial={reduce ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="text-[11px] uppercase tracking-[0.2em] text-white/40 sm:text-[12px]">No appointment?</span>
            <div>
              <p className="font-wordmark text-[2rem] font-bold uppercase leading-none text-white sm:text-4xl">Walk-ins welcome</p>
              <p className="mt-2 text-[12px] text-white/60 sm:mt-3 sm:text-sm">Come by, the next free chair is yours.</p>
            </div>
          </motion.li>
        </ul>
      </section>
    </>
  );
}
