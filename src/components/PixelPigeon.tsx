export default function PixelPigeon({ className = "", isFlapping = false }: { className?: string, isFlapping?: boolean }) {
  // A cute 16x16 pixel art pigeon using SVG rects
  // Colors: 
  // #9ca3af (light gray / body)
  // #6b7280 (dark gray / wing)
  // #1f2937 (black / eye & outline)
  // #fbbf24 (orange / beak)
  // #f3f4f6 (white / belly)

  return (
    <svg viewBox="0 0 16 16" className={className} style={{ width: '100%', height: '100%', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.3))' }}>
      {/* Outline */}
      <rect x="7" y="2" width="4" height="1" fill="#1f2937" />
      <rect x="6" y="3" width="1" height="1" fill="#1f2937" />
      <rect x="11" y="3" width="1" height="1" fill="#1f2937" />
      <rect x="12" y="4" width="2" height="1" fill="#1f2937" />
      <rect x="14" y="5" width="1" height="1" fill="#1f2937" />
      <rect x="12" y="6" width="1" height="1" fill="#1f2937" />
      <rect x="11" y="7" width="1" height="1" fill="#1f2937" />
      <rect x="10" y="8" width="1" height="1" fill="#1f2937" />
      <rect x="10" y="9" width="1" height="1" fill="#1f2937" />
      <rect x="11" y="10" width="1" height="1" fill="#1f2937" />
      <rect x="12" y="11" width="1" height="1" fill="#1f2937" />
      <rect x="13" y="12" width="1" height="1" fill="#1f2937" />
      <rect x="12" y="13" width="1" height="1" fill="#1f2937" />
      <rect x="10" y="13" width="2" height="1" fill="#1f2937" />
      <rect x="9" y="14" width="1" height="1" fill="#1f2937" />
      <rect x="8" y="14" width="1" height="1" fill="#1f2937" />
      <rect x="7" y="15" width="1" height="1" fill="#1f2937" />
      <rect x="6" y="15" width="1" height="1" fill="#1f2937" />
      <rect x="5" y="14" width="1" height="1" fill="#1f2937" />
      <rect x="4" y="13" width="1" height="1" fill="#1f2937" />
      <rect x="3" y="12" width="1" height="1" fill="#1f2937" />
      <rect x="2" y="11" width="1" height="1" fill="#1f2937" />
      <rect x="2" y="10" width="1" height="1" fill="#1f2937" />
      <rect x="1" y="9" width="1" height="1" fill="#1f2937" />
      <rect x="1" y="8" width="1" height="1" fill="#1f2937" />
      <rect x="2" y="7" width="1" height="1" fill="#1f2937" />
      <rect x="3" y="6" width="1" height="1" fill="#1f2937" />
      <rect x="4" y="5" width="1" height="1" fill="#1f2937" />
      <rect x="5" y="4" width="1" height="1" fill="#1f2937" />

      {/* Body */}
      <rect x="7" y="3" width="4" height="4" fill="#9ca3af" />
      <rect x="6" y="4" width="1" height="2" fill="#9ca3af" />
      <rect x="5" y="5" width="1" height="1" fill="#9ca3af" />
      <rect x="4" y="6" width="6" height="1" fill="#9ca3af" />
      <rect x="3" y="7" width="8" height="1" fill="#9ca3af" />
      <rect x="2" y="8" width="8" height="1" fill="#9ca3af" />
      <rect x="2" y="9" width="7" height="1" fill="#9ca3af" />
      <rect x="3" y="10" width="6" height="1" fill="#f3f4f6" />
      <rect x="3" y="11" width="5" height="1" fill="#f3f4f6" />
      <rect x="4" y="12" width="4" height="1" fill="#f3f4f6" />
      <rect x="5" y="13" width="3" height="1" fill="#f3f4f6" />
      <rect x="6" y="14" width="2" height="1" fill="#f3f4f6" />
      <rect x="8" y="13" width="2" height="1" fill="#9ca3af" />
      <rect x="9" y="12" width="2" height="1" fill="#9ca3af" />
      <rect x="10" y="11" width="2" height="1" fill="#9ca3af" />
      <rect x="11" y="10" width="1" height="1" fill="#9ca3af" />

      {/* Eye */}
      <rect x="9" y="4" width="1" height="1" fill="#1f2937" />

      {/* Beak */}
      <rect x="11" y="4" width="1" height="1" fill="#fbbf24" />
      <rect x="12" y="5" width="2" height="1" fill="#fbbf24" />

      {/* Flapping Wing Logic */}
      {isFlapping ? (
        // Wing Up
        <>
          <rect x="4" y="3" width="2" height="1" fill="#6b7280" />
          <rect x="5" y="4" width="2" height="1" fill="#6b7280" />
          <rect x="6" y="5" width="2" height="1" fill="#6b7280" />
          <rect x="7" y="6" width="2" height="1" fill="#6b7280" />
        </>
      ) : (
        // Wing Down
        <>
          <rect x="5" y="7" width="2" height="1" fill="#6b7280" />
          <rect x="6" y="8" width="2" height="1" fill="#6b7280" />
          <rect x="7" y="9" width="3" height="1" fill="#6b7280" />
          <rect x="8" y="10" width="2" height="1" fill="#6b7280" />
        </>
      )}

      {/* Mail carrying feet? (If flying, we can optionally draw small feet grabbing something) */}
    </svg>
  );
}
