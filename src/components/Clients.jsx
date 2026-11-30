import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { url, voices } from '../data/site.js';
import { Kicker, Reveal, RuleLink, ease, Words } from './ui.jsx';

export default function Clients({ onPlay }) {
  const [active, setActive] = useState(0);
  const v = voices[active];
  return (
    <section id="clients" className="bg-parchment py-16 lg:py-24">
      <div className="wrap">
        <Reveal className="max-w-4xl">
          <Kicker className="text-copper-deep">Clients &amp; co-counsel</Kicker>
          <h2 className="h-section mt-6"><Words>Hear it from the people <em className="text-copper-deep">who were there.</em></Words></h2>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <button type="button" onClick={() => onPlay({ id: v.video, title: `${v.name}, ${v.role}`, open: v.open, poster: v.img, watch: url('/about/testimonials/') })}
              aria-label={`Play video: ${v.name}`} className="group relative block aspect-4/3 w-full overflow-hidden bg-ink sm:aspect-video">
              <AnimatePresence initial={false}>
                <motion.img key={v.img} src={`/img/${v.img}.webp`} alt="" loading="lazy"
                  initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7, ease }}
                  className="absolute inset-0 h-full w-full object-cover" />
              </AnimatePresence>
              <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-ink/70 to-transparent to-55%" />
              <span className="absolute bottom-5 left-5 flex items-center gap-4 text-bone sm:bottom-8 sm:left-8">
                <span className="grid size-16 place-items-center rounded-full bg-copper text-ink transition-transform duration-300 group-hover:scale-110">
                  <Play className="size-5 translate-x-0.5 fill-current" aria-hidden="true" />
                </span>
                <span className="label">Watch the video</span>
              </span>
            </button>
            <div aria-live="polite" className="mt-6 grid gap-3 sm:grid-cols-[16rem_1fr] sm:gap-8">
              <p><span className="block font-display text-2xl">{v.name}</span><span className="label text-copper-deep">{v.role}</span></p>
              <p className="text-lg text-muted">{v.text}</p>
            </div>
          </div>

          <ul aria-label="Choose a testimonial" className="grid grid-cols-2 content-start gap-x-4 border-t border-ink lg:col-span-4 lg:grid-cols-1">
            {voices.map((item, i) => (
              <li key={item.name} className="border-b border-ink/20">
                <button type="button" onClick={() => setActive(i)} aria-pressed={active === i}
                  className="group flex w-full items-center gap-4 py-3 text-left">
                  <img src={`/img/${item.img}.webp`} alt="" loading="lazy" className={`size-12 shrink-0 object-cover transition ${active === i ? '' : 'grayscale group-hover:grayscale-0'}`} />
                  <span className={`font-display text-lg leading-tight transition lg:text-xl ${active === i ? 'text-copper-deep ' : ''}`}>{item.name}</span>
                  <span aria-hidden="true" className={`ml-auto hidden size-2 rounded-full bg-copper-deep transition lg:block ${active === i ? 'opacity-100' : 'opacity-0'}`} />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14 grid gap-10 border-t border-ink pt-10 lg:mt-20 lg:grid-cols-12">
          <Reveal as="figure" className="lg:col-span-6">
            <blockquote className="font-display text-[clamp(1.15rem,1.7vw,1.45rem)] leading-snug">
              “Mr. Simon and his team were professional, knowledgeable, and displayed that exceptional aspect of empathy that made all the difference.”
            </blockquote>
            <figcaption className="label mt-6 text-muted">Current client, about Johnny M. Simon · motor vehicle accident</figcaption>
          </Reveal>
          <Reveal as="figure" delay={0.12} className="lg:col-span-4 lg:col-start-8">
            <blockquote className="font-display text-[clamp(1.15rem,1.7vw,1.45rem)] leading-snug ">“They’re at the top of their game at what they do.”</blockquote>
            <figcaption className="label mt-6 text-muted">Scott Rosenblum · criminal defense attorney &amp; referral partner</figcaption>
            <RuleLink href={url('/about/testimonials/')} className="mt-8 text-oxblood">More testimonials</RuleLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
