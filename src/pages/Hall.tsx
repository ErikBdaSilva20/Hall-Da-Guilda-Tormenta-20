import { Link, useNavigate } from 'react-router'
import { GuildButton } from '@/components/GuildButton'
import { GuildDialog } from '@/components/GuildDialog'
import { useAuth } from '@/hooks/useAuth'
import { useTypewriter } from '@/hooks/useTypewriter'
import { dialogos } from '@/configs/dialogos'

/** Placeholder — implementação completa (novidades, avisos, atalhos) é a Story 1.5. */
export function Hall() {
  const navigate = useNavigate()
  const { user, signOut } = useAuth()
  const boasVindas = dialogos.hallBoasVindas
  const dialogue = useTypewriter(boasVindas.texto, { speed: 15 })

  async function handleSignOut() {
    await signOut()
    navigate('/login', { replace: true })
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-wood-950 px-4">
      <p className="font-heading-alt text-2xl text-parchment-100">
        Bem-vindo ao Hall{user?.email ? `, ${user.email}` : ''} — Story 1.5 constrói o resto.
      </p>
      <Link to="/perfil" className="font-body text-sm text-parchment-200/80 hover:text-gold-400">
        Ver meu perfil →
      </Link>
      <GuildButton variant="secondary" onClick={handleSignOut}>
        Sair
      </GuildButton>

      <GuildDialog id={boasVindas.id} title={boasVindas.titulo} npcImage={boasVindas.npcImage} footer={boasVindas.footer}>
        {dialogue.text}
      </GuildDialog>
    </main>
  )
}
