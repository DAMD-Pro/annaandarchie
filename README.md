# Jump In with Anna & Archie — Investor website v1.0.0

A responsive Next.js App Router site for development and production partnership conversations. The original 2019 pitch bible is the source for the concept, artwork, credited team, format and episode ideas. The investor narrative, production roadmap and proof-of-concept proposal are new editorial recommendations. No committed funding, current distribution agreement or revenue forecast is represented.

## Run locally

Requires Node.js 20.9+ (Node 22 LTS recommended) and npm access.

```sh
npm install
npm run dev
```

Open http://localhost:3000.

## Production / SiteGround

```sh
npm install
npm run build
npm start
```

The Next.js configuration exports a static site to `out/`. Upload the **contents** of `out/` to your document root for ordinary static hosting, or use the included Node `serve.mjs` (the `npm start` script, respecting `PORT`) if deploying as a Node application. The site does not need a database or CMS. `npm run dev` provides the usual Next development server. The package uses the Next 16 and React 19 dependency ranges; pin the resolved versions with the generated package-lock after installing. Use supported, security-patched releases before public deployment.

## Where to edit

- `app/page.jsx`: section ordering.
- `components/`: individual sections, investor contact, original episode and team information.
- `app/globals.css`: responsive layout, brand palette, animation and typography.
- `public/images/`: WebP concept artwork extracted from the supplied bible, plus a sharing image.
- `app/layout.jsx`: title, description, social metadata, and indexing status.

## Before public launch

1. Confirm creator contact email, permission to publish illustrations, photographs, original logo and all team credits. The source is a 2019 pitch; team involvement and historic audience/partner claims have not been independently verified. The site does not include historic third-party follower figures or phone numbers, nor publish the full original PDF. Contact links use mailto rather than a tracking form.
2. Agree funding target, allocation, budget, schedule, rights structure and commercial terms. Add verified details only after approval. The four-stage roadmap is proposed, not achieved. Confirm the 2D animation production approach.
3. Add a cleared proof-of-concept trailer when available. No trailer is fabricated in this release.
4. The site is deliberately marked `noindex,nofollow` pending approval. This does NOT provide privacy; put the site behind hosting-level authentication for private investor review. Remove noindex after approval if public discovery is wanted, and configure the final domain and absolute social-sharing image URL.
5. If the site becomes a formal investment promotion, obtain appropriate legal review for the intended audience/jurisdiction.

## Verification

Original PDF was visually reviewed and source illustrations extracted. HTML structure and local image references checked. The standalone preview was browser-rendered at 1440px desktop and 390px mobile, with no horizontal overflow and all images loaded. The standalone HTML preview is separately provided and has embedded images and styles for offline viewing. This environment could not connect to the npm registry, so dependency installation and `next build` were not run; a production build and browser smoke test on your host are required before publishing.
