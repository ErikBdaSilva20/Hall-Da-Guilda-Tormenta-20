import { supabase } from './supabaseClient'

export interface Profile {
  nome: string
  avatarUrl: string | null
  saldoDg: number
}

export interface ProfileUpdates {
  nome?: string
  avatarFile?: File
}

const AVATAR_EXTENSIONS: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
}

export async function getProfile(userId: string): Promise<Profile> {
  const [{ data: profileRow, error: profileError }, { data: walletRow, error: walletError }] = await Promise.all([
    supabase.from('profiles').select('nome, avatar_url').eq('id', userId).single(),
    supabase.from('wallets').select('saldo_dg').eq('user_id', userId).single(),
  ])

  if (profileError) throw profileError
  if (walletError) throw walletError

  return {
    nome: profileRow.nome,
    avatarUrl: profileRow.avatar_url,
    saldoDg: walletRow.saldo_dg,
  }
}

export async function updateProfile(userId: string, updates: ProfileUpdates): Promise<{ nome: string; avatarUrl: string | null }> {
  const patch: { nome?: string; avatar_url?: string } = {}

  if (updates.nome !== undefined) {
    patch.nome = updates.nome
  }

  if (updates.avatarFile) {
    const ext = AVATAR_EXTENSIONS[updates.avatarFile.type] ?? 'jpg'
    const path = `${userId}/${crypto.randomUUID()}.${ext}`

    const { error: uploadError } = await supabase.storage.from('avatars').upload(path, updates.avatarFile)
    if (uploadError) throw uploadError

    patch.avatar_url = supabase.storage.from('avatars').getPublicUrl(path).data.publicUrl
  }

  const { data, error } = await supabase.from('profiles').update(patch).eq('id', userId).select('nome, avatar_url').single()
  if (error) throw error

  return { nome: data.nome, avatarUrl: data.avatar_url }
}
