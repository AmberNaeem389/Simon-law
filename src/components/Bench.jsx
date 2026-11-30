import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const words = '“You had some of the best lawyering we’ve ever seen in this courthouse.”'.split(' ');

function Word({ progress, range, children }) {
  const opacity = useTransform(progress, range, [0.35, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

/* The judge's remark, read into focus as the visitor scrolls. */
export default function Bench() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'start 0.3'] });
  return (
    <section aria-label="A remark from the bench" className="grain relative overflow-hidden bg-copper text-ink">
      <figure ref={ref} className="wrap relative py-16 lg:py-24">
        <p className="label">From the bench</p>
        <blockquote className="display mt-8 max-w-[22ch] text-[clamp(1.9rem,4vw,3.6rem)] sm:max-w-[24ch]">
          <p>
            {reduce
              ? words.join(' ')
              : words.map((w, i) => (
                  <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>
                ))}
          </p>
        </blockquote>
        <figcaption className="mt-12 grid gap-4 border-t border-ink/40 pt-6 lg:grid-cols-12">
          <span className="font-display text-xl lg:col-span-5">The presiding judge, to the jury</span>
          <span className="max-w-xl lg:col-span-6 lg:col-start-7">
            Said at the close of the trucking underride trial that ended in a $462 million verdict for Simon Law’s clients.
          </span>
        </figcaption>
      </figure>
    </section>
  );
}
