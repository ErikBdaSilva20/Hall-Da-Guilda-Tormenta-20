import { Link } from 'react-router'
import type { ModuloGuilda } from '@/configs/navegacao'

interface GuildNavbarProps {
  modulos: ModuloGuilda[]
}

/**
 * Lista de atalhos dos módulos — um item por entrada de dado (AD-9), nunca condicional por módulo.
 * Só nome + um selo de status (sem ícone/imagem) — espaço apertado no cartaz de Procura-se.
 */
export function GuildNavbar({ modulos }: GuildNavbarProps) {
  return (
    <ul className="flex flex-col divide-y divide-wood-900/20">
      {modulos.map((modulo) => (
        <li key={modulo.id} className="py-1.5 first:pt-0 last:pb-0 sm:py-2">
          {modulo.enabled ? (
            <Link
              to={modulo.path}
              title={modulo.pista}
              className="group relative flex items-baseline justify-between gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
            >
              <span className="font-display block origin-left text-lg tracking-wide text-wood-950 transition-transform duration-200 ease-out group-hover:scale-[1.15] group-hover:text-[#6b0f1a] sm:text-xl">
                {modulo.label}
              </span>
              <span className="font-heading-alt text-xs text-wood-700 sm:text-sm">aqui</span>
              <span
                aria-hidden="true"
                className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-[#6b0f1a] transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
            </Link>
          ) : (
            <div aria-disabled="true" title={modulo.pista} className="flex items-baseline justify-between gap-2 opacity-55">
              <span className="font-display text-lg tracking-wide text-wood-950 sm:text-xl">{modulo.label}</span>
              <span className="font-heading-alt text-xs text-wood-700 sm:text-sm">em breve</span>
            </div>
          )}
        </li>
      ))}
    </ul>
  )
}
