# Dootsie's

Official website for Dootsie's, an Italian restaurant in Greenville, South Carolina.

## Overview

The site is built with Next.js App Router and includes:

- Home, About, Menu, and Reservation pages
- Animated page transitions and navigation
- GSAP animations and Lenis smooth scrolling
- Responsive image and layout presentation
- Restaurant metadata, structured data, robots directives, and sitemap
- Google Analytics integration
- Cloudflare Workers deployment through OpenNext

## Tech stack

- Next.js 16
- React 19
- GSAP and `@gsap/react`
- Lenis
- `next-view-transitions`
- CSS
- OpenNext for Cloudflare
- Wrangler

## Local development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Before committing changes, run:

```bash
npm run lint
npm run build
```

## Project structure

```text
src/
├── app/              # App Router pages, layout, sitemap, and metadata
├── components/       # Shared navigation, preloader, footer, and page sections
├── hooks/            # Custom React hooks
└── lib/              # Shared restaurant and site metadata
public/
├── assets/           # Shared images
├── about/            # About page imagery
├── chefs/            # Chef portraits
├── dining-menu/      # Dining menu imagery
├── home/             # Home page imagery
└── cta/              # Call-to-action imagery
```

## Routes

- `/` - Home
- `/about` - About Dootsie's
- `/menu` - Dining menu
- `/reservation` - Reservations

The sitemap is generated in `src/app/sitemap.js`. The canonical site URL and restaurant details are centralized in `src/lib/site.js`.

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local Next.js development server |
| `npm run build` | Create a production Next.js build |
| `npm start` | Start the production Next.js server |
| `npm run lint` | Run ESLint |
| `npm run preview` | Build and preview the Cloudflare deployment locally |
| `npm run deploy` | Build and deploy the production Cloudflare Worker |
| `npm run deploy:staging` | Build and deploy the staging Cloudflare Worker |
| `npm run upload` | Build and upload the Cloudflare deployment |
| `npm run cf-typegen` | Generate Cloudflare environment types |

## Cloudflare deployment

Production configuration is in `wrangler.jsonc`. Staging configuration is in `wrangler.staging.jsonc`.

Deploy production:

```bash
npm run deploy
```

Deploy the currently checked-out branch to staging:

```bash
npm run deploy:staging
```

The staging build sets `SITE_ENV=staging`, which adds a `noindex` directive to search-engine robots metadata. Wrangler prints the staging `workers.dev` URL after deployment.

Staging is publicly accessible and shares the Cloudflare account's usage limits. It is not access control. If staging must be private, protect it separately. Keep `wrangler.staging.jsonc` in sync with production configuration and add separate staging resources if Worker bindings are introduced.

## Netlify configuration

`netlify.toml` contains a Netlify Next.js build configuration for the `.next` output. The repository's primary deployment scripts target Cloudflare OpenNext.
