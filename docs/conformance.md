# Baseline site conformance

Every Ribose property site must meet the same baseline, enforced by
`scripts/site-conformance-check.mjs` (see the harmonization drive tracked in
[riboseinc/www.ribose.com](https://github.com/riboseinc/www.ribose.com) and the
per-site restoration tracker in
[#239](https://github.com/riboseinc/www.ribose.com/issues/239)). The check runs
in CI for this template and can be run against any built site directory or
deployed URL.

## What is enforced

### 1. Required routes serve content

| Route | Accepted |
| --- | --- |
| `/` | `index.html` |
| `/privacy/` | `/privacy/` or `/privacy` |
| `/terms/` | `/terms/` or `/terms` |
| 404 handling | `404.html` (directory mode); `404.html` served or an unknown path returning HTTP 404 (URL mode) |
| sitemap | `/sitemap-index.xml` or `/sitemap.xml` |
| robots | `/robots.txt` |
| NewsML-G2 feed | `/news-data/newsml.xml` |

### 2. Home page carries the publisher chrome

Checks run against the markup of `/` (publisher wording is configurable — see
"Non-network sites" below; the defaults are the Ribose network strings):

- a `<footer>` containing the attribution "An open source project of Ribose";
- a footer copyright line (©, a year, and "Ribose");
- a footer link to `ribose.com`;
- a GitHub link anywhere on the page (nav or footer);
- a theme toggle control — heuristic: a button/input/select/label/summary (or
  an element with `role="button"`/`role="switch"`) whose attributes mention
  `theme`, `dark mode`, `light/dark`, or `color scheme`;
- a mobile nav control — heuristic: the same control shapes with attributes
  mentioning `menu`, `navigation`, `nav`, `hamburger`, or `drawer`;
- a footer content-license link — an anchor whose href or text mentions
  `creativecommons.org`, `license`, `licensing`, or `cc by`.

The heuristics are intentionally tolerant of implementation (e.g. a Vue
island server-rendered by Astro is still plain HTML in the build output).

### 3. Internal links resolve

Every local href in the built HTML must resolve. "Local" means relative hrefs,
plus absolute `http(s)` hrefs whose origin matches the site origin
(auto-detected from `astro.config.mjs`, or pass `--origin`). In directory mode
each href must map to a file in the build output; in URL mode each internal
URL must return a non-error response. `mailto:`, `tel:`, hash-only, and
cross-origin links are ignored. This is the machine check for "no internal
404s".

## Running it

```sh
npm run build
npm run check:conformance                    # built site in dist/
node scripts/site-conformance-check.mjs --site-dir dist
node scripts/site-conformance-check.mjs --url https://www.example.org
```

Useful options:

| Option | Meaning |
| --- | --- |
| `--site-dir <dir>` | Built site directory (default `dist`) |
| `--url <base>` | Check a deployed site over HTTP instead |
| `--origin <url>` | Treat absolute links to this origin as internal (directory mode) |
| `--max-pages <n>` | Remote crawl request cap (default 200) |
| `--timeout <ms>` | Per-request timeout in URL mode (default 10000) |
| `--hub` | Corporate hub mode: skip the attribution check |
| `--owner <name>` | Publisher the footer must name in its copyright line (default `Ribose`) |
| `--owner-url <url>` | Footer link required for the publisher; host match, `www.` ignored (default `https://www.ribose.com`) |
| `--attribution <s>` | Attribution phrase the footer must contain; `""` skips it (default "An open source project of Ribose") |
| `--json` | Machine-readable report (for audits) |

Exit codes: `0` all checks pass, `1` at least one check failed, `2` usage or
setup error (e.g. missing build directory).

## Non-network sites

The three publisher checks (attribution phrase, © year + owner, publisher link)
encode the Ribose network wording by default. A site that is not a Ribose
network site — a customer, SDO/community or confidential-affiliation site (see
[riboseinc/site-guidelines, 00-site-categories.md](https://github.com/riboseinc/site-guidelines/blob/main/00-site-categories.md)) — passes its own publisher
instead, so the same 16 checks stay a hard gate:

```sh
# signatif.org — a CalConnect standard
node scripts/site-conformance-check.mjs --owner CalConnect \
  --owner-url https://www.calconnect.org --attribution "A CalConnect standard"

# sinocrypt.org — its own publisher, no external publisher link
node scripts/site-conformance-check.mjs --owner SinoCrypt
```

With a non-default `--owner`, the attribution and publisher-link checks are
**skipped** unless `--attribution` / `--owner-url` are given explicitly, and
the copyright check looks for `© <year> <owner>`. Nothing else changes: the
routes, theme toggle, mobile nav, GitHub link, licence link and internal-link
checks apply to every site regardless of category.

Example output:

```
Required routes
  PASS  /                                   index.html
  PASS  /privacy/ (or /privacy)             privacy/index.html
  ...
Home page elements
  PASS  footer Ribose attribution ("An open source project of Ribose")
  ...
Internal link integrity
  PASS  23 local hrefs checked across 7 HTML pages  0 broken

Summary: 17 passed, 0 failed, 0 skipped
Conformance check PASSED
```

## Adopting it in another site

1. **Copy**: `scripts/site-conformance-check.mjs` is dependency-free (Node
   built-ins only). Copy it into your site's `scripts/` and add
   `"check:conformance": "node scripts/site-conformance-check.mjs"` to your
   `package.json` scripts, or run it directly with `node`.
2. **Or npx**: the template exposes the checker as its `bin`, so
   `npx --yes github:riboseinc/site-template site-conformance-check --site-dir dist`
   works from any checkout with access to this repository.
3. **CI**: add a step after your build:
   ```yaml
   - name: Site conformance check
     run: npm run check:conformance
   ```
4. Fix what it reports — the harmonization drive rolls missing baseline
   elements out per site via PRs.

## Baseline items not (yet) machine-checked

The harmonization baseline also includes items this script does not verify,
because they need judgment or a browser: site search, docs sidebar with active
states, TOC, prev/next, heading anchors, code-copy buttons, skip link /
`aria-current` / focus states (the template ships them), legacy-URL redirect
history, and the quality of the legal pages themselves. Track those in the
per-site issues under
[#239](https://github.com/riboseinc/www.ribose.com/issues/239).

## Template baseline coverage

The scaffold ships everything the checker enforces and the chrome it can:

- `/privacy/` and `/terms/` placeholder pages (clearly marked for site owners
  to replace) linked from the footer;
- footer with Ribose attribution, © year Ribose, ribose.com link, and the
  CC BY 4.0 content-license link;
- GitHub link in the footer (edit `src/layouts/Base.astro` to point at the
  property's repo);
- light/dark theme toggle — system default, persisted in `localStorage`,
  applied before first paint (no FOUC);
- mobile nav toggle with `aria-expanded`, `aria-current` nav states, skip
  link, visible focus outlines;
- `src/pages/404.astro`, `robots.txt` endpoint, `@astrojs/sitemap`,
  `@astrojs/rss` feed at `/rss.xml`, favicon/apple-touch-icon/manifest;
- NewsML-G2 feed at `/news-data/newsml.xml` from the dated blog collection.
