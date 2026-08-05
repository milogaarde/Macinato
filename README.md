# Macinato

The public website for Macinato — coffee catering from a mobile cart, for
events across Denmark.

A single continuous scroll journey (origin → transport → the cart → the cup)
closing on a booking form, plus four interior pages. Next.js 15 App Router,
TypeScript, Tailwind, GSAP + ScrollTrigger, Lenis.

---

## Local development

Requires **Node 20+**.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Script              | Does                       |
| ------------------- | -------------------------- |
| `npm run dev`       | Dev server                 |
| `npm run build`     | Production build           |
| `npm start`         | Serve the production build |
| `npm run lint`      | ESLint                     |
| `npm run typecheck` | `tsc --noEmit`             |
| `npm run format`    | Prettier write             |

---

## Editing the copy

**Every word on the site lives in [`content/site.ts`](content/site.ts).** No
component hard-codes a string. Change the text there and it changes everywhere
it appears, including `<title>`, Open Graph tags, the sitemap and the
JSON-LD business record.

That file also holds the contact details, the nav, the partner list, the three
coffees, and the alt text for every image. Alt text is Danish prose, not
keywords — it is read aloud, so write it as a sentence.

Headlines are sentence case **with a full stop**. The full stop is part of the
brand voice; keep it.

---

## Swapping the logo

Two wordmarks live in [`public/brand/`](public/brand):

- `macinato-sort.svg` — the black mark, `fill="#0a0707"`
- `macinato-hvid.svg` — the white mark, `fill="#ffffff"`

Replace those two files and the whole site follows. Requirements:

1. **Both files must share the same `viewBox`.** The current mark is
   `0 0 901.73 172.02` — a 5.24 : 1 ratio. `components/Logo.tsx` derives width
   from height using `LOGO_RATIO`; update that constant if the new mark has a
   different ratio.
2. **Put the colour on the root `<svg>` as a `fill` attribute**, not in a
   `<style>` block. Both marks are inlined into the same document, so a
   `<style>` rule like `.cls-1 { fill: #fff }` is _global_ — it silently
   repaints the other mark too. The supplied files shipped this way and both
   rendered white until it was fixed. Attribute fills cannot collide.
3. **No `id` attributes.** Two inlined copies would produce duplicate ids.

Never use `filter: invert()`. Two real files exist; the component cross-fades
between them.

---

## Dropping in new media

All imagery lives in `public/journey/`. [`ASSETS.md`](ASSETS.md) is the full
record: the exact Higgsfield prompt behind every file, the target dimensions,
and the `ffmpeg` commands that produce the derived files.

After replacing anything, regenerate the blur placeholders:

```bash
./scripts/gen-blur.sh
```

That rewrites `lib/blur.ts` from the real files. Don't edit it by hand.

The scroll-scrub in section 3 reads `FRAME_COUNT = 90` in
`components/journey/Cart.tsx`. If you ship a different number of frames,
change that constant to match.

---

## Environment variables

Copy `.env.example` to `.env.local`.

| Variable               | Purpose                                                                                                                                                                                                          |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`       | **TODO — not yet set.** Without it the form works end to end but the enquiry is only logged server-side, never emailed.                                                                                          |
| `CONTACT_TO_EMAIL`     | Where enquiries are delivered. Defaults to `milogaarde@gmail.com`.                                                                                                                                               |
| `CONTACT_FROM_EMAIL`   | Sender. Must be on a domain verified in Resend — Resend will not send _from_ a gmail.com address, so this cannot be the same as `CONTACT_TO_EMAIL`. Use `onboarding@resend.dev` until `macinato.dk` is verified. |
| `NEXT_PUBLIC_SITE_URL` | Absolute origin for canonical URLs, sitemap and OG tags.                                                                                                                                                         |

### Turning the booking form on

1. Create a key at https://resend.com/api-keys.
2. Add `RESEND_API_KEY` in Vercel → Project → Settings → Environment Variables.
3. Verify `macinato.dk` in Resend, then set `CONTACT_FROM_EMAIL=web@macinato.dk`.

Until step 1 is done the endpoint still returns `200` and the visitor still
sees the thank-you state — enquiries are written to the server log rather than
dropped. The `TODO: add RESEND_API_KEY` marker is in
[`app/api/kontakt/route.ts`](app/api/kontakt/route.ts).

The same form component is used twice: as the closing block of the homepage
(`#booking`) and as the body of `/kontakt`. Validation rules live in
[`lib/contact.ts`](lib/contact.ts) and run on **both** the client and the
server, so the two can never disagree.

---

## Pushing to GitHub

> **Going live on macinato.dk: see [DEPLOY.md](DEPLOY.md)** for the full
> four-step sequence (push → Vercel → DNS → email).

The repository is initialised and fully committed on `main`, but **not yet
pushed** — this machine has no GitHub credentials. Sign in once, then run the
script:

```bash
gh auth login --web --git-protocol https
./scripts/push-to-github.sh
```

It creates the repo and pushes, and refuses to run on a dirty tree or without
auth.

Or without the `gh` CLI: create an empty public repo named `macinato` on
github.com, then:

```bash
git remote add origin git@github.com:USERNAME/macinato.git && git push -u origin main
```

Note the repo carries ~13 MB of media in `public/journey`. That is fine for
GitHub, but if you would rather keep it out of git history, move those files to
a CDN or Vercel Blob and adjust the paths in `content/site.ts` and the journey
components.

---

## Deploying

### Vercel (one click)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/USERNAME/macinato)

Or from the CLI:

```bash
npx vercel --prod
```

`vercel.json` sets the region to `arn1` (Stockholm — nearest to a Danish
audience), immutable caching for `/brand` and `/journey`, and the usual
security headers.

### GitHub Pages

This site uses a route handler (`/api/kontakt`) and `next/image` optimisation,
neither of which exists on a static host. To publish to Pages you would need to
add `output: 'export'` and `images.unoptimized: true` to `next.config.mjs`, and
move the form to an external endpoint (Formspree, Resend from a serverless
function elsewhere). The form would stop working as-is. **Vercel is the
supported target.**

---

## Continuous integration

`.github/workflows/ci.yml` runs on every push and pull request: install →
format check → lint → typecheck → build. All four must pass.

---

## Design decisions

The brief left some things open and, in a few places, asked for two things that
could not both be true. Every judgement call is recorded here.

### Where the brief was internally contradictory

**The header does not use `mix-blend-mode: difference`.** The brief asked for
difference blending so the header stays legible over any section, and
separately asked `<Logo variant="auto">` to cross-fade between the two real
wordmarks as the background tweens. Those cannot both hold: difference
blending recolours the mark itself, which makes the cross-fade invisible and
puts the mark outside the palette — white differenced against `--leaf`
(`#5A6B4F`) resolves to a lavender `#A594B0` that appears nowhere in the brand.
The cross-fade achieves the same goal — legibility on any ground — in real
brand colours, so that is what ships.

**`--clay` is graded per surface.** The brief fixes eyebrow labels and
secondary copy at `--clay` (`#B08968`) and separately demands Lighthouse
accessibility ≥ 95. `--clay` on `--bone` is **2.8:1** — a straight WCAG AA
failure that Lighthouse flags. Clay is therefore stored as five surface-specific
values (`--clay-on-bone`, `--clay-on-sand`, `--clay-on-ink`,
`--clay-on-espresso`, `--clay-on-leaf`), each verified at ≥ 4.5:1, and
`--page-muted` is tweened between them alongside the background. It is the same
warm brown, deepened over light grounds and lifted over dark ones. `--clay`
itself is still used for hairlines and dividers, where contrast rules don't
apply.

**Section 1 is `--bone` on `--leaf`, not `--ink` on `--leaf`.** The specified
pairing is **3.5:1** — fine for the headline, a failure for body copy.

### Judgement calls

- **Inter Tight, not General Sans.** The brief allowed either. Inter Tight is
  served by `next/font`, which self-hosts the file and inlines the `@font-face`
  — no third-party request, no layout shift, nothing to configure. General Sans
  would have meant a manual Fontshare download and a slower first paint.
- **Mount reveals are CSS, scroll reveals are GSAP.** The hero headline is the
  LCP element; a GSAP reveal cannot start until hydration, which measurably
  delayed it. `.word-rise` is a CSS animation that begins at first paint.
  ScrollTrigger is still used for everything scroll-driven, where it is needed.
- **The hero sub-line is not animated.** It is the largest text block on a
  narrow screen, so it _is_ the LCP element, and any entrance delay is paid
  straight out of the score. The brief asks the CTA to fade in at +0.6s — that
  still happens; the line above it does not wait.
- **`overflow-x: clip` is on `<html>` as well as `<body>`.** An overflow value
  set only on the body propagates up to the viewport, leaving the body itself
  behaving as `visible` — which let 1–2px of sub-pixel spill scroll the page at
  390px and 768px.
- **Phones get a 960×540 / 339 kB encode of the harvest clip** instead of the
  1920×1080 / 2.1 MB master, and the clip is not fetched until the first scroll.
  Six times less cellular data for a difference nobody can see at that size.
- **The scrub sequence loads every second frame below 768px**, halving the
  payload. At scroll speed 45 frames and 90 frames look identical.
- **The bag cut-out was generated against a teal backdrop.** A beige bag on the
  beige background the brief describes has no edge to key on — neither the
  background remover nor an RGB key could separate them. Generating against a
  complementary colour gives the matte something to find. See ASSETS.md.
- **The horizontal pin is dropped below 1024px**, as the brief instructed, in
  favour of a vertical stack.
- **`prefers-reduced-motion` removes `<CenterObject>` entirely.** A permanently
  fixed image over changing content is disorienting, not calmer.

### Decisions from the mid-build direction changes

- **Section 3 is the cart, not a roastery.** The original brief specified a
  micro-roastery section with batch-size statistics. Macinato does not roast, so
  those were claims the business cannot make. The section is now _Vognen_ — the
  cart arriving, setting up and serving — and the statistics are about the
  service (setup time, cups per day, baristas). All brewing and roasting
  language is gone from the site.
- **`/om-os` says plainly that Macinato does not roast.** The journey still
  opens with the coffee's origin and transit, which would otherwise read as an
  implied claim. One sentence — _"Vi rister ikke selv"_ — makes the whole
  narrative honest, and explains what Macinato _does_ control: who it buys from.
- **The five-bag row became `<CenterObject>`.** A single bag fixed at the centre
  of the viewport, turning and shifting across the entire journey, is the one
  continuous thing on the page — so four sections read as one movement past one
  object rather than four scenes. Five bags in a row read as a product grid.
- **Liquid glass is only ever used over media.** Glass needs something behind it
  to refract. A 72%-bone pane over the bone hero mesh has nothing to work with
  and reads as exactly the bordered card this design is not supposed to have, so
  the hero keeps its bare mesh and the glass panes sit over the full-bleed
  footage where they belong. Every tint is opaque enough to hold 4.5:1 against
  its own copy over the brightest frame behind it.
- **The hero headline is in English on an otherwise Danish site.** _"Barista at
  your fingertip."_ was specified verbatim. `lang="da"` still describes the
  document; if the mixed language is not intended, the fix is one line in
  `content/site.ts`.

---

## Things you should look at

**Placeholder business details.** The address (`Kigkurren 8, 2300 København S`),
the CVR number (`43 91 26 08`), the phone number, the Instagram handle and all
twelve partner names in `content/site.ts` are invented. They are in the JSON-LD
business record and the footer, so **replace them before this goes public** —
a wrong CVR on a live site is a real problem.

**Mobile Lighthouse performance is 90, not ≥ 95.** Every other category is 100
on every page, and desktop performance is 98. The mobile gap is entirely
Lighthouse's _simulated_ LCP (3.6s). Measured against a real throttled browser
(4× CPU, Slow 4G) the LCP is **0.65s** and every other Core Web Vital is
excellent (FCP 0.9s, Speed Index 1.1s, TBT 10ms, CLS 0). The number did not
move when the reveal animations, the 2.1 MB video and the 15 MB asset payload
were each removed in turn, which points at the simulation model rather than the
page. Worth confirming against field data once it is live rather than chasing
the lab number.

**The `/kontakt` page and the homepage form are the same component.** Changing
one changes both — that is deliberate, but worth knowing before editing.

---

## Verified

- `npm run build`, `npm run lint`, `npm run typecheck` — all clean.
- Lighthouse (desktop): Performance 98, Accessibility 100, Best Practices 100,
  SEO 100. Interior pages: 100 across all four.
- No horizontal overflow at 390, 768, 1440 or 2560px.
- No console errors at any breakpoint.
