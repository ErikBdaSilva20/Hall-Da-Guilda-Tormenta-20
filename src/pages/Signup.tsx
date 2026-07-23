import { useState, type FormEvent } from 'react'
import { useNavigate, Link } from 'react-router'
import { GuildButton } from '@/components/GuildButton'
import { GuildInput } from '@/components/GuildInput'
import { GuildPanel } from '@/components/GuildPanel'
import { useAuth } from '@/hooks/useAuth'
import { isValidEmail, getSignupPasswordError } from '@/utils/validation'

function extractErrorMessage(error: unknown): string {
  if (error && typeof error === 'object' && 'message' in error) {
    const message = String((error as { message: unknown }).message)
    if (/already registered|already exists|user_already_exists/i.test(message)) {
      return 'Este email já pertence a um membro da guilda. Tente entrar em vez de cadastrar.'
    }
    if (/password/i.test(message)) {
      return 'Senha fora dos critérios mínimos — use ao menos 6 caracteres.'
    }
    return 'Não foi possível concluir o cadastro. Tente novamente.'
  }
  return 'Não foi possível concluir o cadastro. Tente novamente.'
}

export function Signup() {
  const navigate = useNavigate()
  const { signUp } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [emailError, setEmailError] = useState<string | undefined>()
  const [passwordError, setPasswordError] = useState<string | undefined>()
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
    const passwordMessage = getSignupPasswordError(password)
    if (passwordMessage) {
      setPasswordError(passwordMessage)
      valid = false
    } else {
      setPasswordError(undefined)
    }
    return valid
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setFormError(undefined)
    if (!validate()) return

    setLoading(true)
    try {
      await signUp(email, password)
      navigate('/hall', { replace: true })
    } catch (error) {
      setFormError(extractErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  return (
    <GuildPanel title="Registro de Ingresso" subtitle="Junte-se à guilda e comece sua jornada.">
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
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={passwordError}
        />

        {formError && (
          <p role="alert" className="font-body text-center text-sm text-red-900">
            {formError}
          </p>
        )}

        <div className="mt-2 flex justify-center">
          <GuildButton type="submit" loading={loading}>
            Cadastrar
          </GuildButton>
        </div>

        <p className="font-body text-center text-sm text-wood-700">
          Já é membro da guilda?{' '}
          <Link to="/login" className="font-semibold text-wood-950 underline decoration-gold-500 underline-offset-2 hover:text-gold-500">
            Entrar
          </Link>
        </p>
      </form>
    </GuildPanel>
  )
}
