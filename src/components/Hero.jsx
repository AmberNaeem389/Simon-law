import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Play } from 'lucide-react';
import { firm, verdicts, welcomeVideo } from '../data/site.js';
import { Magnetic, Words, ease } from './ui.jsx';

export default function Hero({ onPlay }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const fade = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease },
  });

  return (
    <section ref={ref} id="top" className="grain relative isolate flex flex-col overflow-hidden bg-oxblood-deep text-bone lg:min-h-[max(100svh,720px)]">
      {/* Photograph: full-width band on small screens, right-hand plate on desktop */}
      <div className="relative h-[44svh] min-h-80 overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[54%]">
        <motion.div className="absolute inset-0" style={reduce ? undefined : { y }}>
          <img
            src="/img/hero.webp"
            alt="John G. Simon in conversation with a client at the Simon Law office"
            fetchPriority="high"
            className="hero-photo h-full w-full object-cover object-[30%_30%] lg:object-[0%_30%]"
          />
        </motion.div>
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-oxblood-deep via-transparent to-oxblood-deep/55 lg:bg-linear-to-r lg:via-oxblood-deep/15 lg:via-40% lg:to-transparent" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden h-2/5 bg-linear-to-t from-oxblood-deep to-transparent lg:block" />

        <motion.button
          type="button"
          onClick={() => onPlay(welcomeVideo)}
          className="group absolute right-4 bottom-4 flex items-center gap-3 rounded-full border border-bone/20 bg-oxblood-deep/60 p-1.5 text-left backdrop-blur-md transition-colors duration-300 hover:bg-oxblood-deep/90 sm:right-8 lg:top-[56%] lg:right-12 lg:bottom-auto lg:pr-6"
          {...fade(1)}
        >
          <span className="relative grid size-12 place-items-center rounded-full bg-copper text-ink transition-transform duration-500 group-hover:scale-105">
            {!reduce && (
              <motion.span aria-hidden="true" className="absolute inset-0 rounded-full border border-copper"
                animate={{ scale: [1, 1.55], opacity: [0.8, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }} />
            )}
            <Play className="size-4 translate-x-px fill-current" aria-hidden="true" />
          </span>
          <span className="max-lg:sr-only">
            <span className="block text-sm font-semibold">Meet John Simon</span>
            <span className="block text-xs text-bone/70">A two-minute welcome</span>
          </span>
        </motion.button>
      </div>

      <div className="wrap relative flex flex-1 flex-col justify-center pb-10 lg:pt-32 lg:pb-10">
        <motion.p className="label mb-5 inline-flex items-center gap-2.5 self-start rounded-full border border-bone/20 bg-bone/5 px-4 py-2 text-copper" {...fade(0.15)}>
          <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
          <span><span className="max-sm:sr-only">Trial lawyers · </span>St. Louis &amp; Kansas City<span className="max-sm:sr-only"> · Since 2001</span></span>
        </motion.p>
        <h1 className="display text-[clamp(2.5rem,11vw,3.6rem)] lg:text-[clamp(3.25rem,min(5.2vw,9svh),4.75rem)]">
          <Words onLoad delay={0.2}>
            Where cases <br />become <em className="text-copper">causes.</em>
          </Words>
        </h1>
        <motion.p className="mt-5 max-w-md text-base text-bone/80 lg:text-[1.05rem]" {...fade(0.55)}>
          We prepare every case as if it’s headed to trial, and we stay beside the people behind it from the first call to the last.
        </motion.p>
        <motion.div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center" {...fade(0.7)}>
          <Magnetic>
            <a href="#contact" className="btn btn-copper min-h-14!">Get a free consultation <ArrowRight aria-hidden="true" /></a>
          </Magnetic>
          <a href={firm.tel} className="btn btn-ghost-light min-h-14!">Call {firm.phone} <ArrowUpRight aria-hidden="true" /></a>
        </motion.div>
        <motion.ul className="mt-5 flex flex-col gap-x-6 gap-y-1.5 text-sm text-bone/70 sm:flex-row" {...fade(0.85)}>
          <li className="flex items-center gap-2"><Check className="size-4 text-copper" aria-hidden="true" />No cost to speak with an attorney</li>
          <li className="flex items-center gap-2"><Check className="size-4 text-copper" aria-hidden="true" />
            <a href={firm.spanishTel} lang="es" className="link-line">Español {firm.spanishPhone}</a>
          </li>
        </motion.ul>
      </div>

      {/* Docket strip */}
      <div className="relative border-t border-bone/15">
        <ul className="wrap grid grid-cols-2 lg:grid-cols-4">
          {verdicts.map((v, i) => (
            <motion.li key={v.amount} {...fade(0.8 + i * 0.1)}
              className={`border-bone/15 ${i % 2 ? 'border-l pl-5' : 'pr-5'} ${i > 1 ? 'border-t lg:border-t-0' : ''} ${i ? 'lg:border-l lg:pl-8' : ''}`}>
              <a href="#results" className="group block py-4 transition-transform duration-500 ease-out-soft hover:-translate-y-1 lg:py-5">
                <span className="figure block text-[clamp(1.6rem,2.6vw,2.4rem)] transition-colors duration-300 group-hover:text-copper">{v.amount}<span className="ml-1.5 text-[0.45em] font-medium tracking-normal">million</span></span>
                <span className="label mt-1.5 block text-[0.6rem]! text-bone/65">{v.type}</span>
              </a>
            </motion.li>
          ))}
        </ul>
        <p className="wrap pb-3 text-xs text-bone/55">Jury verdicts. Past results afford no guarantee of future results; every case is judged on its own merits.</p>
      </div>
    </section>
  );
}
