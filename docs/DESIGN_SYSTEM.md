# FiSOC Design System

**Theme:** Casino Royale meets Luxury Finance

## Color Palette

Defined in `src/styles/theme.css`:

| Token | Hex | Usage |
| --- | --- | --- |
| `--color-oxblood` | `#450609` | Hero canvas, velvet surfaces, primary badges |
| `--color-wine` | `#6F171B` | Radial highlights, hover fills, secondary accents |
| `--color-gold` | `#C6A56A` | Borders, hairlines, icons, eyebrows, active CTAs |
| `--color-parchment` | `#F1E5D0` | Alternating contrast sections (`About`, `Gallery`, detail blocks) |
| `--color-charcoal` | `#171313` | Navbar backdrop, dark section canvas, footer anchor, body ink |

## Typography

| Token | Family | Usage |
| --- | --- | --- |
| `--font-display` | Playfair Display, Georgia, serif | Hero headline, section headings, card titles |
| `--font-editorial` | Cormorant Garamond, Georgia, serif | Lead prose, event taglines, card stamps |
| `--font-sans` | DM Sans, system-ui, sans-serif | Body copy, navigation, buttons, labels, metadata |

## Surface Cadence

1. **Navbar** — Dark translucent charcoal + gold rule
2. **Hero** — Deep oxblood/charcoal velvet tableau
3. **Events** — Charcoal house floor with gold-framed cards
4. **About** — Warm parchment editorial spread
5. **Gallery** — Warm parchment contact-sheet grid + dark lightbox
6. **Footer / Contact** — Deep charcoal/oxblood anchor

## Reusable UI Primitives

- `Button` (`primary`, `secondary`, `wine`, `ghost`)
- `SectionHeading` (eyebrow suit, display title, diamond rule, description)
- `SuitGlyph` & `EventArtwork` (vector card suits & motif illustrations)
- `LoadingState` (Suspense fallback)
