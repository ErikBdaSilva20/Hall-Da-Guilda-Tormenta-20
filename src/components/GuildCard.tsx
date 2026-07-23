import { type CSSProperties, type ReactNode } from 'react'
import parchmentBasic from '@/assets/images/parchment/parchmentBasic.jpg'
import cardBorder from '@/assets/images/frames/card-border.png'

interface GuildCardProps {
  title: string
  children: ReactNode
  /** leve rotação (graus) pra dar a sensação de papel avulso pousado na mesa, nunca perfeitamente alinhado */
  rotate?: number
}

const borderStyle: CSSProperties = {
  borderStyle: 'solid',
  borderWidth: '18px',
  borderColor: '#7d6a3f', // fallback enquanto card-border.png carrega — nunca deixa a borda "quebrada" preta
  borderImageSource: `url(${cardBorder})`,
  borderImageSlice: '16',
  borderImageWidth: '18px',
  borderImageRepeat: 'stretch',
  filter: 'sepia(1) saturate(400%) brightness(0.55)',
}

/** Card genérico de informação — pergaminho + moldura entalhada (kenney-fantasy-ui-borders, CC0). */
export function GuildCard({ title, children, rotate = 0 }: GuildCardProps) {
  return (
    <section
      className="relative"
      style={{ transform: `rotate(${rotate}deg)`, filter: 'drop-shadow(0 10px 14px rgba(0,0,0,0.45))' }}
    >
      <div
        className="bg-parchment-200 p-5"
        style={{ backgroundImage: `url(${parchmentBasic})`, backgroundSize: 'cover' }}
      >
        <h2 className="font-heading-alt text-lg text-wood-950">{title}</h2>
        <div className="font-body mt-2 text-sm text-wood-700">{children}</div>
      </div>
      <div className="pointer-events-none absolute inset-0" style={borderStyle} />
    </section>
  )
}
