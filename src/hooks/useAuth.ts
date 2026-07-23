import { useContext } from 'react'
import { AuthContext } from '@/contexts/AuthContext'
import { signUp, signIn, signOut } from '@/services/auth'

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth deve ser usado dentro de um AuthProvider')

  return { ...context, signUp, signIn, signOut }
}
