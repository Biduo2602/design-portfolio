# Bui Binh Duong — Design Portfolio

Design portfolio of **Bui Binh Duong**, graphic designer (Hanoi, Vietnam): editorial layout, newsletters,
event and social media visuals, web and UI. Companion to the
[developer portfolio](https://portfolio.duong-bui.workers.dev) — same layout system, design-focused content.

**Live:** https://design-portfolio.duong-bui.workers.dev

Bilingual (English / Tiếng Việt, `?lang=vi`), responsive, built as a static React app for Cloudflare Workers.

## Adding design work

Every work and its gallery is defined in `src/data/content.js` → `projects`.
A shot without `src` shows as a numbered placeholder ("Image coming soon"). To add an image:

1. Put the file in `src/assets/works/` (WebP or JPG, about 1600 px wide is plenty).
2. Import it at the top of `content.js`: `import ftuToc from '../assets/works/ftu-toc.webp'`
3. Fill the shot: `{ src: ftuToc, w: 1600, h: 1000, caption: { en: '…', vi: '…' } }`

The first shot of each work is shown wide; the rest sit side by side. Click any image to open the lightbox
(arrow keys to browse, Esc to close).

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
```

## Deploy (Cloudflare Workers)

Connect this repo to a Cloudflare Worker named `design-portfolio`, with build command `npm run build`
and deploy command `npx wrangler deploy`. `wrangler.jsonc` uploads the static `dist/` folder as Worker assets.

## Credits

Layout inspired by the Behance project
[“Graphic Design – Portfolio” by Sebastian Baldeon](https://www.behance.net/gallery/220534229/Graphic-Design-Portfolio).
Tool logos in `src/assets/tech/` are from [Devicon](https://devicon.dev) (MIT License, see `LICENSE-devicon.txt`).
All design work shown and all other code are my own.
