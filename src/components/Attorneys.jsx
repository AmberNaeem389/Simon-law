import { useState } from 'react';
import { attorneys, url } from '../data/site.js';
import { External, Kicker, Reveal, RuleLink, Words } from './ui.jsx';

export default function Attorneys() {
  const [all, setAll] = useState(false);
  return (
    <section id="attorneys" className="bg-ink py-16 text-bone lg:py-24">
      <div className="wrap">
        <ul id="attorney-list" className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 md:grid-cols-4 lg:grid-cols-6">
          <li className="col-span-2 flex flex-col justify-end pb-4 md:col-span-4 lg:col-span-2 lg:pr-6 lg:pb-0">
            <Reveal>
              <Kicker className="text-copper">Sixteen attorneys</Kicker>
              <h2 className="display mt-6 text-[clamp(1.9rem,2.9vw,2.6rem)]"><Words>The people <em className="text-copper">across the table.</em></Words></h2>
              <p className="mt-5 max-w-md text-bone/75">Trial and appellate lawyers recognized by local, state and national organizations.</p>
              <RuleLink href={url('/meet-our-attorneys/')} className="mt-6 text-copper">Full biographies</RuleLink>
            </Reveal>
          </li>
          {attorneys.map((a, i) => (
            <Reveal as="li" key={a.name} delay={(i % 4) * 0.07} className={!all && i >= 6 ? 'max-md:hidden' : ''}>
              <External href={a.href} className="group block">
                <span className="block aspect-4/5 overflow-hidden bg-oxblood">
                  <img src={`/img/team-${a.img}.webp`} alt={`Portrait of ${a.name}`} loading="lazy" decoding="async" className="portrait h-full w-full object-cover object-top" />
                </span>
                <span className="mt-4 block font-display text-[1.35rem] leading-tight"><span className="link-line">{a.name}</span></span>
                <span className="mt-1.5 block text-[0.8rem] leading-snug text-bone/65">{a.focus}</span>
              </External>
            </Reveal>
          ))}
        </ul>
        {!all && (
          <button type="button" onClick={() => setAll(true)} aria-controls="attorney-list" className="btn btn-ghost-light mt-10 w-full md:hidden">
            Show all {attorneys.length} attorneys
          </button>
        )}
      </div>
    </section>
  );
}
