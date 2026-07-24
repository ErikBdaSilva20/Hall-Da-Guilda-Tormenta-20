import { type ReactNode } from 'react'
import bannerHanging from '@/assets/images/frames/banner_hanging.png'

interface GuildBannerProps {
  children: ReactNode
}

/** Título de seção "pendurado" — kenney-ui-pack-adventure, CC0. Reusar pra qualquer cabeçalho de seção, nunca duplicar por página. */
export function GuildBanner({ children }: GuildBannerProps) {
  return (
    <div
      className="mx-auto flex w-fit items-center justify-center px-10 py-4 text-center"
      style={{
        backgroundImage: `url(${bannerHanging})`,
        backgroundSize: '100% 100%',
        backgroundColor: '#5c4030',
        filter: 'drop-shadow(0 6px 8px rgba(0,0,0,0.5))',
      }}
    >
      <h2 className="font-heading-alt text-xl text-parchment-100 sm:text-2xl">{children}</h2>
    </div>
  )
}
