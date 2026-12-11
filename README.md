# site-template

Ribose property-site scaffold: **Astro 7 + Vite 8 + Tailwind 4 + Vue**, with
**NewsML-G2 spoke emission** — so new properties start aligned with the network
stack (see [www.ribose.com#217](https://github.com/riboseinc/www.ribose.com/issues/217)).

## Create a new property site

1. Click **Use this template** → create the repo as `<org>/<name>.github.io`.
2. Rename the site: `package.json` `name`, `astro.config.mjs` `site`,
   `spoke.yaml` (`id`, `name`, `base`), the `siteName`/`githubUrl` constants in
   `src/layouts/Base.astro`, and `public/manifest.webmanifest`.
3. Replace the placeholders: `src/pages/privacy.astro` and
   `src/pages/terms.astro` (clearly marked template text), and
   `src/pages/blog/2026-01-01-welcome.md` with real posts
   (`src/pages/blog/YYYY-MM-DD-slug.md`; frontmatter: `layout`, `title`,
   `description`, `authors`, `date`).
4. `npm ci && npm run dev` to work on the site locally.
5. `npm run build` — the site builds to `dist/`, the NewsML-G2 feed is emitted
   to `dist/news-data/` (validated by `newsmlg2`), and the RSS feed is
   generated at `/rss.xml`.
6. `npm run check:conformance` — verifies the network baseline (see below).
7. Deploy: `.github/workflows/build.yml` builds, checks the NewsML-G2 output
   and the site baseline, and deploys to GitHub Pages on `main`. For other
   hosts, point them at `dist/`.
8. Join the news wire: register the site in the wire sites registry
   (`riboseinc/wire`) with its `newsml:` feed URL so the hub imports the posts.

## Baseline conformance

Every property site must meet the network baseline: legal pages, Ribose
attribution/copyright/license footer, GitHub link, light/dark theme, mobile
nav, 404, sitemap/robots, NewsML-G2 news feed, and no broken internal links.
The harmonization drive is tracked in
[riboseinc/www.ribose.com](https://github.com/riboseinc/www.ribose.com); parity
restoration is tracked in
[#239](https://github.com/riboseinc/www.ribose.com/issues/239).

This template ships the baseline and a dependency-free checker
(`scripts/site-conformance-check.mjs`). It runs in CI after every build and can
be pointed at a deployed site:

```sh
npm run build
npm run check:conformance
node scripts/site-conformance-check.mjs --url https://www.example.org
```

See [docs/conformance.md](docs/conformance.md) for what is checked, the CLI
options, output format, and how to adopt the checker in another property site.

## Stack alignment

Core versions are the network-uniform targets and are checked by
`scripts/stack-versions-check.mjs` in `riboseinc/www.ribose.com`:

| package | version |
| --- | --- |
| astro | ^7.4.14 |
| vite | ^8.4 |
| tailwindcss | ^4.3.5 |
| vue | ^3.5.47 |

## Dependency updates

`renovate.json` extends the shared preset
([riboseinc/renovate-config](https://github.com/riboseinc/renovate-config)):
grouped weekly minor updates, individual majors, automerge for devDependency
patches. Install the Renovate GitHub App on the owning org.
