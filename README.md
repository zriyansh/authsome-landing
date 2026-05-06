# authsome landing

Single-page marketing site for [authsome](https://github.com/manojbajaj95/authsome). Next.js 14 + Tailwind, dark theme only.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Edit copy

All text lives in [`src/content.ts`](src/content.ts). Components import from there.

## Structure

```
src/
  app/
    layout.tsx     fonts, metadata
    page.tsx       page composition
    globals.css    base styles, animations
  components/      one component per section
  content.ts       all copy
tailwind.config.ts design tokens (palette + fonts)
```

See [PRD.md](PRD.md) for the full spec.
