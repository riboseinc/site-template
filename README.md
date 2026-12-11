# site-template

Ribose property-site scaffold: **Astro 7 + Vite 8 + Tailwind 4 + Vue**, with
**NewsML-G2 spoke emission** — so new properties start aligned with the network
stack (see [www.ribose.com#217](https://github.com/riboseinc/www.ribose.com/issues/217)).

## Create a new property site

1. Click **Use this template** → create the repo as `<org>/<name>.github.io`.
2. Rename the site: `package.json` `name`, `astro.config.mjs` `site`, and
   `spoke.yaml` (`id`, `name`, `base`).
3. `npm ci && npm run dev` and replace `src/pages/blog/2026-01-01-welcome.md`
   with real posts (`src/pages/blog/YYYY-MM-DD-slug.md`; frontmatter:
   `layout`, `title`, `description`, `authors`, `date`).
4. `npm run build` — the site builds to `dist/` and the NewsML-G2 feed is
   emitted to `dist/news-data/` (validated by `newsmlg2`).
5. Deploy: `.github/workflows/build.yml` builds, checks the NewsML-G2 output,
   and deploys to GitHub Pages on `main`. For other hosts, point them at
   `dist/`.
6. Join the news wire: register the site in the wire sites registry
   (`riboseinc/wire`) with its `newsml:` feed URL so the hub imports the posts.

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
