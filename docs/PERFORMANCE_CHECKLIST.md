# Performance Checklist

## Rendering strategy
- [ ] Page-level components default to Server Components; `'use client'` is
      added only at the leaf that actually needs interactivity (see
      `components/ui/Modal/Modal.tsx` vs. `app/page.tsx`).
- [ ] Static routes use `generateStaticParams` to pre-render at build time
      instead of computing on every request (see `app/lab/[component]/page.tsx`).
- [ ] No client component imports a large library that could instead be
      resolved/rendered on the server.

## Bundle size
- [ ] Client islands are kept small and specific (`ModalDemo`, `ButtonDemo`)
      rather than making an entire page client-rendered for one interactive piece.
- [ ] Locale dictionaries are dynamically imported per-locale (`getDictionary.ts`)
      so a visitor never downloads a language they didn't request.

## Rendering cost
- [ ] Expensive computations in components are memoized where profiling shows a need
      (avoid premature `useMemo`/`useCallback` — measure first).
- [ ] Lists render with stable `key`s derived from data identity, not array index.

## Assets
- [ ] Images use `next/image` for automatic sizing, lazy loading, and format negotiation.
- [ ] Fonts are loaded via `next/font` to avoid layout shift and extra font-loading round trips.

## Motion cost
- [ ] Animations use `transform`/`opacity` (GPU-composited) rather than
      properties that trigger layout (`width`, `top`, `margin`).

## Verification
- [ ] `npm run build` — check the route output table for unexpectedly large
      First Load JS on any route.
- [ ] Lighthouse/PageSpeed pass on the built output, targeting green Core Web Vitals.
