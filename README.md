# GalaxyJS documentation

The site is a GalaxyJS application, not a second renderer. It uses the ES build
from [GalaxyJS 4.0.0](https://github.com/GalaxyJS/galaxy/tree/3d319a20a12efe382ff6d54ae5a1c8a43d43e8b3).
GSAP loads before GalaxyJS. Fonts, icons, syntax highlighting and animation
code are bundled locally.

## Develop

Work on `develop`. When the guides are ready to publish, open a pull request
from `develop` into `master`, which holds the stable, editable source.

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

Set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**
before merging the source into `master`. Publishing from the branch root would
serve the unbuilt project.

The [documentation workflow](.github/workflows/pages.yml) runs `npm test` on
pull requests targeting `master` and pushes to `master`. Only a successful
push build deploys the tested `dist/` contents, including the site license, to
[GitHub Pages](https://galaxyjs.github.io/). Don't commit generated files.

