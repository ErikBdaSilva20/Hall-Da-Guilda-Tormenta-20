import { useEffect, useState } from 'react'
import { useAuth } from './useAuth'
import { getExtrato, type Extrato } from '@/services/banco'

export function useBanco() {
  const { user } = useAuth()
  const [extrato, setExtrato] = useState<Extrato | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<unknown>(null)

  useEffect(() => {
    if (!user?.id) return

    let cancelled = false
    setLoading(true)
    getExtrato(user.id)
      .then((result) => {
        if (!cancelled) setExtrato(result)
      })
      .catch((err) => {
        if (!cancelled) setError(err)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [user?.id])

  return {
    saldoDg: extrato?.saldoDg ?? 0,
    lancamentos: extrato?.lancamentos ?? [],
    loading,
    error,
  }
}
