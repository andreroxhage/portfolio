# andreroxhage.com

My portfolio: projects, experiments and writing on design engineering, UX and creativity psychology.

Live at [andreroxhage.com](https://andreroxhage.com).

## Stack

- Next.js 15 (App Router) and TypeScript
- Tailwind CSS 4 and shadcn/ui
- Framer Motion and three.js
- Neon Postgres and Cloudflare R2 for project videos
- Hosted on Vercel

## Run it locally

```bash
npm install
npm run dev
```

The site runs at http://localhost:3000. Project videos and `npm run build` need `DATABASE_URL` and the `CLOUDFLARE_R2_*` variables in `.env.local`. Without them the dev server still runs, but videos don't load.

## Checks

```bash
npm run build
npm run lint
npx tsc --noEmit
```

## Where things live

- `src/app/data/` holds the content registries (projects, experiments, writing, home copy).
- `src/app/work/` holds the project, experiment and writing pages.
- `DESIGN.md` is the design system reference.
