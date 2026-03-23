# Urbanist Singapore Clone

Fast, static Astro prototype inspired by the layout and mood of `urbanistsingapore.com`, rebuilt with original placeholder copy and local SVG assets.

Final deployment URL:
`https://leongbryan.github.io/urbanist-singapore-clone/`

## Install

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Preview Production Output

```bash
npm run preview
```

## Deployment

GitHub Pages deployment is handled by `.github/workflows/deploy.yml`.

Base path:
`/urbanist-singapore-clone/`

On push to `main`, GitHub Actions will install dependencies, build the Astro site, upload `dist/`, and deploy to GitHub Pages.

## Content Editing

All main content lives in `src/data/site.ts`.

## Notes

- All copy and artwork are original placeholders.
- The site is fully static and GitHub Pages friendly.
- No backend, CMS, or paid services are required.
