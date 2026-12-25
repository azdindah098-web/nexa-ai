# NEXA AI — phase 1 site

Next.js 14 (App Router) + TypeScript + Tailwind. Arabic (RTL) default, English under `/en`.

## Pages

| Route | What |
| --- | --- |
| `/` | Arabic home: services, process, product list, honest status |
| `/products` | 12 products with phase 1 / phase 2 status |
| `/pricing` | Test prices for NEXA DOCS / DATA / AUTOMATION |
| `/en`, `/en/products`, `/en/pricing` | English versions |

No buttons perform actions. Nothing is sold, no payment, no accounts.

## Run it

`node_modules` is not stored in the workspace (the shared volume is slow with many small files).
Install in a local scratch copy:

```bash
cp -r /workspace/nexa-ai /tmp/nexa-ai     # if not already there
cd /tmp/nexa-ai
npm install                                # ~11s on local disk
npm run dev                                # http://localhost:3000
npm run build && npm start                 # production build
```

Copy edited source back with `cp -r app components lib package.json /workspace/nexa-ai/`.

## Content

All copy lives in `lib/content.ts` (one object per language). Prices are test prices and are
labelled as such on the page. Change them there, not in the components.

## Verified

- `npx tsc --noEmit` clean.
- `npx next build` succeeds: 7 static routes.
- All routes return 200 with the production server; unknown paths return 404.
- Screenshots taken from the running server (see the phase-1 report).
