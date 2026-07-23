import { Navigate, Outlet } from 'react-router'
import { useAuth } from '@/hooks/useAuth'

/** Guard de rota — bloqueia visitante não-autenticado, redirecionando ao Login. */
export function RequireAuth() {
  const { user, loading } = useAuth()

  if (loading) return null
  if (!user) return <Navigate to="/login" replace />

  return <Outlet />
}
