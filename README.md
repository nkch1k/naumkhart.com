# naumkhart.com

Personal academic and research website of Naum Khart. A static site built with
[Astro](https://astro.build): no client-side JavaScript, no external fonts or trackers,
and math rendered to HTML at build time with KaTeX.

## Run locally

Needs Node.js 22.23.4 or newer (see `.nvmrc`).

```sh
npm install
npm run dev       # http://localhost:4321, drafts visible
npm run build     # type-check (astro check) + build into dist/
npm run preview   # serve dist/
```

## Where content lives

| What | File |
| --- | --- |
| Name, title, bio links, portrait, CV PDF | `src/config.ts` |
| Biography | `src/pages/index.astro` |
| Research directions | `src/pages/research.astro` |
| Publications | `src/data/publications.ts` |
| Projects | `src/data/projects.ts` |
| CV entries | `src/data/cv.ts` |
| Blog posts | `src/content/blog/*.md` or `*.mdx` |
| Static files (images, PDFs) | `public/` |

Placeholders are marked `TODO`; find them all with `grep -rn TODO src`.
Empty fields in `src/config.ts` are not rendered.

### Writing a post

Create `src/content/blog/<slug>.md`; it is published at `/blog/<slug>/`.
`src/content/blog/writing-guide.mdx` is a draft that demonstrates front matter, math, code,
tables and footnotes. Drafts (`draft: true`) appear only in `npm run dev` and are excluded
from the build, RSS and sitemap. Files whose names start with `_` are ignored.

Each post gets a table of contents (when it has three or more sections), a reading time,
and a "Cited as" block with BibTeX.

## Deployment (GitHub Pages)

`.github/workflows/deploy.yml` type-checks and builds every push and pull request, and
deploys `main` to GitHub Pages. `public/CNAME` sets the custom domain.

One-time setup:

1. Push this repository to GitHub.
2. In the repository settings → Pages, set **Source** to **GitHub Actions**.
3. At the DNS provider for `naumkhart.com`, add:
   - `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `AAAA` records for `@`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - `CNAME` record for `www` → `<github-username>.github.io`
4. Settings → Pages: enter `naumkhart.com` as the custom domain, wait for the certificate,
   then tick **Enforce HTTPS**.
5. Recommended: verify the domain under your GitHub account settings → Pages, which
   prevents anyone else from claiming it on GitHub Pages.

The output in `dist/` is plain static files, so any static host (Cloudflare Pages, Netlify,
an S3 bucket) works as well; only the workflow is GitHub-specific.

## Design notes

- One stylesheet (`src/styles/global.css`), system serif for text (Charter on Apple
  devices, Sitka/Cambria on Windows), one accent colour (`--accent`).
- A content security policy is set by `<meta>` in production builds.
- The CV page prints cleanly (navigation and footer are hidden in print).
