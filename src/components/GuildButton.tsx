import { type ButtonHTMLAttributes } from 'react'

type GuildButtonVariant = 'primary' | 'secondary'

interface GuildButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: GuildButtonVariant
  loading?: boolean
}

const VARIANT_CLASSES: Record<GuildButtonVariant, string> = {
  primary: 'bg-wood-950 text-parchment-100 border-wood-950 shadow-[0_0_0_1px_var(--color-gold-500),inset_0_0_0_1px_var(--color-gold-500)]',
  secondary:
    'bg-parchment-100 text-wood-950 border-parchment-100 shadow-[0_0_0_1px_var(--color-wood-700),inset_0_0_0_1px_var(--color-wood-700)]',
}

/** Botão base do Design System — "selo" de moldura dupla (linha externa + linha interna com respiro), sem asset de imagem. */
export function GuildButton({
  variant = 'primary',
  loading = false,
  disabled,
  className = '',
  children,
  ...rest
}: GuildButtonProps) {
  const isDisabled = disabled || loading

  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-busy={loading}
      className={`font-heading-alt min-w-40 border-4 px-6 py-3 text-center text-lg tracking-wide transition-[filter,transform] duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400 active:translate-y-px ${
        isDisabled ? 'grayscale opacity-60' : 'hover:brightness-125'
      } ${isDisabled ? 'cursor-not-allowed' : ''} ${VARIANT_CLASSES[variant]} ${className}`}
      {...rest}
    >
      {loading ? 'Carregando…' : children}
    </button>
  )
}
