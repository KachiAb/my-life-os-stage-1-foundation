# MY LIFE OS

A private workspace for running your life in one place. This is **Stage 1: Project Foundation**: the application shell, design system, Supabase wiring and tooling. No modules have been built yet.

## Stack

Next.js 16 (App Router), React 19, strict TypeScript, Tailwind CSS 4, shadcn/ui, Supabase, Vitest, ESLint, Prettier.

## Setup

You need Node.js 22.12 or later.

```bash
npm install
cp .env.example .env.local   # optional in Stage 1, see below
npm run dev                  # http://localhost:3000
```

### Connecting Supabase

The app runs without Supabase and reports it as "Not configured" on the System status page. To connect it:

1. Create a project at [supabase.com](https://supabase.com).
2. Copy the project URL and the **publishable** key into `.env.local`.
3. Restart the dev server and open `/system`. It makes a real request to your project and shows the result.

`NEXT_PUBLIC_` values are fixed at build time, so a production app must be rebuilt after changing them.

## Commands

| Command             | What it does                                         |
| ------------------- | ---------------------------------------------------- |
| `npm run dev`       | Start the development server                         |
| `npm run build`     | Create a production build                            |
| `npm start`         | Serve the production build                           |
| `npm run check`     | Formatting, lint, types and tests; run before commit |
| `npm run lint`      | ESLint, with warnings treated as errors              |
| `npm run typecheck` | Generate route types, then run TypeScript            |
| `npm test`          | Run the tests once (`npm run test:watch` to watch)   |
| `npm run format`    | Format with Prettier                                 |

## Structure

```text
src/
  app/                 Routes, root layout, global styles, error pages
    (app)/             Pages shown inside the sidebar layout
  components/
    ui/                shadcn/ui primitives
    common/            Shared pieces: page header, empty state, status, errors
    layout/            App shell, sidebar, mobile navigation
  config/              Site details and the navigation list
  features/            One folder per module: its components, logic and tests
  lib/                 Environment validation, helpers, Supabase clients
  test/                Test setup
  proxy.ts             Refreshes the Supabase session on each request
```

### Adding a module

1. Put its components and logic in `src/features/<module>/`.
2. Add its page at `src/app/(app)/<module>/page.tsx`.
3. Add it to `src/config/navigation.ts` once the page works.

Import `createClient` from `@/lib/supabase/server` in server code and from `@/lib/supabase/client` in Client Components.

## Conventions

- **No invented data.** With no records, show `EmptyState`. Never add sample financial data.
- **No dead controls.** Do not ship a button or link before it works.
- **Colours come from tokens** in `src/app/globals.css`. The `/design-system` page shows them.
- **Status is never colour alone.** Use `StatusBadge`, which adds an icon and text.

## Security

- Every `.env*` file except `.env.example` is ignored by git.
- Only the publishable Supabase key belongs in a `NEXT_PUBLIC_` variable. The app refuses to start or build if it finds a secret key there.
- `src/proxy.ts` refreshes sessions; it does not protect pages. Each page and action must verify the user, and every table needs row level security.
- **There is no sign-in yet.** Do not store personal data or deploy publicly until there is.
