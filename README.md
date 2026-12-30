# Yeerzhati Abudunuer — Academic Personal Homepage

A lightweight, fast static academic homepage built with [Astro](https://astro.build/), styled in the clean minimalist aesthetic of `al-folio`.

## Local Development

```bash
npm install
npm run dev       # Live reload at http://localhost:4321
npm run build     # Static output to ./dist
npm run preview   # Preview built site locally
```

## Updating Content

Most everyday updates only require editing files under `src/data/`:

- `src/data/profile.ts`: Name, affiliation, bio, address, and social links.
- `src/data/news.ts`: Timeline items shown on the homepage and `/news/`.
- `src/data/publications.ts`: Papers, authors, venues, abstracts, BibTeX, links, and optional `preview` images (drop teaser figures into `public/images/papers/`).
- `src/data/cv.ts`: Structured CV sections. Replace `public/pdf/Erzat_CV.pdf` to update the downloadable PDF.

## Deploying to GitHub Pages

1. Rename your repository (or create one) as **`ErzatIam.github.io`** so it publishes at `https://erzatiam.github.io/`.
2. Push this project to the `main` branch.
3. In the repository on GitHub, open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**. Every push to `main` will automatically build and deploy via `.github/workflows/deploy.yml`.
