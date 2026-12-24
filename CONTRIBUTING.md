# Contributing to the FiSOC Events Website

Thank you for helping build the official events website for **FiSOC — Finance and Economics Club, Cummins College of Engineering for Women, Pune**.

See the full detailed guidelines below (also mirrored in [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md)).

---

## 1. How to Run the Project

```bash
npm install
npm run dev
```

Useful scripts:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local Vite development server |
| `npm run build` | Type-check (`tsc -b`) and build for production |
| `npm run lint` | Run Oxlint checks |
| `npm run preview` | Preview the production build locally |

---

## 2. Where Components Are Located

```text
src/
├── app/
│   ├── App.tsx                  # Root app shell with RouterProvider + Suspense
│   └── router.tsx               # Route definitions (/, /events, /events/:slug, *)
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx/.css      # Sticky navigation bar + mobile drawer
│   │   └── Footer.tsx/.css      # Contact section placeholders + footer
│   ├── home/
│   │   ├── Hero.tsx/.css        # Landing hero & playing-card tableau
│   │   ├── About.tsx/.css       # Club overview, mission, vision, highlights
│   │   └── Gallery.tsx/.css     # Archive grid + accessible lightbox modal
│   ├── events/
│   │   ├── EventCard.tsx/.css   # Reusable card component
│   │   ├── EventGrid.tsx/.css   # Responsive grid + category filter bar
│   │   ├── EventDetailsContent.tsx/.css # Reusable detail page body
│   │   └── RegistrationCTA.tsx/.css     # Safe external URL / placeholder handler
│   └── ui/
│       ├── Button.tsx/.css      # Shared button/link primitive
│       ├── SectionHeading.tsx/.css # Consistent editorial section header
│       ├── LoadingState.tsx/.css   # Suspense fallback loader
│       └── SuitGlyph.tsx        # Vector suit icons & custom event artwork
├── data/
│   └── events.ts                # Single source of truth for events, club info, gallery
├── hooks/
│   └── useScrollReveal.ts       # IntersectionObserver reveal hook
├── lib/
│   └── motion.ts                # Shared Motion easing & variants
├── pages/
│   ├── Home.tsx/.css            # Single-page landing experience
│   ├── Events.tsx/.css          # Full events directory with search & filters
│   ├── EventDetails.tsx         # Dynamic route reading :slug from events.ts
│   └── NotFound.tsx/.css        # Themed 404 page
├── styles/
│   ├── theme.css                # Brand colors, typography, spacing, shadows
│   └── globals.css              # Resets, surfaces, textures, utilities
├── types/
│   └── event.ts                 # TypeScript interfaces for events & motifs
└── main.tsx                     # Application entry point
```

---

## 3. Where to Update Event Details

All event information lives in **`src/data/events.ts`**.

- Update `CLUB_INFO` for official email, phone, campus room, and social media URLs.
- Update `EVENTS` to edit event titles, taglines, descriptions, dates, times, venues, rules, schedules, SPOCs, prize pools, `registrationStatus` (`"open" | "coming-soon" | "closed"`), and external `registrationUrl` (Unstop or Google Forms).
- Set `isPlaceholder: false` once an event entry has been verified by the organizing team.
- Do **not** hardcode event data inside components or duplicate pages.

---

## 4. How to Add Images and Graphics

1. Place compressed images inside `public/assets/` (for example `public/assets/events/my-event-cover.jpg` or `public/assets/gallery/photo-01.jpg`).
2. In `src/data/events.ts`, set:
   - `image: '/assets/events/my-event-cover.jpg'` on the relevant event entry (when empty, the built-in vector `EventArtwork` renders automatically).
   - `src: '/assets/gallery/photo-01.jpg'` on the relevant item in `GALLERY_ITEMS`.
3. Keep filenames lowercase and hyphenated (`trading-floor-2026.webp`).
4. Avoid external hotlinked URLs that can break before launch.

---

## 5. How to Modify Theme Colours and Typography

Open **`src/styles/theme.css`**:

- Core colors: `--color-oxblood`, `--color-wine`, `--color-gold`, `--color-parchment`, `--color-charcoal`.
- Typography: `--font-display`, `--font-editorial`, `--font-sans` (paired with the Google Fonts `<link>` in `index.html`).
- Layout scale: `--container-max`, `--nav-height`, `--section-space`, radii, shadows, and easing tokens.

Because components reference semantic CSS variables, updating `theme.css` updates the entire website consistently.

---

## 6. Feature Branch & Pull Request Workflow

1. Pull the latest `develop` branch:
   ```bash
   git checkout develop
   git pull origin develop
   ```
2. Create a descriptive branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. Make focused edits, keeping unrelated files untouched.
4. Validate locally before pushing:
   ```bash
   npm run build
   npm run lint
   ```
5. Commit using conventional prefixes (`feat:`, `fix:`, `style:`, `docs:`, `refactor:`):
   ```bash
   git add .
   git commit -m "feat: update event card hover interaction"
   git push -u origin feature/your-feature-name
   ```
6. Open a Pull Request targeting **`develop`**, fill in the PR template, and attach screenshots for visual changes. Never push directly to `main` or `develop`.
