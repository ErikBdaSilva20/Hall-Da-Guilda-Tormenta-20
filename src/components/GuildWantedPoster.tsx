import { type ReactNode } from 'react'
import routesPoster from '@/assets/images/frames/routes-poster.webp'

interface GuildWantedPosterProps {
  label: string
  children: ReactNode
}

/**
 * Cartaz de "Procura-se" pregado na parede (imagem própria do usuário, com fundo já
 * recortado/transparente) — no espaço em branco do papel entram os destinos da guilda
 * no lugar de nomes de procurados. Estático, sem animação: só decoração + navegação real.
 */
export function GuildWantedPoster({ label, children }: GuildWantedPosterProps) {
  return (
    <div
      className="absolute top-[4%] right-[2%] w-48 rotate-2 drop-shadow-[0_22px_30px_rgba(0,0,0,0.65)] sm:top-[6%] sm:w-72 lg:right-[5%] lg:w-96"
      aria-label={label}
    >
      <img src={routesPoster} alt="" aria-hidden="true" className="pointer-events-none block w-full select-none" />
      <div className="absolute inset-0 flex flex-col px-[13%] pt-[35%] pb-[9%]">{children}</div>
    </div>
  )
}
