# Setup notes — architecture portfolio rebuild

## How to merge this in
This is **not** a brand new project — drop it into your existing repo and
overwrite the matching folders/files:

1. Replace your `src/` folder entirely with the one in this zip.
2. Replace `package.json`, then run `npm install` (this pulls in
   `react-router-dom` and drops the now-unused `react-scroll`).
3. Replace `index.html`.
4. Copy `public/_redirects` and `public/favicon.svg` into your existing
   `public/` folder — these are new files only, they won't touch your
   existing assets.
5. Drop `vercel.json` in the project root if you ever deploy to Vercel.

**Do not touch your existing `public/fonts/`, `public/images/man.jpg`, or
`public/assets/backgrounds/*.jpg`.** I don't have those binary files in
this sandbox, so they aren't in the zip — but your code already points at
the exact same paths, so as long as you merge rather than replace `public/`
wholesale, everything resolves correctly. I ran a full production build in
a clean install to confirm there are no broken imports; the only build
warnings are the (expected) font file lookups, which resolve fine once your
real `public/fonts/` is back in place.

## What actually changed
The site is now five real pages (Home, About, Services, Work, Contact) plus
a dynamic `/work/:slug` case-study page per project and a 404 page — routed
with React Router instead of one long scroll-anchored page. The nav,
footer, and every "View All" link now point at real routes.

A few bugs got fixed along the way: projects in the Works section were
never actually clickable (the `href` field existed in the data but nothing
rendered it); the full-page loader was gated on `useProgress`, which would
hang forever on any page without a 3D asset loading — removed in favor of
the same GSAP entrance reveal already used everywhere; the Marquee
component created a GSAP `Observer` on every mount but never killed it
(a real leak now that pages mount/unmount on navigation); social links
opened in the same tab; there was no footer and no persistent way back to
the homepage from a sub-page; and the original socials array pointed at
the original template author's own Instagram/YouTube/LinkedIn/GitHub.

Three.js: the sci-fi planet didn't really fit an architecture brand, so
I replaced it with `BuildingModel.jsx` — a small stepped massing study
built entirely from primitives (no external asset needed), which assembles
itself on load and gently tilts toward the cursor. It's used as the Hero
centerpiece and, smaller and calmer, as a header accent on the Work page.
I couldn't render WebGL output in this environment, so the camera/scale
numbers are my best estimate, not a verified frame — if it looks too big,
small, or off-center once you see it live, the `scale` prop on
`<BuildingModel />` in `Hero.jsx` (try 0.5–2) is the first thing to adjust.

Since I don't have real project photography, project covers and the
site-plan/section/elevation panels on each case-study page are original
SVG line-art (`ProjectArt.jsx`) rather than photos — deliberately in the
same blueprint/sketch register as the templates you shared for inspiration.
Swap in real renders or photos whenever you have them; the data shape in
`constants/index.js` already has an `image`-style slot ready (just add an
`image` field to a project and use it instead of `<ProjectArt />` in
`Works.jsx` / `Project.jsx`).

## Content I invented as placeholders — personalize these
- **Location**: assumed Nairobi, Kenya, based on the +254 number.
- **About page**: years in practice, project count, education,
  experience, and certifications in `constants/index.js` are all
  plausible placeholders, not real credentials.
- **Projects**: all 7 case studies (names, locations, narratives) are
  invented to match the inspiration boards' structure — not real work.
- **Name**: the hero/footer/nav use "Shalom Kiriinya" throughout (the
  original had it inconsistent with "Shalom Kendi" in one spot); let me
  know if you'd rather standardize on a different name or add both.

## Contact info, wired up as requested
Instagram and LinkedIn link out as given. WhatsApp uses
`https://wa.me/254725556123?text=...` with a pre-filled greeting (edit the
message in `contactInfo.whatsappMessage`). Email is
`kiriinyakendi2@gmail.com` everywhere. All of this lives in one place —
`src/constants/index.js` — so it only needs editing once.
