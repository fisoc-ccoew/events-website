import type { CardSuit, EventMotif } from '../types/event';
import { CardFrame } from '../components/ui/CardFrame';
import {
  CornerFiligree,
  EngravedEventArt,
  GuillocheRing,
  LedgerDivider,
  PokerChipEmblem,
  VintageDie,
} from '../components/ui/CasinoMotifs';
import type { DieValue } from '../components/ui/CasinoMotifs';
import { WaxSeal } from '../components/ui/WaxSeal';
import './VisualShowcase.css';

const PLATE_SPECIMENS: Array<{ motif: EventMotif; suit: CardSuit; rank: string }> = [
  { motif: 'trading', suit: 'spade', rank: 'A' },
  { motif: 'strategy', suit: 'diamond', rank: 'K' },
  { motif: 'auction', suit: 'club', rank: 'Q' },
  { motif: 'policy', suit: 'heart', rank: 'J' },
  { motif: 'quiz', suit: 'spade', rank: '10' },
  { motif: 'poker', suit: 'diamond', rank: 'A' },
];

const DIE_FACES: DieValue[] = [1, 2, 3, 4, 5, 6];

export function VisualShowcase() {
  return (
    <div className="showcase">
      {/* Header */}
      <header className="showcase__hero surface-oxblood">
        <div className="grain-overlay" aria-hidden="true" />
        <GuillocheRing size={340} tone="gold" className="showcase__hero-ring" />
        <div className="container showcase__hero-inner">
          <p className="showcase__badge">Isolated Component Preview &middot; Group 1</p>
          <h1 className="showcase__title">
            Casino Royale <em>Visual Showcase</em>
          </h1>
          <p className="showcase__subtitle">
            Standalone specimen sheet for inspecting <code>WaxSeal</code>,{' '}
            <code>CasinoMotifs</code>, and <code>CardFrame</code> across dark, oxblood, and
            parchment surfaces. No existing M1–M6 components, data, or routes were modified.
          </p>
          <nav className="showcase__nav" aria-label="Showcase sections">
            <a href="#wax-seals" className="showcase__nav-link">
              Wax Seals
            </a>
            <a href="#engraved-plates" className="showcase__nav-link">
              Engraved Plates
            </a>
            <a href="#casino-motifs" className="showcase__nav-link">
              Casino Motifs
            </a>
            <a href="#card-frames" className="showcase__nav-link">
              Card Frames
            </a>
            <a href="#vignette" className="showcase__nav-link">
              Combined Vignette
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* 1. Wax Seals */}
        <section id="wax-seals" className="showcase__section surface-parchment">
          <div className="grain-overlay" aria-hidden="true" />
          <div className="container showcase__section-inner">
            <div className="showcase__section-head">
              <p className="showcase__section-kicker">01 &middot; WaxSeal.tsx</p>
              <h2 className="showcase__section-title">Embossed Sealing Wax Stamps</h2>
              <LedgerDivider suit="spade" tone="oxblood" />
              <p className="showcase__section-desc">
                Hover over each seal to inspect the lift and specular sheen response. Shown on both
                warm parchment and dark charcoal surfaces.
              </p>
            </div>

            <div className="showcase__mats">
              <div className="showcase__mat showcase__mat--parchment">
                <p className="showcase__mat-label">Variants on Parchment</p>
                <div className="showcase__row">
                  <div className="showcase__specimen">
                    <WaxSeal variant="oxblood" size="lg" suit="spade" interactive tilt={-7} />
                    <span className="showcase__caption">Oxblood &middot; Spade</span>
                  </div>
                  <div className="showcase__specimen">
                    <WaxSeal variant="wine" size="lg" suit="heart" interactive tilt={4} />
                    <span className="showcase__caption">Wine &middot; Heart</span>
                  </div>
                  <div className="showcase__specimen">
                    <WaxSeal variant="gold" size="lg" suit="diamond" interactive tilt={-3} />
                    <span className="showcase__caption">Gold &middot; Diamond</span>
                  </div>
                </div>
              </div>

              <div className="showcase__mat">
                <p className="showcase__mat-label">Sizes, Monograms &amp; Ring Text</p>
                <div className="showcase__row">
                  <div className="showcase__specimen">
                    <WaxSeal variant="oxblood" size="sm" suit="club" interactive />
                    <span className="showcase__caption">Small (54px)</span>
                  </div>
                  <div className="showcase__specimen">
                    <WaxSeal variant="wine" size="md" monogram="F" interactive tilt={5} />
                    <span className="showcase__caption">Medium &middot; Monogram</span>
                  </div>
                  <div className="showcase__specimen">
                    <WaxSeal
                      variant="oxblood"
                      size="lg"
                      monogram="FS"
                      ringText="FISOC · CCOEW · PUNE ·"
                      interactive
                      tilt={-4}
                    />
                    <span className="showcase__caption">Large &middot; Ring Text</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Engraved Event Plates */}
        <section id="engraved-plates" className="showcase__section surface-dark">
          <div className="grain-overlay" aria-hidden="true" />
          <div className="container showcase__section-inner">
            <div className="showcase__section-head">
              <p className="showcase__section-kicker">02 &middot; CasinoMotifs.tsx</p>
              <h2 className="showcase__section-title">Six Engraved Event Artwork Plates</h2>
              <LedgerDivider suit="diamond" tone="gold" />
              <p className="showcase__section-desc">
                All six 16:9 vintage banknote-style SVG plates with diagonal hatch shading,
                double-ruled borders, serif indices, and real vector corner suit stamps.
              </p>
            </div>

            <div className="showcase__plates">
              {PLATE_SPECIMENS.map(({ motif, suit, rank }) => (
                <article key={motif} className="showcase__plate-card">
                  <div className="showcase__plate-media">
                    <EngravedEventArt motif={motif} suit={suit} rank={rank} />
                  </div>
                  <div className="showcase__plate-meta">
                    <span className="showcase__plate-name">{motif}</span>
                    <span>
                      Rank {rank} &middot; {suit}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Poker Chips, Dice, Filigree, Guilloche & Dividers */}
        <section id="casino-motifs" className="showcase__section surface-oxblood">
          <div className="grain-overlay" aria-hidden="true" />
          <div className="container showcase__section-inner">
            <div className="showcase__section-head">
              <p className="showcase__section-kicker">03 &middot; CasinoMotifs.tsx</p>
              <h2 className="showcase__section-title">
                Poker Chips, Dice, Filigree &amp; Dividers
              </h2>
              <LedgerDivider suit="club" tone="gold" />
            </div>

            <div className="showcase__motifs-grid">
              <div className="showcase__mat">
                <p className="showcase__mat-label">PokerChipEmblem (Hover Interactive)</p>
                <div className="showcase__row">
                  <div className="showcase__specimen">
                    <PokerChipEmblem
                      size={104}
                      variant="oxblood"
                      label="FiSOC"
                      sublabel="Club"
                      suit="spade"
                      interactive
                    />
                    <span className="showcase__caption">Oxblood</span>
                  </div>
                  <div className="showcase__specimen">
                    <PokerChipEmblem
                      size={104}
                      variant="charcoal"
                      label="TABLE"
                      sublabel="No. 01"
                      suit="diamond"
                      interactive
                    />
                    <span className="showcase__caption">Charcoal</span>
                  </div>
                  <div className="showcase__specimen">
                    <PokerChipEmblem
                      size={104}
                      variant="parchment"
                      label="VIP"
                      sublabel="Pass"
                      suit="heart"
                      interactive
                    />
                    <span className="showcase__caption">Parchment</span>
                  </div>
                </div>
              </div>

              <div className="showcase__mat">
                <p className="showcase__mat-label">VintageDie (Pips 1–6 &amp; Variants)</p>
                <div className="showcase__row">
                  {DIE_FACES.map((face, idx) => (
                    <div key={face} className="showcase__specimen">
                      <VintageDie
                        value={face}
                        size={54}
                        variant={idx % 3 === 0 ? 'ivory' : idx % 3 === 1 ? 'oxblood' : 'charcoal'}
                        rotate={(idx % 2 === 0 ? 1 : -1) * (6 + idx * 2)}
                        interactive
                      />
                      <span className="showcase__caption">Pip {face}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="showcase__mat">
                <p className="showcase__mat-label">CornerFiligree (All 4 Positions)</p>
                <div className="showcase__corner-box">
                  <CornerFiligree position="tl" size={32} tone="gold" className="showcase__corner-pos showcase__corner-pos--tl" />
                  <CornerFiligree position="tr" size={32} tone="gold" className="showcase__corner-pos showcase__corner-pos--tr" />
                  <CornerFiligree position="bl" size={32} tone="gold" className="showcase__corner-pos showcase__corner-pos--bl" />
                  <CornerFiligree position="br" size={32} tone="gold" className="showcase__corner-pos showcase__corner-pos--br" />
                  <GuillocheRing size={120} tone="gold" />
                </div>
              </div>

              <div className="showcase__mat showcase__mat--parchment">
                <p className="showcase__mat-label">LedgerDivider &amp; Wine Filigree on Parchment</p>
                <div className="showcase__corner-box">
                  <CornerFiligree position="tl" size={28} tone="wine" className="showcase__corner-pos showcase__corner-pos--tl" />
                  <CornerFiligree position="tr" size={28} tone="wine" className="showcase__corner-pos showcase__corner-pos--tr" />
                  <CornerFiligree position="bl" size={28} tone="wine" className="showcase__corner-pos showcase__corner-pos--bl" />
                  <CornerFiligree position="br" size={28} tone="wine" className="showcase__corner-pos showcase__corner-pos--br" />
                  <div className="showcase__dividers">
                    <LedgerDivider suit="spade" tone="oxblood" />
                    <LedgerDivider suit="diamond" tone="wine" compact />
                    <LedgerDivider suit="heart" tone="oxblood" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. CardFrame Variants */}
        <section id="card-frames" className="showcase__section surface-dark">
          <div className="grain-overlay" aria-hidden="true" />
          <div className="container showcase__section-inner">
            <div className="showcase__section-head">
              <p className="showcase__section-kicker">04 &middot; CardFrame.tsx</p>
              <h2 className="showcase__section-title">Double-Ruled Card Frame Surfaces</h2>
              <LedgerDivider suit="heart" tone="gold" />
              <p className="showcase__section-desc">
                Hover each frame to preview the lift, border glow, corner filigree highlight, and
                diagonal foil sheen sweep.
              </p>
            </div>

            <div className="showcase__frames">
              <CardFrame variant="dark" padding="md" interactive as="article">
                <span className="eyebrow">Variant &middot; Dark</span>
                <h3 className="showcase__frame-title">Diamond Felt Floor</h3>
                <p className="showcase__frame-text">
                  Subtle diagonal felt weave, recessed gold hairline rule, and corner brackets for
                  event listings and directory tiles.
                </p>
              </CardFrame>

              <CardFrame variant="oxblood" padding="md" interactive as="article">
                <span className="eyebrow">Variant &middot; Oxblood</span>
                <h3 className="showcase__frame-title">Velvet Reserve</h3>
                <p className="showcase__frame-text">
                  Rich oxblood-to-wine radial vignette framed in antique gold — suited for featured
                  CTAs, registration cards, or hero accents.
                </p>
              </CardFrame>

              <CardFrame variant="parchment" padding="md" interactive as="article">
                <span className="eyebrow">Variant &middot; Parchment</span>
                <h3 className="showcase__frame-title">Vintage Ledger</h3>
                <p className="showcase__frame-text">
                  Warm cotton paper gradient with wine filigree corners and brass inner hairline —
                  ideal for mission bonds and detail sheets.
                </p>
              </CardFrame>
            </div>
          </div>
        </section>

        {/* 5. Combined Vignette */}
        <section id="vignette" className="showcase__section surface-parchment">
          <div className="grain-overlay" aria-hidden="true" />
          <div className="container showcase__section-inner">
            <div className="showcase__section-head">
              <p className="showcase__section-kicker">05 &middot; Preview Composition</p>
              <h2 className="showcase__section-title">How All Six Files Harmonize Together</h2>
              <LedgerDivider suit="spade" tone="oxblood" />
            </div>

            <div className="showcase__vignette-grid">
              <CardFrame variant="parchment" padding="lg" interactive as="article">
                <div className="showcase__cert">
                  <div>
                    <span className="eyebrow">Preview Certificate &middot; Placeholder</span>
                    <h3 className="showcase__cert-title">Sample Editorial Certificate</h3>
                  </div>
                  <p className="showcase__cert-body">
                    &ldquo;Placeholder copy demonstrating how <code>CardFrame</code>,{' '}
                    <code>LedgerDivider</code>, and an embossed <code>WaxSeal</code> pair cleanly on
                    warm parchment without altering any existing club section.&rdquo;
                  </p>
                  <div className="showcase__cert-footer">
                    <LedgerDivider suit="diamond" tone="wine" compact />
                    <WaxSeal
                      variant="oxblood"
                      size="md"
                      monogram="FS"
                      ringText="PREVIEW · SEAL ·"
                      interactive
                      tilt={-8}
                    />
                  </div>
                </div>
              </CardFrame>

              <CardFrame variant="oxblood" padding="lg" interactive as="article">
                <div className="showcase__table-card">
                  <span className="eyebrow">Table Props &middot; Interactive</span>
                  <div className="showcase__table-props">
                    <PokerChipEmblem
                      size={112}
                      variant="oxblood"
                      label="FiSOC"
                      sublabel="Royale"
                      suit="spade"
                      interactive
                    />
                    <VintageDie value={5} size={60} variant="ivory" rotate={14} interactive />
                  </div>
                  <LedgerDivider suit="spade" tone="gold" compact />
                  <p className="showcase__frame-text">
                    All primitives scale crisply via inline SVG &amp; CSS variables with zero added
                    dependencies.
                  </p>
                </div>
              </CardFrame>
            </div>
          </div>
        </section>
      </main>

      <footer className="showcase__footer">
        <div className="container">
          Local preview file: <code>visual-showcase.html</code> &amp; <code>src/preview/</code>{' '}
          &mdash; excluded from production bundle and safe to remove before PR.
        </div>
      </footer>
    </div>
  );
}
