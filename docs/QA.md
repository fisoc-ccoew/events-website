# QA Checklist

Run through this checklist before merging any feature branch or deploying a release.

## Automated Checks

- [ ] `npm run build` succeeds with zero TypeScript or bundler errors
- [ ] `npm run lint` passes with zero errors

## Navigation & Routing

- [ ] Sticky navbar links scroll smoothly to `#home`, `#events`, `#about`, `#gallery`, `#contact`
- [ ] Navigating to a section link from `/events` or `/events/:slug` returns to `/` and scrolls to the target section
- [ ] Mobile navigation drawer opens, closes via close button, backdrop click, Escape key, and route change
- [ ] All 6 event cards navigate to `/events/:slug`
- [ ] Unknown routes render the themed 404 page

## Interactive States

- [ ] Category filters on Home and `/events` accurately filter the cards
- [ ] Search input on `/events` filters by title, tagline, and category
- [ ] Empty search state displays cleanly when no event matches
- [ ] Gallery lightbox opens, navigates with Prev/Next buttons and Left/Right arrow keys, and closes with Escape or backdrop click
- [ ] `RegistrationCTA` handles `open` (live URL vs pending URL), `coming-soon`, and `closed` without broken links

## Visual & Responsive

- [ ] Tested on desktop (~1440px), laptop (~1280px), tablet (~768px), and mobile (~375px)
- [ ] No horizontal overflow on any viewport
- [ ] Keyboard focus rings remain visible across links, buttons, filters, and modal controls
- [ ] `prefers-reduced-motion` disables non-essential transitions and scroll animations
- [ ] Browser console shows zero runtime errors
