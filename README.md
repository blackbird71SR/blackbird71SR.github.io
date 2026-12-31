# [blackbird71SR.github.io](https://blackbird71sr.github.io/)

Personal portfolio built with **TanStack Start**, **Vite**, **Tailwind CSS v4**, and **Sanity CMS**, statically prerendered and deployed to GitHub Pages.

## Local Development

### Portfolio Site

```bash
pnpm install
pnpm dev
```

Build and preview the static site:

```bash
pnpm typecheck
pnpm lint
pnpm build
pnpm preview
```

### Sanity Studio

```bash
cd sanity
pnpm install
pnpm dev
```

## Environment Variables

Copy `.env.example` to `.env.local` if you want to override the default Sanity project/dataset:

```env
VITE_SANITY_DATASET=production
VITE_SANITY_PROJECT_ID=52bkdx7j
```
