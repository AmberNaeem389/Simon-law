import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useMotionValueEvent } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { firm, nav, offices, sitemap, url } from '../data/site.js';
import { External, Magnetic, ease } from './ui.jsx';

export function Wordmark({ className = '' }) {
  return (
    <span className={`flex flex-col leading-none ${className}`}>
      <span className="font-display text-[1.3rem] font-extrabold tracking-[-0.035em] whitespace-nowrap">
        Simon <em className="font-medium">Law</em>
      </span>
      <span className="label mt-1 text-[0.46rem]! whitespace-nowrap opacity-70">{firm.tagline}</span>
    </span>
  );
}

function useActiveSection() {
  const [active, setActive] = useState('');
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    document.querySelectorAll('main > section[id]').forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  return active;
}

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hover, setHover] = useState(null);
  const menu = useRef(null);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  const active = useActiveSection();
  /* The bar steps aside while reading downward and returns on the first scroll up. */
  useMotionValueEvent(scrollY, 'change', (y) => {
    const delta = y - scrollY.getPrevious();
    setSolid(y > 40);
    if (Math.abs(delta) > 4) setHidden(delta > 0 && y > 500);
  });

  const openMenu = () => { menu.current.showModal(); setOpen(true); };
  const closeMenu = () => menu.current.close();
  /* Close first, then scroll: closing the dialog restores focus and can cancel a scroll already in flight. */
  const goTo = (hash) => (e) => {
    e.preventDefault();
    closeMenu();
    requestAnimationFrame(() => {
      const target = document.querySelector(hash);
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      target.scrollIntoView();
      window.history.pushState(null, '', hash);
    });
  };

  return (
    <>
      <motion.div aria-hidden="true" className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-copper" style={{ scaleX: progress }} />
      <motion.header
        className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4"
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: hidden && !open ? -110 : 0, opacity: 1 }}
        transition={{ duration: 0.6, ease }}
        onFocusCapture={() => setHidden(false)}
      >
        <div className={`mx-auto grid h-16 max-w-[1320px] grid-cols-[1fr_auto] items-center gap-4 rounded-full border pr-2 pl-5 backdrop-blur-xl transition-[background-color,border-color,color,box-shadow] duration-500 sm:pl-7 xl:grid-cols-[1fr_auto_1fr] ${solid ? 'border-ink/10 bg-bone/90 text-ink shadow-[0_18px_40px_-22px_rgb(26_19_17/0.45)]' : 'border-bone/15 bg-oxblood-deep/70 text-bone'}`}>
          <a href="#top" aria-label="Simon Law, back to top" className="justify-self-start"><Wordmark /></a>

          <nav aria-label="Primary" className="hidden items-center whitespace-nowrap xl:flex" onMouseLeave={() => setHover(null)}>
            {nav.map((item) => {
              const marked = (hover ?? active) === item.href;
              return (
                <a key={item.href} href={item.href} aria-current={active === item.href ? 'location' : undefined}
                  onMouseEnter={() => setHover(item.href)} onFocus={() => setHover(item.href)} onBlur={() => setHover(null)}
                  className="relative rounded-full px-4 py-2.5 text-[0.88rem] font-semibold">
                  {marked && (
                    <motion.span layoutId="nav-pill" aria-hidden="true" transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className={`absolute inset-0 rounded-full ${solid ? 'bg-ink/8' : 'bg-bone/15'}`} />
                  )}
                  <span className="relative">{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 justify-self-end">
            <a href={firm.tel} className="mr-2 hidden items-center gap-2 text-[0.85rem] font-semibold whitespace-nowrap tabular-nums 2xl:flex">
              <Phone className="size-4 text-copper" aria-hidden="true" />{firm.phone}
            </a>
            <a href={firm.tel} aria-label={`Call ${firm.phone}`} className="grid size-11 place-items-center rounded-full border border-current/20 sm:hidden">
              <Phone className="size-4" aria-hidden="true" />
            </a>
            <Magnetic className="max-sm:hidden!">
              <a href="#contact" className={`btn min-h-12! ${solid ? 'btn-dark' : 'btn-copper'}`}>
                Free consultation <ArrowRight aria-hidden="true" />
              </a>
            </Magnetic>
            <button type="button" onClick={openMenu} aria-haspopup="dialog" aria-expanded={open} aria-label="Menu"
              className={`grid size-11 place-items-center rounded-full border border-current/20 transition-colors duration-300 sm:size-12 ${solid ? 'hover:bg-ink hover:text-bone' : 'hover:bg-bone hover:text-ink'}`}>
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.header>

      <dialog ref={menu} onClose={() => setOpen(false)} aria-label="Site menu"
        className="m-0 h-dvh w-screen overflow-y-auto bg-oxblood-deep p-0 text-bone">
        <div className="wrap flex h-24 items-center justify-between">
          <Wordmark />
          <button type="button" onClick={closeMenu} className="flex h-11 items-center gap-2 rounded-full border border-bone/35 px-5 transition-colors duration-300 hover:bg-bone hover:text-ink">
            <X className="size-5" aria-hidden="true" /><span className="label">Close</span>
          </button>
        </div>
        <div className="wrap grid gap-12 pt-4 pb-16 lg:grid-cols-12">
          <nav aria-label="Sections" className="lg:col-span-5">
            <ol>
              {[...nav, { label: 'Contact', href: '#contact' }].map((item, i) => (
                <motion.li key={item.href} className="border-b border-bone/15"
                  initial={false}
                  animate={open ? { opacity: [0, 1], x: [-24, 0] } : { opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.5 }}>
                  <a href={item.href} onClick={goTo(item.href)} className="group flex items-baseline justify-between py-3">
                    <span className="display text-[clamp(1.75rem,3.6vw,2.75rem)] transition-all duration-500 group-hover:translate-x-3 group-hover:text-copper">{item.label}</span>
                    <ArrowRight className="size-5 self-center opacity-50 transition group-hover:translate-x-2 group-hover:opacity-100" aria-hidden="true" />
                  </a>
                </motion.li>
              ))}
            </ol>
          </nav>
          <div className="grid content-start gap-10 sm:grid-cols-3 lg:col-span-6 lg:col-start-7 lg:pt-6">
            {sitemap.map((group) => (
              <div key={group.title}>
                <h2 className="label text-copper">{group.title}</h2>
                <ul className="mt-4 space-y-1">
                  {group.links.map(([label, path]) => (
                    <li key={path}>
                      <External href={url(path)} className="inline-flex items-center gap-1.5 py-1.5 text-bone/85 hover:text-bone">
                        <span className="link-line">{label}</span><ArrowUpRight className="size-3.5 opacity-50" aria-hidden="true" />
                      </External>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="grid gap-6 border-t border-bone/15 pt-8 sm:col-span-3 sm:grid-cols-3">
              {offices.map((o) => (
                <p key={o.city}><span className="label block text-bone/60">{o.city}</span><a href={o.tel} className="font-display text-xl">{o.phone}</a></p>
              ))}
              <p><span className="label block text-bone/60" lang="es">Consulta gratuita</span><a href={firm.spanishTel} className="font-display text-xl">{firm.spanishPhone}</a></p>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
