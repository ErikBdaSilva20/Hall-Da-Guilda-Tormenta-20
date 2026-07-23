const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const SPECIAL_CHAR_PATTERN = /[^A-Za-z0-9]/

export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email)
}

/** Regra de força de senha — só pra criação de conta (Cadastro), nunca reaplicada no Login. */
export function getSignupPasswordError(password: string): string | undefined {
  if (password.length < 6) return 'A senha precisa ter pelo menos 6 caracteres.'
  if (!SPECIAL_CHAR_PATTERN.test(password)) return 'A senha precisa ter pelo menos 1 caractere especial.'
  return undefined
}
