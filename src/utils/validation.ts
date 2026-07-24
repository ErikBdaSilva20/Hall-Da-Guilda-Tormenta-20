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

export function getProfileNameError(nome: string): string | undefined {
  if (!nome.trim()) return 'Informe um nome.'
  return undefined
}

const ACCEPTED_AVATAR_TYPES = ['image/jpeg', 'image/png', 'image/webp']
const MAX_AVATAR_BYTES = 2 * 1024 * 1024

export function getAvatarFileError(file: File): string | undefined {
  if (!ACCEPTED_AVATAR_TYPES.includes(file.type)) return 'Formato de imagem não aceito. Use JPEG, PNG ou WebP.'
  if (file.size > MAX_AVATAR_BYTES) return 'Imagem muito grande. O tamanho máximo é 2MB.'
  return undefined
}
