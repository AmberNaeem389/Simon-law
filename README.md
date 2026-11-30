# Simon Law PC: homepage redesign concept

React 19, Tailwind CSS 4, Framer Motion, Lucide, Vite.

```bash
npm install
npm run dev       # development server
npm run build     # production build in dist/
npm run preview   # serve the build
```

## Creative direction: "The Record"

| Role | Value |
| --- | --- |
| Primary (oxblood) | `#3f1219`, deep `#260a0f` |
| Main background (bone) | `#f3eee4` |
| Alternate background (parchment) | `#e7dece` |
| Text / dark sections (ink) | `#1a1311` |
| Muted text | `#65564f` |
| Accent on dark (copper) | `#d08a5c` |
| Accent text on light | `#8f4124` |
| Buttons | copper on ink text (dark sections), oxblood on bone text (light sections) |
| Borders | ink or bone at 15–35% opacity |

Type: **Plus Jakarta Sans**, self-hosted, for headings and body. Emphasis uses the copper accent rather than italics.

Motion: word-by-word headlines, a settling hero photo, a sliding navigation highlight, a header that hides on downward scroll, and buttons with a colour sweep and slight pointer pull. Reduced-motion preferences are respected.

## Structure

- `src/data/site.js`: all business content in one place
- `src/components/`: one file per section, shared primitives in `ui.jsx`
- `public/img/`: optimized copies of images from simonlawpc.com
- `screenshots/`: original and redesigned captures

Inner pages (bios, practice areas, results, legal pages) link to the existing site.

## Contact form

With no endpoint configured, the form opens a pre-filled email to `info@simonlawpc.com` and says plainly that nothing has been sent yet. To post to an intake system, set `VITE_FORM_ENDPOINT` before building. The endpoint receives JSON. Add spam protection on that side (the current site uses reCAPTCHA).

## To confirm before publishing

**Permission and assets**
- The firm's approval to use its name, photographs, portraits, podcast art and videos. Several practice-area photos look like stock images, so check their licences too.
- Approval for the new typographic wordmark and palette. The official blue "S" logo is not used.
- Higher-resolution originals, especially the hero (a 1280×720 video frame) and attorney portraits.

**Facts**
- The "nearly $2 billion" period: the founder bio says 20 months, the St. Louis page says 12, the Kansas City page says "the past year". The redesign uses 20.
- Current status of each headline verdict (post-trial motions, reductions, appeals) and the advertising-rule disclosures required.
- The judge's remark: confirm the context and that it may be featured. The firm's bio reports it; it may have referred to the lawyering on both sides.
- Waldhoff's middle initial: "L." on the bio page, "D." on the referral form.
- Newer Best Law Firms rankings: the site shows 2025 text alongside newer badges.
- The "(Optional)" SMS consent wording, and the referral section's 24-hour response promise.
- Whether clients pay case costs or expenses on contingency matters.
- The Class Action summary on the current homepage describes defence work. It was rewritten here.

**Copy written for this concept** (not on the current site): section headlines, verdict titles, short attorney focus lines, and some supporting sentences. Attorney review is needed.

**Not carried over:** the newsletter signup, site search, cookie consent banner, analytics, Best Lawyers badge images and the autoplaying building video.

## Before going live

- Remove the `noindex` meta tag in `index.html`.
- Add analytics, cookie consent and structured data as required.
- Most videos are restricted by Vimeo to `simonlawpc.com`. Elsewhere the player shows a link to the firm's site. On that domain they play inline.
