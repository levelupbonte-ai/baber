import { motion, useReducedMotion } from 'motion/react';
import { BarberCard, PageHero } from '../components/ui';
import { BARBERS } from '../data/shop';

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
      <section className="px-5 pb-24 sm:px-10 sm:pb-32">
        <ul className="mx-auto grid max-w-[1440px] grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {BARBERS.map((b, i) => (
            <BarberCard key={b.handle} barber={b} index={i} />
          ))}
          <motion.li
            className="flex min-h-[132px] flex-col justify-between gap-6 bg-black p-5 sm:min-h-[210px] sm:p-7 lg:col-span-2 xl:col-span-3"
            initial={reduce ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="text-[12px] uppercase tracking-[0.2em] text-white/40">No appointment?</span>
            <div>
              <p className="font-wordmark text-4xl font-bold uppercase leading-none text-white">Walk-ins welcome</p>
              <p className="mt-3 text-sm text-white/60">Come by, the next free chair is yours.</p>
            </div>
          </motion.li>
        </ul>
      </section>
    </>
  );
}
