import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { confidential, moreVerdicts, url, verdicts } from '../data/site.js';
import { Kicker, Reveal, RuleLink, ease, Words } from './ui.jsx';

export default function Results() {
  const [open, setOpen] = useState(0);
  const [all, setAll] = useState(false);
  return (
    <section id="results" className="py-16 lg:py-24">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <Kicker className="text-copper-deep">The record</Kicker>
            <h2 className="h-section mt-6"><Words>Four verdicts. Nearly <em className="text-copper-deep">two billion</em> dollars.</Words></h2>
          </Reveal>
          <Reveal delay={0.15} className="self-end lg:col-span-4">
            <p className="text-lg text-muted">
              Won within a recent twenty-month span. Behind each figure is a person, a family or a business, and conduct that a jury decided could not stand.
            </p>
          </Reveal>
        </div>

        <ol className="mt-10 border-t border-ink lg:mt-16">
          {verdicts.map((v, i) => {
            const isOpen = open === i;
            return (
              <li key={v.amount} className={`border-b border-ink/20 transition-colors duration-500 ${isOpen ? 'bg-parchment' : 'hover:bg-parchment/60'}`}>
                <h3>
                  <button type="button" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} aria-controls={`verdict-${i}`}
                    className="grid w-full grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 py-5 text-left lg:grid-cols-12 lg:px-6 lg:py-7">
                    <span className="figure col-span-1 text-[clamp(2.4rem,4.6vw,4rem)] lg:col-span-5">
                      {v.amount}<span className="ml-1 text-[0.38em]  tracking-normal text-copper-deep">million</span>
                    </span>
                    <span className="order-3 col-span-2 lg:order-none lg:col-span-6">
                      <span className="label block text-copper-deep">{v.type}</span>
                      <span className="mt-2 block font-display text-[clamp(1.1rem,1.7vw,1.45rem)] leading-tight">{v.title}</span>
                    </span>
                    <span className="grid size-12 place-items-center justify-self-end rounded-full border border-ink/30 lg:col-span-1">
                      <Plus className={`size-5 transition-transform duration-500 ${isOpen ? 'rotate-45' : ''}`} aria-hidden="true" />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div id={`verdict-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.55, ease }} className="overflow-hidden">
                      <div className="grid pb-10 lg:grid-cols-12 lg:px-6">
                        <div className="lg:col-span-6 lg:col-start-6">
                          <p className="max-w-2xl text-lg leading-relaxed">{v.story}</p>
                          <RuleLink href={v.href} className="mt-6 text-oxblood">Read the case</RuleLink>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ol>

        <div className="mt-14 grid gap-12 lg:mt-24 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h3 className="display text-2xl lg:text-3xl">And the work between headlines.</h3>
            <ul className="mt-8 space-y-6">
              {moreVerdicts.map((m) => (
                <li key={m.amount} className="border-l-2 border-copper-deep pl-5">
                  <span className="figure block text-3xl">{m.amount}</span>
                  <span className="mt-2 block font-medium">{m.title}</span>
                  <span className="text-sm text-muted">{m.type}</span>
                </li>
              ))}
            </ul>
            <RuleLink href={url('/case-results/')} className="mt-9 text-oxblood">All case results</RuleLink>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
            <p className="label border-b border-ink pb-4">Selected confidential results</p>
            <dl>
              {confidential.map(([amount, type], i) => (
                <div key={i} className={`flex items-baseline gap-4 border-b border-ink/15 py-3 ${!all && i > 4 ? 'max-md:hidden' : ''}`}>
                  <dt className="order-3 shrink-0 font-display text-2xl tabular-nums">{amount}</dt>
                  <dd className="order-1">{type}</dd>
                  <span aria-hidden="true" className="order-2 min-w-4 flex-1 border-b border-dotted border-ink/35" />
                </div>
              ))}
            </dl>
            {!all && (
              <button type="button" onClick={() => setAll(true)} className="btn btn-ghost-dark mt-5 w-full md:hidden">Show all {confidential.length} results</button>
            )}
            <p className="mt-5 text-sm text-muted">Past results afford no guarantee of future results. Each outcome depends on its particular facts.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
