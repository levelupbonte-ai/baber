import Lenis from 'lenis';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform
} from 'motion/react';
import { type ReactNode, useEffect, useRef, useState } from 'react';

const EASE = [0.22, 1, 0.36, 1] as const;

let lenis: Lenis | null = null;

/** Smooth, weighted scrolling (desktop and mobile), off for reduced motion. */
export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    let id = 0;
    const raf = (t: number) => {
      lenis?.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis?.destroy();
      lenis = null;
    };
  }, []);
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo({ top: 0, behavior: 'instant' });
}

/** Freezes the page behind the mobile menu. */
export function lockScroll(locked: boolean) {
  document.body.style.overflow = locked ? 'hidden' : '';
  if (locked) lenis?.stop();
  else lenis?.start();
}

/** Words slide up from behind a mask, one after the other. */
export function SplitWords({
  text,
  className,
  delay = 0,
  as: Tag = 'span',
  onView = true
}: {
  text: string;
  className?: string;
  delay?: number;
  as?: 'span' | 'h1' | 'h2' | 'p';
  onView?: boolean;
}) {
  const reduce = useReducedMotion();
  const lines = text.split('\n');
  let n = 0;
  const MotionTag = motion[Tag];
  return (
    <MotionTag
      className={className}
      aria-label={text.replace(/\n/g, ' ')}
      initial='hidden'
      {...(onView
        ? { whileInView: 'show', viewport: { once: true, margin: '0px 0px -8% 0px' } }
        : { animate: 'show' })}
    >
      {lines.map((line, li) => (
        <span key={li} className='block' aria-hidden>
          {line.split(' ').map((w, wi) => {
            const i = n++;
            return (
              <span key={wi} className='inline-block overflow-hidden pb-[0.06em] align-bottom'>
                <motion.span
                  className='inline-block'
                  variants={{
                    hidden: reduce ? { y: 0 } : { y: '110%', rotate: 4 },
                    show: { y: 0, rotate: 0, transition: { duration: 0.9, ease: EASE, delay: delay + i * 0.07 } }
                  }}
                >
                  {w}
                  {wi < line.split(' ').length - 1 ? ' ' : ''}
                </motion.span>
              </span>
            );
          })}
        </span>
      ))}
    </MotionTag>
  );
}

/** An image that drifts slower than the page and opens like a curtain. */
export function ParallaxImage({
  src,
  alt,
  className = '',
  strength = 12,
  eager = false
}: {
  src: string;
  alt: string;
  className?: string;
  strength?: number;
  eager?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);
  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      initial={reduce ? false : { clipPath: 'inset(18% 8% 18% 8% round 24px)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 16px)' }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1.2, ease: EASE }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        style={reduce ? undefined : { y, scale: 1 + strength / 50 }}
        className='absolute inset-0 size-full object-cover'
      />
    </motion.div>
  );
}

/** A soft dot that follows the mouse and grows over links (mouse only). */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [hover, setHover] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return;
    setEnabled(true);
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHover(!!(e.target as Element | null)?.closest('a, button'));
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [x, y]);
  if (!enabled) return null;
  return (
    <motion.div
      aria-hidden
      className='pointer-events-none fixed left-0 top-0 z-[70] rounded-full bg-white mix-blend-difference'
      style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
      animate={{ width: hover ? 56 : 12, height: hover ? 56 : 12 }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
    />
  );
}

/** First visit only: the wordmark rises, then the curtain lifts. */
export function Intro() {
  const [show, setShow] = useState(() => {
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
      return sessionStorage.getItem('essntl-intro') !== '1';
    } catch {
      return true;
    }
  });
  useEffect(() => {
    if (!show) return;
    try {
      sessionStorage.setItem('essntl-intro', '1');
    } catch {
      // private mode: the intro may show again, that's fine
    }
    const id = window.setTimeout(() => setShow(false), 1500);
    return () => window.clearTimeout(id);
  }, [show]);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key='intro'
          className='fixed inset-0 z-[80] flex items-center justify-center bg-black'
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className='overflow-hidden'>
            <motion.p
              className='font-wordmark text-[clamp(4rem,16vw,12rem)] font-bold uppercase leading-none text-white essntl-wordmark-glow'
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
            >
              ESSNTL
            </motion.p>
          </div>
          <motion.span
            className='absolute bottom-10 left-1/2 h-px w-40 -translate-x-1/2 origin-left bg-white/60'
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, ease: EASE }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Each page fades and lifts in; a black panel sweeps across between pages. */
export function PageTransition({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return (
    <>
      <motion.div
        aria-hidden
        className='pointer-events-none fixed inset-0 z-[60] origin-top bg-[#0d0d0d]'
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0, transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } }}
        exit={{ scaleY: 0 }}
      />
      <motion.div
        aria-hidden
        className='pointer-events-none fixed inset-0 z-[60] origin-bottom bg-[#0d0d0d]'
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1, transition: { duration: 0.45, ease: [0.76, 0, 0.24, 1] } }}
      />
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE, delay: 0.25 } }}
        exit={{ opacity: 0, transition: { duration: 0.3 } }}
      >
        {children}
      </motion.div>
    </>
  );
}
