import { useState } from 'react';
import { ArrowRight, Copy, MapPin } from 'lucide-react';
import { attorneys, caseTypes, firm, offices, sources, url } from '../data/site.js';
import { External, Kicker, Photo, Reveal, Magnetic, Words } from './ui.jsx';

/* Set VITE_FORM_ENDPOINT to POST enquiries to the firm's intake system.
   Without it, the form prepares an email in the visitor's own mail app. */
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT;

const empty = { first: '', last: '', phone: '', email: '', type: '', source: '', attorney: '', details: '', referral: '', sms: false };

function validate(d) {
  const e = {};
  if (!d.first.trim()) e.first = 'Enter your first name.';
  if (!d.last.trim()) e.last = 'Enter your last name.';
  if (d.phone.replace(/\D/g, '').length < 10) e.phone = 'Enter a phone number with area code.';
  if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) e.email = 'Check the email address.';
  if (!d.type) e.type = 'Choose the closest case type.';
  return e;
}

const toText = (d) =>
  [
    `Name: ${d.first} ${d.last}`,
    `Phone: ${d.phone}`,
    `Email: ${d.email || 'No email address'}`,
    `Type of case: ${d.type}`,
    d.source && `How I heard about the firm: ${d.source}`,
    d.attorney && `Referred to attorney: ${d.attorney}`,
    d.referral && `If the firm cannot take my case, refer me elsewhere: ${d.referral}`,
    `SMS consent: ${d.sms ? 'Yes' : 'No'}`,
    '',
    d.details,
  ].filter((l) => l !== false && l !== undefined).join('\n');

function Field({ id, label, error, children, className = '' }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="label text-muted">{label}</label>
      {children}
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-copper-deep">{error}</p>}
    </div>
  );
}

export default function Contact({ caseType, setCaseType }) {
  const [data, setData] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const values = { ...data, type: caseType };

  const set = (key) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    if (key === 'type') setCaseType(value);
    else setData((d) => ({ ...d, [key]: value }));
    setErrors((x) => ({ ...x, [key]: undefined }));
    setStatus(null);
  };
  const bind = (key) => ({
    id: key, name: key, value: values[key], onChange: set(key), className: 'field',
    'aria-invalid': Boolean(errors[key]), 'aria-describedby': errors[key] ? `${key}-error` : undefined,
  });

  async function submit(e) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) { document.getElementById(first)?.focus(); return; }

    if (ENDPOINT) {
      setStatus({ kind: 'sending' });
      try {
        const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values) });
        if (!res.ok) throw new Error(res.status);
        setStatus({ kind: 'sent' });
        setData(empty);
        setCaseType('');
      } catch {
        setStatus({ kind: 'failed' });
      }
      return;
    }
    const href = `mailto:${firm.email}?subject=${encodeURIComponent(`Consultation request: ${values.type}`)}&body=${encodeURIComponent(toText(values))}`;
    setStatus({ kind: 'ready', href, text: toText(values) });
    window.location.href = href;
  }

  const copy = async () => {
    try { await navigator.clipboard.writeText(status.text); setStatus((s) => ({ ...s, copied: true })); }
    catch { setStatus((s) => ({ ...s, copyFailed: true })); }
  };

  return (
    <section id="contact" className="bg-bone">
      <div className="grain relative isolate overflow-hidden bg-oxblood-deep text-bone">
        <Photo src="/img/building.webp" alt="The Simon Law office building in St. Louis" className="absolute! inset-0 -z-10" drift={50} />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-oxblood-deep from-10% via-oxblood-deep/70 via-45% to-transparent to-80% max-lg:bg-oxblood-deep/70" />
        <div className="wrap py-24 lg:py-40">
          <Reveal>
            <Kicker className="text-copper">Free consultation</Kicker>
            <h2 className="display mt-6 text-[clamp(2.2rem,4.8vw,4.25rem)]"><Words>Something happened. <em className="block text-copper">Let’s talk about it.</em></Words></h2>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Magnetic><a href={firm.tel} className="btn btn-copper">Call {firm.phone} <ArrowRight aria-hidden="true" /></a></Magnetic>
              <a href={firm.spanishTel} className="btn btn-ghost-light" lang="es">Español {firm.spanishPhone} <ArrowRight aria-hidden="true" /></a>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="wrap grid gap-12 py-16 lg:grid-cols-12 lg:py-24">
        <div className="max-lg:order-2 lg:col-span-4">
          <h3 className="display text-3xl">Or write it down.</h3>
          <p className="mt-5 text-muted">Speaking with an attorney costs you nothing. Share only what you are comfortable sharing; we can cover the rest by phone.</p>
          <ul className="mt-10 border-t border-ink">
            {offices.map((o) => (
              <li key={o.city} className="border-b border-ink/20 py-7">
                <p className="flex items-baseline justify-between gap-3"><span className="font-display text-2xl ">{o.city}</span><span className="label text-copper-deep">{o.note}</span></p>
                <address className="mt-3 text-muted not-italic">{o.street}<br />{o.region}</address>
                <a href={o.tel} className="mt-3 block font-display text-2xl tabular-nums"><span className="link-line">{o.phone}</span></a>
                <External href={o.map} className="label mt-4 inline-flex min-h-8 items-center gap-2 text-oxblood">
                  <MapPin className="size-4" aria-hidden="true" /><span className="link-line">Directions</span>
                </External>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={submit} noValidate className="grid content-start gap-x-8 gap-y-7 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
          <Field id="first" label="First name *" error={errors.first}><input {...bind('first')} autoComplete="given-name" required /></Field>
          <Field id="last" label="Last name *" error={errors.last}><input {...bind('last')} autoComplete="family-name" required /></Field>
          <Field id="phone" label="Phone *" error={errors.phone}><input {...bind('phone')} type="tel" autoComplete="tel" required /></Field>
          <Field id="email" label="Email (if you have one)" error={errors.email}><input {...bind('email')} type="email" autoComplete="email" /></Field>
          <Field id="type" label="Type of case *" error={errors.type}>
            <select {...bind('type')} required><option value="">Please choose</option>{caseTypes.map((t) => <option key={t}>{t}</option>)}</select>
          </Field>
          <Field id="source" label="How did you hear about us?">
            <select {...bind('source')}><option value="">Please choose</option>{sources.map((t) => <option key={t}>{t}</option>)}</select>
          </Field>
          <Field id="attorney" label="Referred to a specific attorney?">
            <select {...bind('attorney')}><option value="">No</option>{attorneys.map((a) => <option key={a.name}>{a.name}</option>)}</select>
          </Field>
          <Field id="referral" label="If we can’t take it, want a referral?">
            <select {...bind('referral')}><option value="">Please choose</option><option>Yes</option><option>No</option></select>
          </Field>
          <Field id="details" label="What happened?" className="sm:col-span-2"><textarea {...bind('details')} rows={4} className="field resize-y" /></Field>

          <label className="flex items-start gap-3 text-sm sm:col-span-2">
            <input type="checkbox" checked={data.sms} onChange={set('sms')} className="mt-1 size-5 shrink-0 accent-oxblood" />
            I agree to receive SMS communications. (Optional)
          </label>
          <p className="text-sm text-muted sm:col-span-2">
            Information you share is kept confidential. No attorney-client relationship is established until we have entered into a written agreement with you. See our <External href={url('/privacy-policy/')} className="underline">Privacy Policy</External>.
          </p>
          <div className="sm:col-span-2">
            <button type="submit" disabled={status?.kind === 'sending'} className="btn btn-dark w-full sm:w-auto">
              {ENDPOINT ? (status?.kind === 'sending' ? 'Sending…' : 'Send my request') : 'Prepare my email'} <ArrowRight aria-hidden="true" />
            </button>
            {!ENDPOINT && <p className="mt-3 text-sm text-muted">This opens your email app with your answers filled in. Nothing reaches the firm until you press send there.</p>}
          </div>

          <div role="status" className="sm:col-span-2">
            {Object.values(errors).some(Boolean) && <p className="font-medium text-copper-deep">Please fix the highlighted fields.</p>}
            {status?.kind === 'sent' && <p className="bg-parchment p-6 font-display text-xl">Thank you. Your request has been sent.</p>}
            {status?.kind === 'failed' && <p className="bg-parchment p-6">Your request did not go through. Please try again or call <a className="underline" href={firm.tel}>{firm.phone}</a>.</p>}
            {status?.kind === 'ready' && (
              <div className="border-l-2 border-copper-deep bg-parchment p-6">
                <p className="font-display text-xl">Your email is ready, but not yet sent.</p>
                <p className="mt-2 text-muted">Press send in your email app. If nothing opened, use the link below, or copy your answers into an email to {firm.email}.</p>
                <div className="mt-4 flex flex-wrap items-center gap-5">
                  <a href={status.href} className="label underline">Open email again</a>
                  <button type="button" onClick={copy} className="label flex items-center gap-2 underline"><Copy className="size-4" aria-hidden="true" />{status.copied ? 'Copied' : 'Copy my answers'}</button>
                </div>
                {status.copyFailed && <textarea readOnly aria-label="Your answers" value={status.text} rows={8} className="mt-4 w-full border border-ink/30 p-3 text-sm" />}
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
