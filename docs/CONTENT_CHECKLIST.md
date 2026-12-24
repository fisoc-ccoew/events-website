# Pre-Launch Content Checklist

Every item below currently uses clearly labelled placeholder content. Verify and replace all of these before launching publicly.

## Club & Contact (`src/data/events.ts` -> `CLUB_INFO`)

- [ ] Official club contact email (`contactEmail`)
- [ ] Official phone number (`contactPhone`)
- [ ] Exact campus venue / room number (`officeLocation`)
- [ ] Official Instagram URL (`instagramUrl`)
- [ ] Official LinkedIn URL (`linkedinUrl`)
- [ ] Official main website URL if applicable (`websiteUrl`)

## About Section (`src/components/home/About.tsx`)

- [ ] Official club introduction paragraph
- [ ] Official Mission statement
- [ ] Official Vision statement
- [ ] Verified highlight statistics (participants, partners/sponsors, etc.)

## Six Flagship Events (`src/data/events.ts` -> `EVENTS`)

For each of the 6 events:

- [ ] Replace `title`, `tagline`, and `description`
- [ ] Set verified `date`, `time`, `venue`, and `mode`
- [ ] Confirm `eligibility`, `teamSize`, and `prizePool`
- [ ] Replace placeholder `rules` and `schedule` entries
- [ ] Add verified `spoc` name and contact info
- [ ] Add real external `registrationUrl` (Unstop / Google Forms)
- [ ] Set `registrationStatus` accurately (`open` | `coming-soon` | `closed`)
- [ ] Add event cover image path in `image` (or keep custom SVG artwork)
- [ ] Flip `isPlaceholder` to `false`

## Gallery (`src/data/events.ts` -> `GALLERY_ITEMS`)

- [ ] Compress and save real photographs inside `public/assets/events/`
- [ ] Update each item's `label`, `subtitle`, and `src`
