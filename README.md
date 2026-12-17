# TALA School of Music — design sample

*Find your rhythm.*

A single-page website for a music school, built as a portfolio sample.

> **Demonstration project.** TALA School of Music is fictional. The teachers, timetable, prices, reviews,
> statistics and contact details are sample content, not real business claims.

## Run it

Requires Node.js 18 or newer.

```bash
npm install
npm run dev        # http://localhost:5192
npm run build      # production build in dist/
npm run preview    # serve the production build
```

## Design direction

Deliberately unlike the other samples in this folder (ESTARA editorial luxury, MAYURA warm retail, AXIS dark
athletic, ALBA calm clinical, KADAL coastal poster, FORMA quiet architecture):

- **Record-sleeve modernism.** Cool white paper instead of cream, saturated cobalt, lemon and bubblegum accents,
  ink-black outlines.
- **No photography.** Every instrument has generated flat-shape cover art (`ui/Poster.jsx`), so the site has its own
  graphic identity and never shows a broken image.
- **Type:** Unbounded (wide, geometric display), Instrument Sans for text, DM Mono for labels and times.
- **Motifs:** a spinning vinyl, staff-line dividers, highlighter swipes on key words, hard offset shadows that press
  in when clicked.

## Consistency rules

All visual decisions live in `src/styles/global.css`:

- **One border** (2px ink), **one shadow offset** (4px; 8px for feature cards), **three radii** (10 / 18 / pill).
- **Shared primitives** used everywhere: `.btn` (+ `--lemon`, `--white`, `--ink`, `--sm`), `.chip`, `.segmented`,
  `.card` (+ `--interactive`), `.tag`, `.dot`, `.field` / `.input`, `.range`, `.icon-btn`, `.link`, `.empty`.
- **One section header** (`ui/SectionHead.jsx`): numbered eyebrow, two-line headline, intro on the right. Every
  section from 01 to 08 uses it, so the page keeps the same rhythm.
- On dark grounds (`.on-cobalt`, `.on-ink`) shadows and focus rings switch to lemon automatically.

Component stylesheets only handle layout.

## What to show a client

1. **Hero with a working metronome**: Web Audio clicks, 3/4, 4/4 and 6/4, tap tempo, Italian tempo names, and a
   countdown to the next recital.
2. **Instruments**: filter by family and age, animated grid, "your first month" promise on each card.
3. **Instrument finder**: four questions, then the top three matches with a match score, each linking to a trial.
4. **Weekly timetable**: day tabs (arrow keys work), instrument and age filters, live seats-left states.
5. **Teachers**: cards with role, years teaching and a direct "learn with" action.
6. **Fee calculator**: format, lesson length and monthly or term billing (−10%) with a live price.
7. **Reviews carousel**, **FAQ accordion**, **visit** block with open/closed status, today's hours and recitals.
8. **Trial booking drawer**: instrument and age (ages an instrument doesn't teach are disabled), 14-day date strip
   (Mondays closed), 30-minute slots, validated Indian mobile, confirmation ticket with code, **.ics** download and
   WhatsApp hand-off.
9. **Sticky Call / Book bar on phones** and toast confirmations.

Keyboard access, focus trapping in dialogs, reduced-motion support and screen-reader labels are built in.

## Editing content

| To change…                               | Edit                         |
| ---------------------------------------- | ---------------------------- |
| Address, hours, stats, recitals          | `src/data/site.js`           |
| Instruments, cover art, finder traits    | `src/data/instruments.js`    |
| Teachers                                 | `src/data/teachers.js`       |
| Reviews, FAQ, ticker                     | `src/data/content.js`        |
| Prices and billing                       | `src/lib/fees.js`            |
| Finder questions                         | `src/lib/finder.js`          |
| Colours, type, spacing, components       | `src/styles/global.css`      |
