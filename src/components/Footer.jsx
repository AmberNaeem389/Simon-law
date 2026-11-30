import { ArrowUp } from 'lucide-react';
import { disclaimer, firm, legal, offices, practices, sitemap, socials, url } from '../data/site.js';
import { External } from './ui.jsx';

function Column({ title, links }) {
  return (
    <div>
      <h2 className="label text-copper">{title}</h2>
      <ul className="mt-5 space-y-0.5">
        {links.map(([label, path]) => (
          <li key={path}><External href={url(path)} className="inline-block py-1.5 text-[0.93rem] text-bone/75 hover:text-bone"><span className="link-line">{label}</span></External></li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-oxblood-deep pt-20 pb-28 text-bone sm:pb-12 lg:pt-28">
      <div className="wrap">
        <div className="grid gap-12 border-b border-bone/20 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-display text-2xl ">{firm.tagline}.</p>
            {offices.map((o) => (
              <p key={o.city} className="mt-7 text-bone/75">
                <span className="label block text-bone/55">{o.city}</span>
                {o.street}, {o.region}<br /><a href={o.tel} className="text-bone">{o.phone}</a>
              </p>
            ))}
            <p className="mt-7 text-bone/75">
              <a href={`mailto:${firm.email}`} className="text-bone underline underline-offset-4">{firm.email}</a><br />
              <span lang="es">Consulta gratuita:</span> <a href={firm.spanishTel} className="text-bone">{firm.spanishPhone}</a>
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 lg:col-span-8 lg:grid-cols-4">
            <Column title="Practice" links={practices.map((p) => [p.name, p.path])} />
            {sitemap.map((g) => <Column key={g.title} title={g.title} links={g.links} />)}
          </div>
        </div>

        <p aria-hidden="true" className="display border-b border-bone/20 py-6 text-center text-[12vw] leading-none! whitespace-nowrap text-copper 2xl:text-[11rem]">
          Simon <em>Law</em>
        </p>

        <div className="flex flex-col gap-6 py-8 lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-wrap gap-x-7 gap-y-2">
            {socials.map(([label, href]) => <li key={label}><External href={href} className="label link-line inline-block py-2">{label}</External></li>)}
          </ul>
          <a href="#top" className="label flex items-center gap-2 self-start py-2 lg:self-auto">Back to top <ArrowUp className="size-4" aria-hidden="true" /></a>
        </div>
        <p className="max-w-5xl text-xs leading-relaxed text-bone/60">{disclaimer}</p>
        <div className="mt-8 flex flex-col gap-4 text-xs text-bone/70 lg:flex-row lg:justify-between">
          <p>© {new Date().getFullYear()} {firm.legalName}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legal.map(([label, path]) => <li key={path}><External href={url(path)} className="link-line inline-block py-1">{label}</External></li>)}
          </ul>
        </div>
      </div>
    </footer>
  );
}
