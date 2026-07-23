import { Link } from 'react-router'
import { GuildAvatar } from '@/components/GuildAvatar'
import { GuildCard } from '@/components/GuildCard'
import { useProfile } from '@/hooks/useProfile'
import woodGrain from '@/assets/images/wood/Wood051_color.jpg'
import leather from '@/assets/images/leather/Leather037_color.jpg'

// Rotação leve por card — papéis pousados na mesa nunca ficam perfeitamente alinhados.
const CARD_ROTATIONS = [-1, 0.8, -0.6, 1.2, -0.4]

export function Profile() {
  const { profile, loading, error } = useProfile()

  return (
    <main className="relative min-h-screen overflow-hidden px-4 py-12">
      <div className="absolute inset-0 bg-wood-950" style={{ backgroundImage: `url(${woodGrain})`, backgroundSize: '420px' }} />
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at center, transparent 40%, rgba(10,6,4,0.75) 100%)' }}
      />

      <div className="relative mx-auto flex max-w-3xl flex-col gap-8">
        <Link to="/hall" className="font-body text-sm text-parchment-200/80 hover:text-gold-400">
          ← Voltar ao Hall
        </Link>

        {loading && <p className="font-body text-parchment-100">Carregando perfil…</p>}
        {error && (
          <p role="alert" className="font-body text-red-300">
            Não foi possível carregar seu perfil. Tente novamente mais tarde.
          </p>
        )}

        {profile && (
          <>
            <div
              className="flex items-center gap-4 rounded-sm bg-leather-700 p-5 shadow-lg"
              style={{ backgroundImage: `url(${leather})`, backgroundSize: 'cover' }}
            >
              <GuildAvatar avatarUrl={profile.avatarUrl} size={96} />
              <div>
                <h1 className="font-heading-alt text-3xl text-parchment-100">{profile.nome || 'Aventureiro sem nome'}</h1>
                {!profile.nome && (
                  <p className="font-body text-sm text-parchment-200/70">Edite seu perfil para escolher um nome.</p>
                )}
                <p className="font-body mt-1 text-lg text-gold-400">{profile.saldoDg} DG</p>
              </div>
            </div>

            <div className="grid gap-x-6 gap-y-10 py-4 sm:grid-cols-2">
              <GuildCard title="Personagens" rotate={CARD_ROTATIONS[0]}>
                Nenhum personagem registrado ainda.
              </GuildCard>
              <GuildCard title="Histórico" rotate={CARD_ROTATIONS[1]}>
                Nenhum evento registrado ainda.
              </GuildCard>
              <GuildCard title="Compras" rotate={CARD_ROTATIONS[2]}>
                Nenhuma compra realizada ainda.
              </GuildCard>
              <GuildCard title="Leilões Criados" rotate={CARD_ROTATIONS[3]}>
                Nenhum leilão criado ainda.
              </GuildCard>
              <GuildCard title="Leilões Vencidos" rotate={CARD_ROTATIONS[4]}>
                Nenhum leilão vencido ainda.
              </GuildCard>
            </div>
          </>
        )}
      </div>
    </main>
  )
}
