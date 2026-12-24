import type { CardSuit, EventMotif } from '../../types/event';

interface SuitGlyphProps {
  suit: CardSuit;
  className?: string;
  size?: number;
}

/**
 * Clean vector playing-card suits used consistently across cards, dividers,
 * headers, and hero compositions without relying on inconsistent emoji fonts.
 */
export function SuitGlyph({ suit, className, size = 18 }: SuitGlyphProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      {suit === 'spade' && (
        <path d="M12 2.5C9.4 6.9 4.5 9.6 4.5 14a4.5 4.5 0 0 0 4.6 4.5c1.5 0 2.5-.8 2.9-1.7.4.9 1.4 1.7 2.9 1.7A4.5 4.5 0 0 0 19.5 14c0-4.4-4.9-7.1-7.5-11.5Zm-1.1 15.2L9 21.5h6l-1.9-3.8h-2.2Z" />
      )}
      {suit === 'diamond' && (
        <path d="M12 2.5 19.5 12 12 21.5 4.5 12 12 2.5Z" />
      )}
      {suit === 'club' && (
        <path d="M12 3a3.7 3.7 0 0 0-3.2 5.5A3.8 3.8 0 0 0 4.5 12.2a3.8 3.8 0 0 0 6.2 2.9c-.1 2.2-.8 4.4-2.2 6.4h7c-1.4-2-2.1-4.2-2.2-6.4a3.8 3.8 0 0 0 6.2-2.9 3.8 3.8 0 0 0-4.3-3.7A3.7 3.7 0 0 0 12 3Z" />
      )}
      {suit === 'heart' && (
        <path d="M12 20.8c-.4 0-.8-.2-1.1-.4C7.3 17.4 3.5 14 3.5 9.7A4.8 4.8 0 0 1 8.3 4.8c1.5 0 2.9.8 3.7 2 .8-1.2 2.2-2 3.7-2a4.8 4.8 0 0 1 4.8 4.9c0 4.3-3.8 7.7-7.4 10.7-.3.2-.7.4-1.1.4Z" />
      )}
    </svg>
  );
}

interface EventArtworkProps {
  motif: EventMotif;
  suit: CardSuit;
}

/**
 * Custom editorial vector compositions for each event card & detail header.
 * Designers can swap these out for bespoke illustrations or event photos later.
 */
export function EventArtwork({ motif, suit }: EventArtworkProps) {
  return (
    <svg
      viewBox="0 0 320 176"
      fill="none"
      className="event-artwork-svg"
      aria-hidden="true"
    >
      {/* Subtle engraved ledger lines */}
      <g stroke="rgba(198,165,106,0.12)" strokeWidth="1">
        <line x1="20" y1="40" x2="300" y2="40" />
        <line x1="20" y1="88" x2="300" y2="88" />
        <line x1="20" y1="136" x2="300" y2="136" />
        <line x1="80" y1="16" x2="80" y2="160" />
        <line x1="160" y1="16" x2="160" y2="160" />
        <line x1="240" y1="16" x2="240" y2="160" />
      </g>

      {motif === 'trading' && (
        <g>
          {/* Candlestick chart */}
          <path
            d="M36 128 L76 112 L116 120 L156 80 L196 92 L236 52 L284 44"
            stroke="#C6A56A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M36 128 L76 112 L116 120 L156 80 L196 92 L236 52 L284 44 L284 152 L36 152 Z"
            fill="rgba(198,165,106,0.1)"
          />
          {[
            { x: 64, t: 92, b: 132, y: 102, h: 18, bull: true },
            { x: 104, t: 96, b: 138, y: 106, h: 20, bull: false },
            { x: 144, t: 62, b: 112, y: 74, h: 24, bull: true },
            { x: 184, t: 70, b: 116, y: 80, h: 22, bull: false },
            { x: 224, t: 40, b: 92, y: 48, h: 30, bull: true },
            { x: 264, t: 32, b: 74, y: 42, h: 20, bull: true },
          ].map((c) => (
            <g key={c.x}>
              <line x1={c.x} y1={c.t} x2={c.x} y2={c.b} stroke="#C6A56A" strokeOpacity="0.65" strokeWidth="1.4" />
              <rect
                x={c.x - 6}
                y={c.y}
                width="12"
                height={c.h}
                rx="1.5"
                fill={c.bull ? '#C6A56A' : '#6F171B'}
                stroke="#DFC48F"
                strokeOpacity="0.7"
                strokeWidth="1"
              />
            </g>
          ))}
        </g>
      )}

      {motif === 'strategy' && (
        <g>
          {/* Overlapping playing cards + geometric compass */}
          <g transform="rotate(-14 140 94)">
            <rect x="92" y="34" width="76" height="108" rx="7" fill="#221B1B" stroke="#C6A56A" strokeWidth="1.4" />
            <rect x="99" y="41" width="62" height="94" rx="4" fill="none" stroke="rgba(198,165,106,0.35)" strokeDasharray="3 3" />
          </g>
          <g transform="rotate(8 176 90)">
            <rect x="136" y="30" width="80" height="114" rx="7" fill="#450609" stroke="#DFC48F" strokeWidth="1.6" />
            <rect x="144" y="38" width="64" height="98" rx="4" fill="none" stroke="rgba(223,196,143,0.45)" />
            <path d="M176 64 L196 88 L176 112 L156 88 Z" fill="#C6A56A" />
            <path d="M176 74 L187 88 L176 102 L165 88 Z" fill="#450609" />
          </g>
          <circle cx="176" cy="88" r="5" fill="#DFC48F" />
        </g>
      )}

      {motif === 'auction' && (
        <g>
          {/* Poker chips stack + ascending bid bars */}
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${108 + i * 52}, ${118 - i * 16})`}>
              <ellipse cx="0" cy="0" rx="28" ry="12" fill="#450609" stroke="#C6A56A" strokeWidth="1.5" />
              <ellipse cx="0" cy="-6" rx="28" ry="12" fill="#6F171B" stroke="#DFC48F" strokeWidth="1.4" />
              <ellipse cx="0" cy="-6" rx="18" ry="7.2" fill="none" stroke="rgba(241,229,208,0.55)" strokeDasharray="4 4" />
              <text x="0" y="-2" textAnchor="middle" fill="#F1E5D0" fontSize="9" fontFamily="Georgia, serif" fontWeight="700">
                {i === 0 ? 'I' : i === 1 ? 'II' : 'III'}
              </text>
            </g>
          ))}
          <path
            d="M44 134 C94 128, 128 84, 174 72 C214 62, 248 44, 278 36"
            stroke="#DFC48F"
            strokeWidth="1.6"
            strokeDasharray="5 4"
          />
          <circle cx="278" cy="36" r="4.5" fill="#C6A56A" />
        </g>
      )}

      {motif === 'policy' && (
        <g>
          {/* Engraved neoclassical seal & equilibrium scale */}
          <circle cx="160" cy="88" r="58" fill="rgba(69,6,9,0.55)" stroke="#C6A56A" strokeWidth="1.5" />
          <circle cx="160" cy="88" r="48" fill="none" stroke="rgba(223,196,143,0.45)" strokeDasharray="3 4" />
          <line x1="160" y1="48" x2="160" y2="124" stroke="#DFC48F" strokeWidth="2" />
          <line x1="136" y1="124" x2="184" y2="124" stroke="#DFC48F" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="116" y1="68" x2="204" y2="60" stroke="#C6A56A" strokeWidth="2" />
          <path d="M116 68 L104 94 H128 Z" fill="rgba(198,165,106,0.22)" stroke="#DFC48F" strokeWidth="1.3" />
          <path d="M204 60 L192 86 H216 Z" fill="rgba(198,165,106,0.22)" stroke="#DFC48F" strokeWidth="1.3" />
          <circle cx="160" cy="64" r="5" fill="#DFC48F" />
        </g>
      )}

      {motif === 'quiz' && (
        <g>
          {/* Twin ornate cards framing a golden question emblem */}
          <rect x="108" y="28" width="104" height="120" rx="8" fill="#450609" stroke="#C6A56A" strokeWidth="1.6" />
          <rect x="116" y="36" width="88" height="104" rx="5" fill="none" stroke="rgba(223,196,143,0.4)" />
          <circle cx="160" cy="88" r="30" fill="#221B1B" stroke="#DFC48F" strokeWidth="1.4" />
          <text
            x="160"
            y="100"
            textAnchor="middle"
            fill="#DFC48F"
            fontSize="34"
            fontFamily="'Playfair Display', Georgia, serif"
            fontWeight="700"
          >
            ?
          </text>
          <path d="M74 62 L92 88 L74 114" stroke="#C6A56A" strokeWidth="1.5" strokeOpacity="0.6" />
          <path d="M246 62 L228 88 L246 114" stroke="#C6A56A" strokeWidth="1.5" strokeOpacity="0.6" />
        </g>
      )}

      {motif === 'poker' && (
        <g>
          {/* Pair of ivory dice & scalloped chip ring */}
          <circle cx="160" cy="88" r="54" fill="rgba(111,23,27,0.35)" stroke="#C6A56A" strokeWidth="1.4" strokeDasharray="8 6" />
          <g transform="rotate(-12 132 94)">
            <rect x="102" y="64" width="60" height="60" rx="10" fill="#F1E5D0" stroke="#C6A56A" strokeWidth="2" />
            <circle cx="118" cy="80" r="4.2" fill="#450609" />
            <circle cx="146" cy="80" r="4.2" fill="#450609" />
            <circle cx="132" cy="94" r="4.2" fill="#6F171B" />
            <circle cx="118" cy="108" r="4.2" fill="#450609" />
            <circle cx="146" cy="108" r="4.2" fill="#450609" />
          </g>
          <g transform="rotate(11 188 80)">
            <rect x="158" y="50" width="60" height="60" rx="10" fill="#171313" stroke="#DFC48F" strokeWidth="2" />
            <circle cx="174" cy="66" r="4.2" fill="#DFC48F" />
            <circle cx="188" cy="80" r="4.2" fill="#C6A56A" />
            <circle cx="202" cy="94" r="4.2" fill="#DFC48F" />
          </g>
        </g>
      )}

      {/* Subtle corner suit stamp */}
      <g transform="translate(286, 20)" fill="rgba(223,196,143,0.45)">
        {suit === 'spade' && <circle cx="8" cy="8" r="3" />}
        {suit === 'diamond' && <path d="M8 2 L13 8 L8 14 L3 8 Z" />}
        {suit === 'club' && <circle cx="8" cy="8" r="3.2" />}
        {suit === 'heart' && <circle cx="8" cy="8" r="3" />}
      </g>
    </svg>
  );
}
