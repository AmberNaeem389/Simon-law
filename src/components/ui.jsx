import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { cloneElement, isValidElement, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';

export const ease = [0.22, 1, 0.36, 1];

export function Reveal({ children, delay = 0, className, as = 'div' }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </Tag>
  );
}

const word = {
  hidden: { opacity: 0, y: '0.45em', filter: 'blur(8px)' },
  shown: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease } },
};

function splitWords(node) {
  if (Array.isArray(node)) return node.map((n, i) => <span key={i}>{splitWords(n)}</span>);
  if (typeof node === 'string') {
    return node.split(/(\s+)/).map((part, i) =>
      part.trim() ? <motion.span key={i} variants={word} className="inline-block">{part}</motion.span> : part && ' ');
  }
  if (isValidElement(node) && node.props.children) return cloneElement(node, undefined, splitWords(node.props.children));
  return node;
}

/* Headline that resolves word by word, on load or when scrolled into view. */
export function Words({ children, onLoad = false, delay = 0 }) {
  const reduce = useReducedMotion();
  const trigger = onLoad ? { animate: 'shown' } : { whileInView: 'shown', viewport: { once: true, amount: 0.3 } };
  return (
    <motion.span className="block" initial={reduce ? false : 'hidden'} {...trigger}
      variants={{ shown: { transition: { staggerChildren: 0.07, delayChildren: delay } } }}>
      {splitWords(children)}
    </motion.span>
  );
}

/* Lets a call to action lean gently toward a mouse pointer. */
export function Magnetic({ children, className = '' }) {
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 170, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 170, damping: 18 });
  const move = (e) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.16);
    y.set((e.clientY - r.top - r.height / 2) * 0.28);
  };
  return (
    <motion.span className={`inline-grid ${className}`} style={{ x, y }} onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </motion.span>
  );
}

/* Photograph that wipes open on scroll and drifts very slightly. */
export function Photo({ src, alt, className = '', imgClass = '', drift = 24 }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [-drift, drift]);
  return (
    // The static wrapper is observed: a fully clipped element never reports as in view.
    <motion.div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      initial={reduce ? false : 'hidden'}
      whileInView="shown"
      viewport={{ once: true, amount: 0.2 }}
    >
      <motion.div
        className="absolute inset-0"
        variants={{ hidden: { clipPath: 'inset(100% 0 0 0)' }, shown: { clipPath: 'inset(0% 0 0 0)' } }}
        transition={{ duration: 1.1, ease }}
      >
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          style={reduce ? undefined : { y, scale: 1.1 }}
          className={`h-full w-full object-cover ${imgClass}`}
        />
      </motion.div>
    </motion.div>
  );
}

export function Kicker({ children, className = '' }) {
  return (
    <p className={`label flex items-center gap-4 ${className}`}>
      <span aria-hidden="true" className="h-px w-10 bg-current" />
      {children}
    </p>
  );
}

export function External({ href, children, className = '', ...rest }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...rest}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function RuleLink({ href, children, className = '' }) {
  return (
    <External href={href} className={`link-rule ${className}`}>
      {children}
      <ArrowUpRight aria-hidden="true" />
    </External>
  );
}
