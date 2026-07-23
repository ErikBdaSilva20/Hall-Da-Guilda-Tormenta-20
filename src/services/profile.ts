import { supabase } from './supabaseClient'

export interface Profile {
  nome: string
  avatarUrl: string | null
  saldoDg: number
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
