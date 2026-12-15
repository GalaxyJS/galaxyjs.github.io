# GalaxyJS documentation

The site is a GalaxyJS application, not a second renderer. It uses the ES build
from [GalaxyJS 4.0.0](https://github.com/GalaxyJS/galaxy/tree/3d319a20a12efe382ff6d54ae5a1c8a43d43e8b3).
GSAP loads before GalaxyJS. Fonts, icons, syntax highlighting and animation
code are bundled locally.

## Develop

Use Node.js 22.12+ and `npm ci`, then `npm run dev`. Run `npm test` for the
production build and browser walkthrough. It uses installed Chrome or
Chromium from `npx playwright install chromium`.

- `src/guides.js`: ordered content, title, URL, navigation group and sections.
- `src/examples.js`: functions returning live blueprints. `// @example name`
  delimits the snippet shown alongside each example. Import `ref` from the same
  module as the app.
- `src/docs.js`: application shell, guide renderer, search, navigation and router.
- `galaxyjs/`: replace `galaxy.js` and `galaxy.js.map` together from the
  framework's `npm run build` output. Also update the source link in `src/docs.js`.

## Static publication

`npm run build` emits `dist/`. Serve its **contents** at the site root, not under
a repository subpath. `npm run preview` serves the production build locally.
The Vite plugin generates an entry per guide, the `/start/` alias, the 404 page
and the downloadable ES module. The original site verification file and image
URLs are preserved.

The existing GitHub Pages source is the root of `master`. Keep source changes
on `migrate-to-vite`; publishing that branch alone does not change the live site.
Deploy the tested static output through a reviewed update of the Pages branch,
preserving any deployment-only files. Don't publish `node_modules` or the source tree.

