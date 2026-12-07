# Dootsie's

A modern restaurant website built with Next.js, featuring smooth animations, a custom preloader, and interactive navigation.

## Tech Stack

- **Framework:** Next.js (App Router)
- **Animations:** GSAP + ScrollTrigger
- **Smooth Scroll:** Lenis
- **Styling:** CSS Modules

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Cloudflare staging

To deploy the currently checked-out branch to the separate staging Worker:

```bash
npm run deploy:staging
```

Wrangler will print the staging `workers.dev` URL. The staging configuration
does not use the live domain; `npm run deploy` still targets production. Staging
is publicly accessible and shares the Cloudflare account's usage limits.
The staging build sets `SITE_ENV=staging` so its pages include a `noindex`
directive. Use `npm run deploy:staging` rather than deploying a production build
to staging. The directive is not access control; protect staging separately
if it must be private.
Keep `wrangler.staging.jsonc` in sync with changes to the production config,
and use separate staging resources if bindings are added.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

src/
├── app/              # Pages (Home, About, Menu, Reservation)
├── components/       # Reusable UI components
│   ├── Nav/          # Navigation with animated overlay menu
│   ├── Preloader/    # Entrance preloader animation
│   ├── Footer/       # Footer with postcard hover effect
│   └── ...
├── hooks/            # Custom React hooks
public/               # Static assets (images, logo)
