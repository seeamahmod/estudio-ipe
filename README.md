# Estúdio Ipê

Website for Estúdio Ipê, an architecture studio in Vila Madalena, São Paulo, built from the Estúdio Ipê Figma design. It is a concept: not a real architecture practice, and the people, projects, prices and figures are invented.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · GSAP (ScrollTrigger) · Lenis smooth scroll · Nucleo icons

## Motion

- A soft shadow of palm leaves moves slowly behind the light sections. On the home page it moves on a step, like the sun, each time another project is chosen
- Cobogó screen: small round-cornered blocks turn from closed to open. The hero photo changes behind a wave of them, and the photo in the green band opens through them once
- The three principle icons act out their idea once: shade passes over the sun, air blows through, a plant grows
- A few yellow ipê flowers lie on the edge of the last panel and shift a little when you scroll by
- Parallax, scale-on-scroll, reveal and stagger taken from the Figma layer names
- When `prefers-reduced-motion` is set, all of this is turned off

## Pages

`/` · `/projects` · `/projects/:slug` · `/services` · `/services/:slug` · `/studio` · `/team` · `/method` · `/shade-guide` · `/journal` · `/journal/:slug` · `/start` · `/visit` · `/faq` · `/contact` · `/privacy` · `/cookies`

## Good to know

- Forms check what you type and then answer on the page. Nothing is sent or stored, and no cookies are set.
- The noon shade drawings are calculated from the latitude and the day of the year. The numbers are in `src/lib/shade.ts`.
- Articles describe Brazilian rules, standards and plants in general words, checked in December 2026. They are not advice.
- Photos come from the Figma design and from [Lummi](https://www.lummi.ai) (Abubakar, Ajith, Amino, Ava Thiery, Benginur Hajjaj, berol, Cayetano Gros, Clemara Studio, Daniel Norin, Gabs, Jupiter et Passagère®, Mariana Pedroza, Mariate, Michelle Schiavinato, Mikiwa, Néstor Díaz, Nika, Pablo Stanley, Patty Slongo, rena, Sanna Granqvist, Shaun Duval, SHIHO, Steph Meade, Viri Gutiérrez, West Kast). The leaf shadow and the ipê flowers are drawn for this site.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run optimize:images  # smaller copies and the size list for the photos
```

## License

MIT © 2026 Seeam Ahmod
