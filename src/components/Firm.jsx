import { ArrowRight } from 'lucide-react';
import { url } from '../data/site.js';
import { Kicker, Photo, Reveal, RuleLink, Words } from './ui.jsx';

const promises = [
  ['You will be heard.', 'Your account of what happened is where the case begins.'],
  ['You will be cared for.', 'Dignity, compassion and dedication, whether you are in St. Louis or a thousand miles away.'],
  ['We will stand by your side.', 'Through the whole of the litigation process.'],
];

const fees = [
  ['Contingency', 'Legal fees only if we recover compensation for you. The percentage is agreed before proceedings begin.'],
  ['Flat rate', 'A defined fee, agreed up front.'],
  ['Flat + win bonus', 'A flat fee with an added bonus tied to winning.'],
  ['Hybrid', 'Arrangements shaped around the matter.'],
];

export default function Firm() {
  return (
    <section id="firm" className="overflow-hidden py-16 lg:py-24">
      <div className="wrap">
        <Reveal>
          <Kicker className="text-copper-deep">The firm</Kicker>
          <h2 className="display mt-6 text-[clamp(2rem,4.2vw,3.75rem)]"><Words>
            Big enough for the giants.<br />
            <em className="text-copper-deep">Small enough to know you.</em>
          </Words></h2>
        </Reveal>

        <div className="mt-10 grid gap-y-10 lg:mt-16 lg:grid-cols-12 lg:gap-x-10">
          <div className="relative lg:col-span-7">
            <Photo src="/img/conference.webp" alt="Simon Law attorney Anthony G. Simon discussing a case around a conference table" className="aspect-3/2" />
            <Photo src="/img/notes.webp" alt="Attorneys Timothy M. Cronin and Johnny M. Simon reviewing notes on a legal pad"
              className="relative z-10 -mt-12 ml-auto aspect-4/3 w-2/3 border-8 border-bone sm:-mt-24 sm:w-1/2 lg:-mr-24" drift={36} />
          </div>
          <Reveal className="lg:col-span-4 lg:col-start-9">
            <p className="font-display text-[1.75rem] leading-snug">
              John G. Simon founded the firm in 2001 on a simple approach: the client comes first, and every case is prepared as if it is headed to trial.
            </p>
            <p className="mt-6 text-muted">
              Today more than 50 professionals work from St. Louis and Kansas City. The structure is deliberate: the talent and financial strength to carry complex litigation against large corporations, with personal, efficient representation.
            </p>
            <blockquote className="mt-8 border-l-2 border-copper-deep pl-5 font-display text-xl ">
              Named one of the “winningest firms” in the United States by The National Law Journal.
            </blockquote>
            <RuleLink href={url('/about/')} className="mt-9 text-oxblood">Our story</RuleLink>
          </Reveal>
        </div>

        <div className="mt-16 lg:mt-24">
          <h3 className="label border-b border-ink pb-4">Three promises to every client</h3>
          <ul className="grid lg:grid-cols-3">
            {promises.map(([title, text], i) => (
              <Reveal as="li" delay={i * 0.12} key={title} className="border-b border-ink/20 py-6 lg:border-b-0 lg:py-9 lg:border-l lg:px-10 lg:first:border-l-0 lg:first:pl-0">
                <p className="display text-[clamp(1.35rem,1.9vw,1.7rem)] ">{title}</p>
                <p className="mt-5 max-w-sm text-muted">{text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>

      <div className="wrap mt-14 lg:mt-20">
        <div className="grid bg-parchment lg:grid-cols-12">
          <div className="p-7 sm:p-12 lg:col-span-5 lg:p-16">
            <Kicker className="text-copper-deep">Fees</Kicker>
            <h3 className="display mt-6 text-3xl lg:text-4xl">On contingency, no recovery means no fee.</h3>
            <p className="mt-6 text-muted">
              We discuss every arrangement with you up front. On contingency matters, our interests move with yours. Ask us how case costs and expenses are handled.
            </p>
            <a href="#contact" className="btn btn-dark mt-8">Ask about your case <ArrowRight aria-hidden="true" /></a>
          </div>
          <dl className="border-ink/20 px-7 pb-8 sm:px-12 lg:col-span-7 lg:border-l lg:p-16">
            {fees.map(([name, text]) => (
              <div key={name} className="grid gap-1 border-t border-ink/20 py-4 sm:py-6 first:border-t-0 sm:grid-cols-[13rem_1fr] sm:gap-6">
                <dt className="font-display text-xl">{name}</dt>
                <dd className="text-muted">{text}</dd>
              </div>
            ))}
            <RuleLink href={url('/about/contingency-fees/')} className="mt-3 text-oxblood">How fees work</RuleLink>
          </dl>
        </div>
      </div>
    </section>
  );
}
