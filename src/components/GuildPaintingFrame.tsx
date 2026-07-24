const CRIMSON_BAND = 'linear-gradient(135deg, #6b0f1a, #3d0810 60%, #6b0f1a)'
const GOLD_FLUTED_BAND =
  'repeating-linear-gradient(100deg, #fff4c2 0px, #e9c667 4px, #b8860b 8px, #e9c667 12px, #fff4c2 16px)'

interface FrameEdgeProps {
  position: 'top' | 'bottom' | 'left' | 'right'
}

/** Uma aresta da moldura — banda carmesim (fora) + banda dourada entalhada (dentro), como uma moldura de museu. */
function FrameEdge({ position }: FrameEdgeProps) {
  const vertical = position === 'left' || position === 'right'

  return (
    <div
      className={`fixed ${position}-0 ${vertical ? 'top-0 bottom-0 w-7 sm:w-10' : 'left-0 right-0 h-7 sm:h-10'}`}
      style={{ background: CRIMSON_BAND, boxShadow: '0 0 24px rgba(0,0,0,0.7)' }}
    >
      <div
        className={vertical ? 'absolute inset-y-0 right-1 w-3 sm:right-1.5 sm:w-4' : 'absolute inset-x-0 bottom-1 h-3 sm:bottom-1.5 sm:h-4'}
        style={{ background: GOLD_FLUTED_BAND, boxShadow: 'inset 0 0 6px rgba(0,0,0,0.6)' }}
      />
    </div>
  )
}

/** Flourish barroco desenhado em SVG (sem asset externo — evita imagem de licença duvidosa) — cobre a "emenda" dos cantos da moldura. */
function CornerFlourish({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="guild-frame-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff4c2" />
          <stop offset="55%" stopColor="#d4af37" />
          <stop offset="100%" stopColor="#7a5c10" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#guild-frame-gold)" strokeWidth="3.5" strokeLinecap="round">
        <path d="M6 62 C6 30 30 6 62 6" />
        <path d="M6 42 C6 22 22 6 42 6" />
        <path d="M18 74 C30 58 58 30 74 18" />
      </g>
      <circle cx="16" cy="16" r="7" fill="url(#guild-frame-gold)" />
      <circle cx="16" cy="16" r="2.5" fill="#3d0810" />
    </svg>
  )
}

/**
 * "A aplicação é um quadro" — moldura de museu (carmesim + dourado entalhado) permanente ao redor da viewport,
 * com flourish nos 4 cantos. Puramente decorativa (pointer-events-none) — quem usa deve reservar
 * `PAINTING_FRAME_INSET` de padding pro conteúdo não ficar embaixo dela.
 */
export const PAINTING_FRAME_INSET = 44

export function GuildPaintingFrame() {
  return (
    <div className="pointer-events-none fixed inset-0 z-30">
      <FrameEdge position="top" />
      <FrameEdge position="bottom" />
      <FrameEdge position="left" />
      <FrameEdge position="right" />

      <CornerFlourish className="fixed top-0 left-0 h-16 w-16 sm:h-20 sm:w-20" />
      <CornerFlourish className="fixed top-0 right-0 h-16 w-16 -scale-x-100 sm:h-20 sm:w-20" />
      <CornerFlourish className="fixed bottom-0 left-0 h-16 w-16 -scale-y-100 sm:h-20 sm:w-20" />
      <CornerFlourish className="fixed right-0 bottom-0 h-16 w-16 -scale-100 sm:h-20 sm:w-20" />
    </div>
  )
}
