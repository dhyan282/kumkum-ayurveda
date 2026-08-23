# Dr. Kumkum Darji — Ayurveda practice website

A personal practice site: Next.js 14 (App Router) + TypeScript + Tailwind + Framer Motion.
It has a home page, an about page, six treatment pages, a journal, a contact page, an
appointment form that stores requests, and a private `/admin` page to read them.

No database and no external services — bookings are kept in a JSON file on the server.

---

## Run it

```bash
npm install
cp .env.example .env.local     # then open .env.local and set a password
npm run dev
```

Open http://localhost:3000. The private bookings page is at http://localhost:3000/admin.

`.env.local` only needs one line:

```
ADMIN_PASSWORD=something-long-and-private
```

If you skip it the site still runs, but `/admin` falls back to the password
`change-me-please` and prints a warning in the terminal. Set a real one before the site
goes live. `.env.local` is gitignored and should never be committed.

Other scripts: `npm run build` and `npm start` for production, `npm run typecheck`,
`npm run lint`.

One thing to know about the build: the four typefaces come through `next/font/google`, so
`npm run dev` and `npm run build` both need internet access the first time in order to fetch
and self-host them. After that they are cached in `.next`. On a machine with no network the
build will sit there waiting on the font download rather than failing with a clear message.

---

## Editing the content

**Almost everything you will want to change lives in `src/site.config.ts`.** Practice name,
Kumkum's name and qualifications, phone, WhatsApp, email, address, consulting hours, the
credential counters, the herb ticker, the training timeline, the three principles, and the
SEO title/description. Anything still marked `PLACEHOLDER` in that file needs her real
details:

- practice name and tagline
- college, graduation year, registration number
- phone, WhatsApp, email, clinic address, map search text
- the real domain in `seo.url`
- Instagram (or leave it empty to hide the link)
- **the testimonials** — the four in the file are written examples, not real patients.
  Replace them with real quotes only once patients have given permission, using first name
  and city only. An empty section is better than an invented one; delete any you cannot
  back up.

Longer content sits in three files, all plain data — no CMS, no markdown toolchain:

- `src/lib/treatments.ts` — the six treatment pages. Each has an overview, what a course
  includes, the numbered stages, FAQs, and a `boundary` paragraph saying when to see
  someone else. New treatments appear automatically in the header, the home grid, the
  `/treatments` index and the appointment form's dropdown.
- `src/lib/blog.ts` — journal articles. The body is a small block format: `p`, `h3`, `ul`,
  `quote`, and `verse` (a Sanskrit line with its translation). Add a post to the array and
  its page, its listing entry and its metadata are generated for you.
- `src/lib/dosha.ts` — the eight quiz questions, the three dosha descriptions, and the
  scoring. The quiz result is carried into the appointment form so a visitor does not have
  to retype it.

## Photographs

Drop image files into `public/` (for example `public/kumkum.jpg`) and set the paths in
`src/site.config.ts`:

```ts
doctor: { photo: "/kumkum.jpg" },
images: { hero: "/clinic-front.jpg", consult: "", clinic: "", panchakarma: "", herbs: "" },
```

Any slot left as `""` renders a drawn botanical panel at the same size instead, so the
layout never breaks while you are waiting on a photo shoot. Landscape images work best for
`hero` and `clinic`; a portrait shot (roughly 4:5) suits `doctor.photo`.

---

## Bookings and the `/admin` page

The appointment form on the home page and the short message form on the contact page both
post to `POST /api/bookings`, which validates the fields on the server and appends the
request to `.data/bookings.json`.

Sign in at `/admin` with `ADMIN_PASSWORD` and you can:

- see every request, newest first, with the phone number as a one-tap call or WhatsApp link
- filter by status (new / confirmed / completed / cancelled) or by kind (appointments or
  messages), and search names, phone numbers and messages
- move a request between statuses, delete it, or download the current view as a CSV

The session is an http-only cookie signed with the password, valid for 12 hours; changing
`ADMIN_PASSWORD` signs everyone out. The page is `noindex`, it is not linked from the main
navigation (only a small "Staff" link in the footer), and login attempts are rate-limited.

**One deployment caveat.** A JSON file is the right call for a single practice on a normal
server or VPS, where the disk persists. On Vercel, Netlify or any serverless host the
filesystem is temporary and bookings will disappear. If you deploy there, replace the two
functions `readAll` and `writeAll` in `src/lib/bookings.ts` with a database, a hosted table
(Supabase, Turso, Airtable) or an email send — nothing else in the app has to change. You
can also point the store somewhere else with `DATA_DIR=/var/lib/kumkum-site`.

Back up `.data/bookings.json`. It holds patient contact details, so keep it off shared
drives and out of git (it is already gitignored).

---

## How the design is put together

`tailwind.config.ts` holds the tokens and `src/app/globals.css` holds the component classes
(`.btn-primary`, `.card`, `.chip`, `.field`, `.longform`, `.leaf`, and so on).

The palette is sandalwood paper (`#F7F2E5`), deep tulsi green for text and dark panels, and
turmeric gold as the single accent. Vata, pitta and kapha each have a colour, used only
where the data is genuinely about a dosha. Type is Eczar for display (it carries Devanagari
too), Manrope for body text, IBM Plex Mono for labels and data, and Tiro Devanagari Sanskrit
for the verse lines.

Two details worth knowing before you edit:

- **The leaf corner.** `.leaf` gives an element two rounded corners and two sharp ones, and
  `.leaf-flip` mirrors it. It is used instead of uniform rounded rectangles throughout, and
  it is what makes the page look like this one rather than a generic template.
- **The page breathes.** `--breath: 19s` in `globals.css` is a 4-7-8 breathing cadence, and
  every ambient animation — the glow behind the tridosha dial, the drifting leaves, the soft
  pulses — shares it, so the motion reads as one slow rhythm instead of separate effects.
  Change that one value and the whole page slows down or speeds up together.

Motion lives in `src/components/Motion.tsx` (`Reveal`, `Stagger`, `WordRise`, `Parallax`,
`Counter`, `Magnetic`, `Tilt`, `Spotlight`, `Marquee`, `PointerGlow`, `TracePath`). Every
effect checks `prefers-reduced-motion`, and the cursor-driven ones only run on devices with
a mouse, so nothing jumps around on a phone. There is a global reduced-motion override at
the bottom of `globals.css` as a safety net.

The signature element is the tridosha dial in the hero (`src/components/TridoshaDial.tsx`) —
three overlapping circles that cycle through vata, pitta and kapha, and that a visitor can
click to read about each one.

---

## Files

```
src/
  site.config.ts          all editable text, contact details, image paths
  app/
    layout.tsx            fonts + metadata
    globals.css           design tokens as component classes
    (site)/               pages that get the header and footer
      page.tsx            home
      about/, treatments/, treatments/[slug]/, blog/, blog/[slug]/, contact/
    admin/                private bookings page (no site chrome, noindex)
    api/bookings/         POST public, GET/PATCH/DELETE admin
    api/admin/            login and logout
    not-found.tsx         404
  components/             header, footer, sections, forms, motion toolkit, icons
  lib/
    treatments.ts  blog.ts  dosha.ts     content
    bookings.ts                          the JSON store + validation
    auth.ts                              admin cookie
```

---

## Before it goes live

Replace every `PLACEHOLDER` in `src/site.config.ts`; put the real registration number in
(it is a legal requirement in India to display it); set `ADMIN_PASSWORD`; set the real domain
in `seo.url`; add at least one photograph; and read through the treatment `boundary` lines
and the medical disclaimers in the footer to make sure you are comfortable standing behind
every word. They are deliberately conservative — no cure claims anywhere — which is both
honest and the safe side of Indian advertising rules for medical practitioners.
