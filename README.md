# Open Rivers

A template for a campaign or a charity that tells its cause as one long story: a hero over the river, three chapters, numbers the width of the page that count up as they arrive, a river line drawn down the page as you read, and a donate band. Its sample content, a clean-up of a made-up river called the Wend, is made up, numbers and all, and marked as such on the page and in `src/content`.

It is a static Astro site: no server, no database and no secret. Its donate band takes no payment; every Donate button goes to an address you set.

![Open Rivers's home page](.piny/preview.webp)

## Demo

Coming: the demo is not live yet. The steps below run the site on your machine.

## Start it

- **In Piny:** pick it in the Templates tab.
- **Outside Piny:** `npm create astro -- --template github:pinylabs/open-rivers`, then `pnpm install` and `pnpm dev`.

It needs Node 22 or later and pnpm.

## Build and deploy it

```sh
pnpm build
```

The build writes a static site into `dist/`. Put that folder on any static host, such as Cloudflare Pages, Netlify, Vercel or GitHub Pages, or on your own web server; `pnpm preview` shows the built site on your computer first. Astro's [deployment guides](https://docs.astro.build/en/guides/deploy/) give the steps for each host.

## Its words and its donate address

The words, numbers and photos are Astro content collections in `src/content`, so they change without touching the pages:

- `chapters/`: one Markdown file a chapter, with its number, kicker, heading and photo; the body is its text.
- `stats.json`: the numbers. A `wide` one is a band the width of the page; the `row` ones after the same chapter share a row.
- `amounts.json`: the gifts in the donate band, each saying what it buys; one is `chosen` when the page opens.
- `settings.json`: the site's name, the hero, the donate band's words and `donateUrl`.

`donateUrl` is where every Donate button goes: a Stripe Payment Link or your charity platform's donation page. The sample points to the template's own `/donate/` page, which says where to set it. In the donate band, the Once/Monthly choice and the amount change the button's words and add `?amount=…&often=…` to the address, with a few lines of script; without script the button simply goes to the address.

## Its look

The pages are styled with Tailwind CSS 4. Every colour, face, size, radius and measure is a token in `src/styles/theme.css`, so the look changes there: `primary` is the river green, `secondary` the water, `tertiary` the lime and `neutral` the chalk and ink, each a scale from 50 to 950. `src/styles/global.css` holds the page column, the river line and the motion. Light and dark follow the visitor's system, and all motion stops under `prefers-reduced-motion`.

## Photos

The site keeps its own copies in `src/assets/photos/`, each at the width its largest place needs, under the Unsplash License. A photo in `chapters/` or `settings.json` names its file by its path, relative to that file, with what it shows and its credit; the pages draw it through Astro's `<Picture>`, which writes AVIF and WebP copies at the widths each place needs when the site is built, so that a browser takes the lighter one it can show.

- The hero and the donate page: [Paulo Silva](https://unsplash.com/@pauloalbertosilva) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/a-river-running-through-a-forest-filled-with-lots-of-trees-T79k0zdkR1A), kept as `src/assets/photos/the-river-through-woodland.jpg`.
- Chapter one, the problem: [Abyan Athif](https://unsplash.com/@abyanathif) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/a-bottle-floating-on-top-of-a-body-of-water-x5bgLqFRLsg), kept as `src/assets/photos/chapter-1-bottle-on-the-water.jpg`.
- Chapter two, the clean-ups: [Vitaly Gariev](https://unsplash.com/@silverkblack) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/volunteers-cleaning-up-litter-on-a-sandy-shore-ciUuGGd1OKo), kept as `src/assets/photos/chapter-2-volunteers-clearing-litter.jpg`.
- Chapter three, what comes back: [Jonah Townsley](https://unsplash.com/@jonah_t) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/clear-water-over-rocky-riverbed-h5zG-NqeYQo), kept as `src/assets/photos/chapter-3-clear-water-over-stones.jpg`.

## The footer's Pinies

The footer shows the five Pinies who made the site, left to right: Sara, the Designer, with the pencil; Kai, the Developer, with the laptop; Your Innie, with the key, a little larger in the middle; Lee, QA, with the magnifying glass; and Mia, the Reviewer, with the lightbulb. `src/components/PiniesFaces.astro` draws them inline, and `src/components/SiteFooter.astro` sets them beside the line "Made by the Pinies in Piny Studio, on Astro."

The Astro mark in that line, `src/components/AstroMark.astro`, is `simple-icons:astro` from [Simple Icons](https://github.com/simple-icons/simple-icons), under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The Piny Studio mark is Piny's, as the licence below says.

## Licence

MIT, in [LICENSE](LICENSE). Made by the Pinies in [Piny](https://piny.studio/), on [Astro](https://astro.build/). The Piny Studio mark in `public/brand` is Piny's and is not covered by this template's MIT licence.

The fonts, Epilogue and Literata, come from their Fontsource packages, installed from the lockfile, and Astro serves them from the site itself: no font service is asked. Each is under the SIL Open Font License 1.1, which its package holds.
