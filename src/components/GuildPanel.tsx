import { type ReactNode } from 'react'
import parchmentAncient from '@/assets/images/parchment/parchmentAncient.jpg'
import woodGrain from '@/assets/images/wood/Wood051_color.jpg'
import compass from '@/assets/images/ornaments/compass.png'
import { TORN_EDGE_CLIP_PATH } from '@/utils/shapes'

function OrnamentDivider({ compact = false }: { compact?: boolean }) {
  return (
    <div className="my-3 flex items-center justify-center gap-3 text-wood-700/70" aria-hidden="true">
      <span className="h-px flex-1 bg-current" />
      {!compact && <img src={compass} alt="" className="h-5 w-5 opacity-70 sepia" />}
      {compact && <span className="text-xs">❖</span>}
      <span className="h-px flex-1 bg-current" />
    </div>
  )
}

interface GuildPanelProps {
  variant?: 'journal'
  title: string
  subtitle?: string
  children: ReactNode
}

/**
 * Shell de tela cheia "carta de pergaminho rasgado": fundo de madeira com vinheta +
 * painel de pergaminho com borda rasgada (clip-path) + ornamentos de bussola.
 * Único variant por enquanto — usado por Signup e Login (UI-ASSETS-IDEIAS.md §5).
 */
export function GuildPanel({ title, subtitle, children }: GuildPanelProps) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-12">
      <div className="absolute inset-0 bg-wood-950" style={{ backgroundImage: `url(${woodGrain})`, backgroundSize: '420px' }} />
      <div
        className="absolute inset-0"
        style={{ backgroundImage: 'repeating-linear-gradient(to bottom, rgba(0,0,0,0.4) 0 2px, transparent 2px 140px)' }}
      />
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at center, transparent 35%, rgba(10,6,4,0.75) 100%)' }}
      />

      <div
        className="relative w-full max-w-lg bg-parchment-200 px-10 py-12 md:px-14"
        style={{
          backgroundImage: `linear-gradient(rgba(234,217,184,0.55), rgba(234,217,184,0.55)), url(${parchmentAncient})`,
          backgroundSize: 'cover',
          clipPath: TORN_EDGE_CLIP_PATH,
          filter: 'drop-shadow(0 25px 35px rgba(0,0,0,0.55))',
        }}
      >
        <img src={compass} alt="" aria-hidden="true" className="pointer-events-none absolute right-6 bottom-6 h-24 w-24 rotate-12 opacity-15 sepia" />

        <OrnamentDivider />
        <h1 className="font-heading-alt text-center text-4xl text-wood-950">{title}</h1>
        {subtitle && <p className="font-heading-alt mt-1 text-center text-base text-wood-700">{subtitle}</p>}
        <OrnamentDivider compact />

        <div className="mt-6">{children}</div>
      </div>
    </main>
  )
}
