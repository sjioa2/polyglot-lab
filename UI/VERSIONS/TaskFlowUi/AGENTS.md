# Project rules

## Stack
- Next.js 16 (App Router) + TypeScript strict
- Tailwind CSS v4 + shadcn/ui (add only the components you use)
- lucide-react icons, next/font for fonts, next/image for images
- Server data: fetch in Server Components. Use TanStack Query only for polling or live client data
- Forms: React Hook Form + Zod; validate again on the server
- Package manager: pnpm

## Commands
- `pnpm dev` run locally
- `pnpm lint` and `pnpm exec tsc --noEmit` before finishing any task
- `pnpm build` must pass

## Performance budget (mid-range phone, slow 4G)
- LCP < 2.5 s, INP < 200 ms, CLS < 0.1
- Initial JavaScript per route: aim under 170 KB gzipped

## Rules
- Server Components by default. Put "use client" on the smallest leaf that needs it.
- Stream slow data with <Suspense> and a skeleton of the same size.
- Fetch independent data in parallel (Promise.all), never in a waterfall.
- Lazy-load heavy parts (charts, editors, maps, modals) with next/dynamic.
- Give every image width/height or fill + sizes. Preload only the LCP image.
- Paginate or virtualize lists over about 100 rows.
- Animate only transform and opacity; respect prefers-reduced-motion.
- No new dependency without saying why and its size.

## UI
- Mobile first; check 360 px, 768 px and 1280 px.
- Use design tokens (CSS variables) for color, spacing and radius. No random hex values.
- Every data view has loading, empty, error and success states.
- Keyboard accessible, visible focus, labelled inputs, WCAG AA contrast.

## Structure
- app/ routes, components/ui/ shadcn, components/ shared,
  features/<name>/ feature code, lib/ helpers

## Way of working
- For changes touching more than 2 files, give a short plan first.
- Make small changes; do not refactor unrelated code.
- Never commit secrets or edit .env files.
- Report what you changed, what you ran, and what you could not verify.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
