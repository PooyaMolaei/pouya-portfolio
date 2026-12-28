# pouyainmotion.com

Personal portfolio of Pouya Molaei, a full-stack developer in Toronto.
Live at [pouyainmotion.com](https://pouyainmotion.com).

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) with React 19
- TypeScript
- Tailwind CSS 4
- Self-hosted Inter and Space Grotesk fonts (via Fontsource)

The page is fully static: it is rendered at build time and served as plain HTML and CSS.

## Run it locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

Other commands:

```bash
npm run lint    # check the code with ESLint
npm run build   # production build
npm start       # serve the production build
```

## Project structure

```
src/
  app/
    layout.tsx      Fonts, global styles and SEO metadata
    page.tsx        Assembles the sections in order
    globals.css     Tailwind import and theme tokens (fonts, accent colour)
    icon.svg        Browser tab icon
  components/       One component per section of the page
  data/
    site.ts         All text, links, projects and skills
```

## Updating the content

All content lives in `src/data/site.ts`. To add a project, add an entry to the
`projects` array; to change a link or the email address, edit the `site` object.
No component needs to change.

To change the accent colour, edit `--color-accent` in `src/app/globals.css`.
