import { community, podcasts, url } from '../data/site.js';
import { External, Kicker, Photo, Reveal, RuleLink, Words } from './ui.jsx';

export default function Beyond() {
  return (
    <section id="beyond" className="border-t border-ink/20 py-16 lg:py-24">
      <div className="wrap">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <Kicker className="text-copper-deep">Podcasts</Kicker>
            <h2 className="display mt-6 text-[clamp(1.9rem,3.2vw,2.9rem)]"><Words>Trial lawyers, <em className="text-copper-deep">thinking out loud.</em></Words></h2>
          </Reveal>
          <RuleLink href={url('/podcasts/')} className="self-start text-oxblood lg:self-auto">All podcasts</RuleLink>
        </div>

        <ul className="mt-10 grid gap-6 md:mt-14 md:grid-cols-3 md:gap-8">
          {podcasts.map((p, i) => (
            <Reveal as="li" key={p.name} delay={i * 0.1} className={i === 1 ? 'md:mt-16' : ''}>
              <External href={url(p.path)} className="group grid grid-cols-[7rem_1fr] items-start gap-4 md:block">
                <span className="block aspect-square overflow-hidden bg-ink md:aspect-3/2">
                  <img src={`/img/${p.img}.webp`} alt="" loading="lazy" className={`h-full w-full transition-transform duration-700 ease-out-soft group-hover:scale-105 ${p.img === 'pod-doctors' ? 'object-contain' : 'object-cover'}`} />
                </span>
                <span className="block">
                <span className="block font-display text-xl md:mt-5 md:text-2xl"><span className="link-line">{p.name}</span></span>
                <span className="mt-2 block text-sm text-muted md:mt-3 md:text-base">{p.text}</span>
                <span className="label mt-3 block text-copper-deep">Listen now ↗</span>
                </span>
              </External>
            </Reveal>
          ))}
        </ul>

        <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12">
          <Photo src="/img/founder.webp" alt="John G. Simon smiling while working with colleagues" className="aspect-3/2 lg:col-span-6" />
          <div className="lg:col-span-5 lg:col-start-8">
            <Kicker className="text-copper-deep">Community</Kicker>
            <h3 className="display mt-5 text-3xl">Neighbors first.</h3>
            <ul className="mt-8 border-t border-ink">
              {community.map(([name, text]) => (
                <li key={name} className="border-b border-ink/20 py-5">
                  <p className="font-display text-xl">{name}</p>
                  <p className="mt-1 text-muted">{text}</p>
                </li>
              ))}
            </ul>
            <RuleLink href={url('/about/community-involvement/')} className="mt-7 text-oxblood">Community involvement</RuleLink>
          </div>
        </div>
      </div>
    </section>
  );
}
