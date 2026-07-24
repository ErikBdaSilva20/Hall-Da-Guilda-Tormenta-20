import { useEffect, useState } from 'react'
import { useAuth } from './useAuth'
import { getProfile, updateProfile as updateProfileService, type Profile, type ProfileUpdates } from '@/services/profile'

export function useProfile() {
  const { user } = useAuth()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<unknown>(null)

  useEffect(() => {
    if (!user?.id) return

    let cancelled = false
    setLoading(true)
    getProfile(user.id)
      .then((result) => {
        if (!cancelled) setProfile(result)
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

  async function updateProfile(updates: ProfileUpdates) {
    if (!user?.id) return
    const result = await updateProfileService(user.id, updates)
    setProfile((prev) => (prev ? { ...prev, nome: result.nome, avatarUrl: result.avatarUrl } : prev))
  }

  return { profile, loading, error, updateProfile }
}
