import { useState, type FormEvent } from 'react'
import { useNavigate, Link } from 'react-router'
import { GuildButton } from '@/components/GuildButton'
import { GuildInput } from '@/components/GuildInput'
import { GuildPanel } from '@/components/GuildPanel'
import { useAuth } from '@/hooks/useAuth'
import { isValidEmail } from '@/utils/validation'

export function Login() {
  const navigate = useNavigate()
  const { signIn } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [emailError, setEmailError] = useState<string | undefined>()
  const [formError, setFormError] = useState<string | undefined>()
  const [loading, setLoading] = useState(false)

  function validate(): boolean {
    let valid = true
    if (!isValidEmail(email)) {
      setEmailError('Informe um email válido.')
      valid = false
    } else {
      setEmailError(undefined)
    }
    if (password.length === 0) {
      valid = false
    }
    return valid
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setFormError(undefined)
    if (!validate()) return

    setLoading(true)
    try {
      await signIn(email, password)
      navigate('/hall', { replace: true })
    } catch {
      // Nunca revelar se o email existe ou não (AC #2) — mensagem sempre genérica.
      setFormError('Email ou senha incorretos.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <GuildPanel title="Retorno à Guilda" subtitle="Entre e continue sua jornada.">
      <form className="flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
        <GuildInput
          label="Email"
          type="email"
          placeholder="aventureiro@guilda.com"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={emailError}
        />
        <GuildInput
          label="Senha"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {formError && (
          <p role="alert" className="font-body text-center text-sm text-red-900">
            {formError}
          </p>
        )}

        <div className="mt-2 flex justify-center">
          <GuildButton type="submit" loading={loading}>
            Entrar
          </GuildButton>
        </div>

        <p className="font-body text-center text-sm text-wood-700">
          Ainda não é membro da guilda?{' '}
          <Link to="/cadastro" className="font-semibold text-wood-950 underline decoration-gold-500 underline-offset-2 hover:text-gold-500">
            Cadastre-se
          </Link>
        </p>
      </form>
    </GuildPanel>
  )
}
