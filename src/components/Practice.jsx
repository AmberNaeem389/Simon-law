import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { alsoPractices, practices, url } from '../data/site.js';
import { External, Kicker, Reveal, RuleLink, ease, Words } from './ui.jsx';

export default function Practice() {
  const [active, setActive] = useState(0);
  const current = practices[active];

  return (
    <section id="practice" className="grain relative bg-oxblood py-16 text-bone lg:py-24">
      <div className="wrap relative">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <Kicker className="text-copper">Practice areas</Kicker>
            <h2 className="h-section mt-6"><Words>When the harm is serious, <em className="text-copper">so is the work.</em></Words></h2>
          </Reveal>
          <Reveal delay={0.15} className="self-end lg:col-span-4">
            <p className="text-lg text-bone/80">For injured people, families, whistleblowers and businesses. Based in Missouri, with cases litigated nationwide.</p>
          </Reveal>
        </div>

        <div className="mt-10 lg:mt-16 lg:grid lg:grid-cols-12 lg:gap-14">
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-4/5 max-h-[68vh] w-full overflow-hidden bg-oxblood-deep">
                <AnimatePresence initial={false}>
                  <motion.img
                    key={current.img}
                    src={`/img/${current.img}.webp`}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover saturate-[0.65] sepia-[0.18]"
                    initial={{ clipPath: 'inset(0 0 100% 0)', scale: 1.12 }}
                    animate={{ clipPath: 'inset(0 0 0% 0)', scale: 1 }}
                    exit={{ opacity: 0.99 }}
                    transition={{ duration: 0.7, ease }}
                  />
                </AnimatePresence>
              </div>
              <p className="mt-5 flex items-baseline justify-between gap-4 border-b border-bone/25 pb-4">
                <span className="font-display text-xl ">{current.name}</span>
                <span className="label text-bone/60 tabular-nums">{active + 1} / {practices.length}</span>
              </p>
            </div>
          </div>

          <ul className="grid grid-cols-2 gap-x-3 gap-y-7 md:grid-cols-3 lg:col-span-7 lg:block lg:border-t lg:border-bone/25">
            {practices.map((p, i) => (
              <li key={p.name} className="lg:border-b lg:border-bone/25">
                <External
                  href={url(p.path)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group block lg:grid lg:grid-cols-[1fr_auto] lg:items-center lg:gap-4 lg:py-5"
                >
                  <img src={`/img/${p.img}.webp`} alt="" loading="lazy" className="aspect-4/3 w-full object-cover saturate-[0.65] lg:hidden" />
                  <span className="mt-3 block lg:mt-0">
                    <span className={`block font-display text-[clamp(1rem,1.9vw,1.65rem)] leading-tight transition-all duration-500 ease-out-soft ${active === i ? 'lg:translate-x-3 lg:text-copper lg:' : ''}`}>
                      {p.name}
                    </span>
                    <span className={`hidden text-bone/75 lg:mt-2 lg:grid lg:transition-all lg:duration-500 ${active === i ? 'lg:grid-rows-[1fr] lg:pl-3 lg:opacity-100' : 'lg:mt-0 lg:grid-rows-[0fr] lg:opacity-0'}`}>
                      <span className="max-w-lg overflow-hidden">{p.text}</span>
                    </span>
                  </span>
                  <ArrowUpRight className="hidden size-6 text-copper lg:block transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
                </External>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="label text-copper">Also</span>
            {alsoPractices.map(([name, path]) => (
              <External key={path} href={url(path)} className="link-line py-1">{name}</External>
            ))}
          </p>
          <RuleLink href={url('/practice-areas/')} className="self-start text-copper">All practice areas</RuleLink>
        </div>
      </div>
    </section>
  );
}
