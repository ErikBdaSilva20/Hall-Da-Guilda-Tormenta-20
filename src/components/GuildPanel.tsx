import { type ReactNode } from 'react'
import parchmentAncient from '@/assets/images/parchment/parchmentAncient.jpg'
import woodGrain from '@/assets/images/wood/Wood051_color.jpg'
import compass from '@/assets/images/ornaments/compass.png'

// Silhueta de página rasgada — gerada uma vez (script Python com seed fixa), fixa para não recalcular no render.
const TORN_EDGE_CLIP_PATH =
  'polygon(0% 0.6%, 9.1% 0.5%, 18.2% 2.3%, 27.3% 0.3%, 36.4% 1.9%, 45.5% 1.3%, 54.5% 0.2%, 63.6% 1.8%, 72.7% 0.1%, 81.8% 1.5%, 90.9% 0.2%, 100% 0.2%, 98.3% 11.1%, 96.7% 22.2%, 99.5% 33.3%, 99.1% 44.4%, 97.5% 55.6%, 96.2% 66.7%, 97.7% 77.8%, 98.4% 88.9%, 100% 100%, 90.9% 94.6%, 81.8% 99.7%, 72.7% 95.3%, 63.6% 98.4%, 54.5% 99.2%, 45.5% 99.4%, 36.4% 98.3%, 27.3% 95.5%, 18.2% 99%, 9.1% 96.8%, 0% 100%, 2.6% 88.9%, 1.5% 77.8%, 2.2% 66.7%, 0.3% 55.6%, 0.2% 44.4%, 0.8% 33.3%, 2.7% 22.2%, 1.7% 11.1%, 0% 0%)'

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
