import { useState } from 'react';
import { rankings, url } from '../data/site.js';
import { Kicker, Reveal, RuleLink, Words } from './ui.jsx';

export default function Recognition() {
  const [all, setAll] = useState(false);
  return (
    <section id="recognition" className="py-16 lg:py-24">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal className="lg:sticky lg:top-28">
            <Kicker className="text-copper-deep">Recognition</Kicker>
            <h2 className="display mt-6 text-[clamp(1.9rem,3.2vw,2.9rem)]"><Words>Ranked by the profession.</Words></h2>
            <p className="mt-6 max-w-md text-muted">
              Simon Law is included in U.S. News – Best Lawyers® Best Law Firms. Its top-ranked areas include plaintiffs’ personal injury litigation, plaintiffs’ product liability litigation, and patent and intellectual property litigation.
            </p>
            <p className="mt-6 max-w-md text-muted">John G. Simon was inducted into the Inner Circle of Advocates in 2014.</p>
            <RuleLink href={url('/about/honors-awards/')} className="mt-8 text-oxblood">Honors &amp; awards</RuleLink>
          </Reveal>
        </div>
        <div className="lg:col-span-7">
          <p className="label border-b border-ink pb-4">2025 Best Law Firms® rankings</p>
          {rankings.map(([tier, areas], i) => (
            <Reveal key={tier} className={`grid gap-3 border-b border-ink/20 py-6 sm:grid-cols-[12rem_1fr] ${!all && i > 1 ? 'max-md:hidden' : ''}`}>
              <h3 className="text-xl  text-copper-deep">{tier}</h3>
              <ul className="space-y-1.5">
                {areas.map((a) => <li key={a}>{a}</li>)}
              </ul>
            </Reveal>
          ))}
          {!all && (
            <button type="button" onClick={() => setAll(true)} className="btn btn-ghost-dark mt-5 w-full md:hidden">Show all rankings</button>
          )}
        </div>
      </div>
    </section>
  );
}
