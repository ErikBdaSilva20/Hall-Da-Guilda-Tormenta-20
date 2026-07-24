import { supabase } from './supabaseClient'

export interface LancamentoLedger {
  id: string
  valor: number
  motivo: string
  createdAt: string
}

export interface Extrato {
  saldoDg: number
  lancamentos: LancamentoLedger[]
}

export async function getExtrato(userId: string): Promise<Extrato> {
  const [{ data: walletRow, error: walletError }, { data: ledgerRows, error: ledgerError }] = await Promise.all([
    supabase.from('wallets').select('saldo_dg').eq('user_id', userId).single(),
    supabase.from('ledger_entries').select('id, valor, motivo, created_at').eq('user_id', userId).order('created_at', { ascending: false }),
  ])

  if (walletError) throw walletError
  if (ledgerError) throw ledgerError

  return {
    saldoDg: walletRow.saldo_dg,
    lancamentos: (ledgerRows ?? []).map((row) => ({
      id: row.id,
      valor: row.valor,
      motivo: row.motivo,
      createdAt: row.created_at,
    })),
  }
}
