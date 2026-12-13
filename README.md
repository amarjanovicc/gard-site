# Gard

One-page website for Gard, an invented martial-arts club in Novi Sad. A portfolio concept built
from a Figma design (hero, sports, pricing, shop banner), in Serbian (Latin script).

- Astro 7 + Tailwind CSS 4, static output, GSAP for motion. Deployed on Vercel.
- All copy lives in `src/data/content.ts`. The club, address, people and prices are invented.
- No stock photos: the design's photos had no licence, so the visuals are original SVG line
  emblems (`src/components/SportArt.astro`) and typographic posters.
- Filled gaps in the design: About with numbers, the weekly schedule as a real table, an events
  gallery and a contact form. The form is a concept: it answers locally and sends nothing.
- Motion (`src/scripts/motion.ts`) only runs under `prefers-reduced-motion: no-preference`.
- The site is `noindex`, because the club is not real.

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm build
pnpm check
```
