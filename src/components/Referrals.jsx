import { ArrowRight } from 'lucide-react';
import { url } from '../data/site.js';
import { Kicker, Reveal, RuleLink, Words } from './ui.jsx';

const benefits = [
  ['Fee sharing', 'Co-counsel and referral fee arrangements, where permitted.'],
  ['Litigation costs', 'Once a case is referred, Simon Law typically covers the costs of litigating it.'],
  ['Case value', 'Trial attorneys who work to build the strongest possible case.'],
  ['Nationwide', 'We welcome referrals from attorneys across the country.'],
];

export default function Referrals({ onRefer }) {
  return (
    <section id="referrals" className="grain relative bg-oxblood py-16 text-bone lg:py-24">
      <div className="wrap relative grid gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <Kicker className="text-copper">Referring attorneys</Kicker>
          <h2 className="display mt-6 text-[clamp(1.9rem,3.4vw,3rem)]"><Words>Your client. <em className="text-copper">Our full weight.</em></Words></h2>
          <p className="mt-6 max-w-md text-bone/80">Long-standing referral relationships have produced millions of dollars in co-counsel and referral fees. Our team responds to referrals within 24 hours.</p>
          <div className="mt-9 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <a href="#contact" onClick={onRefer} className="btn btn-copper max-sm:w-full">Refer a case <ArrowRight aria-hidden="true" /></a>
            <RuleLink href={url('/referring-attorneys/')} className="text-bone">Partnership details</RuleLink>
          </div>
        </Reveal>
        <ul className="grid content-center gap-px bg-bone/25 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
          {benefits.map(([title, text], i) => (
            <Reveal as="li" key={title} delay={i * 0.08} className="bg-oxblood py-6 sm:p-8">
              <p className="font-display text-2xl ">{title}</p>
              <p className="mt-3 text-bone/75">{text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
