import { useId, useState, type InputHTMLAttributes } from 'react'
import iconCheck from '@/assets/images/icons/iconCheck_beige.png'
import iconCross from '@/assets/images/icons/iconCross_beige.png'

interface GuildInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
  success?: boolean
}

function EyeIcon({ crossedOut }: { crossedOut: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M1.5 12S5 5 12 5s10.5 7 10.5 7-3.5 7-10.5 7S1.5 12 1.5 12Z" />
      <circle cx="12" cy="12" r="3" />
      {crossedOut && <path d="M3 3l18 18" />}
    </svg>
  )
}

/** Input base do Design System — moldura fina em tom de tinta, toggle de visibilidade em campos de senha. */
export function GuildInput({ label, error, success, id, type, className = '', ...rest }: GuildInputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const messageId = `${inputId}-message`
  const isPassword = type === 'password'
  const [revealed, setRevealed] = useState(false)

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={inputId} className="font-heading-alt text-base text-wood-950">
        {label}
      </label>
      <div className="relative flex items-center">
        <input
          id={inputId}
          type={isPassword && revealed ? 'text' : type}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? messageId : undefined}
          className={`font-body w-full border border-wood-900/60 bg-transparent px-3 py-2 text-wood-950 outline-none placeholder:text-wood-700/50 placeholder:italic focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 ${error ? 'border-red-900' : ''} ${isPassword ? 'pr-10' : ''} ${className}`}
          {...rest}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setRevealed((v) => !v)}
            aria-label={revealed ? 'Ocultar senha' : 'Mostrar senha'}
            className="absolute right-2 text-wood-700 hover:text-wood-950"
          >
            <EyeIcon crossedOut={!revealed} />
          </button>
        )}
        {!isPassword && error && (
          <img src={iconCross} alt="" aria-hidden="true" className="pointer-events-none absolute right-3 h-5 w-5" />
        )}
        {!isPassword && !error && success && (
          <img src={iconCheck} alt="" aria-hidden="true" className="pointer-events-none absolute right-3 h-5 w-5" />
        )}
      </div>
      {error && (
        <p id={messageId} role="alert" className="font-body text-sm text-red-900">
          {error}
        </p>
      )}
    </div>
  )
}
