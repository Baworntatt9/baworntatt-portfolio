# baworntatt-portfolio

Personal portfolio site of Baworntatt Taeprasert: projects, hackathons and certificates.

Built with [Astro](https://astro.build) 6, Tailwind CSS v4 and plain CSS custom properties. Deployed on Cloudflare Pages as a static site.

## Run locally

Requires Node 22 (see `.node-version`).

```
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview  # serve the built site
```

## Where things live

| Path | What |
| --- | --- |
| `src/content/projects/*.md` | One file per project (front matter + case study text) |
| `src/content/journey.json` | Education and work timeline on the About page |
| `src/content/activities.json` | Hackathons |
| `src/content/certificates.json` | Certificates |
| `src/styles/global.css` | Colours, fonts and other design tokens |
| `public/projects/`, `public/certificates/` | Images and clips |

## Deploy (Cloudflare Pages)

Live at https://baworntatt-portfolio.pages.dev. Every push to `main` rebuilds the site.

- Framework preset: Astro
- Build command: `npm run build`
- Output directory: `dist`
- Node version comes from `.node-version`

`wrangler.jsonc` is only needed if the site moves to Cloudflare Workers; Pages ignores it.
