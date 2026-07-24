import { useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { GuildAvatar } from '@/components/GuildAvatar'
import { GuildButton } from '@/components/GuildButton'
import { GuildCard } from '@/components/GuildCard'
import { GuildInput } from '@/components/GuildInput'
import { useProfile } from '@/hooks/useProfile'
import { getAvatarFileError, getProfileNameError } from '@/utils/validation'
import woodGrain from '@/assets/images/wood/Wood051_color.jpg'
import leather from '@/assets/images/leather/Leather037_color.jpg'
import parchmentBasic from '@/assets/images/parchment/parchmentBasic.jpg'
import quill from '@/assets/images/icons/lorc_quill.svg'
import compass from '@/assets/images/ornaments/compass.png'

// Rotação leve por card — papéis pousados na mesa nunca ficam perfeitamente alinhados.
const CARD_ROTATIONS = [-1, 0.8, -0.6, 1.2, -0.4]

function extractSubmitErrorMessage(): string {
  return 'Não foi possível salvar as alterações. Tente novamente.'
}

export function Profile() {
  const { profile, loading, error, updateProfile } = useProfile()

  const fileInputRef = useRef<HTMLInputElement>(null)
  const [editing, setEditing] = useState(false)
  const [nome, setNome] = useState('')
  const [nomeError, setNomeError] = useState<string | undefined>()
  const [avatarFile, setAvatarFile] = useState<File | undefined>()
  const [avatarPreviewUrl, setAvatarPreviewUrl] = useState<string | undefined>()
  const [avatarError, setAvatarError] = useState<string | undefined>()
  const [formError, setFormError] = useState<string | undefined>()
  const [saving, setSaving] = useState(false)

  function startEditing() {
    setNome(profile?.nome ?? '')
    setNomeError(undefined)
    setAvatarFile(undefined)
    setAvatarPreviewUrl(undefined)
    setAvatarError(undefined)
    setFormError(undefined)
    setEditing(true)
  }

  function cancelEditing() {
    if (avatarPreviewUrl) URL.revokeObjectURL(avatarPreviewUrl)
    setAvatarFile(undefined)
    setAvatarPreviewUrl(undefined)
    setEditing(false)
  }

  function handleFileChange(event: FormEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0]
    if (!file) return

    const fileError = getAvatarFileError(file)
    if (fileError) {
      setAvatarError(fileError)
      return
    }

    setAvatarError(undefined)
    if (avatarPreviewUrl) URL.revokeObjectURL(avatarPreviewUrl)
    setAvatarFile(file)
    setAvatarPreviewUrl(URL.createObjectURL(file))
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setFormError(undefined)

    const nameError = getProfileNameError(nome)
    setNomeError(nameError)
    if (nameError) return

    setSaving(true)
    try {
      await updateProfile({ nome, avatarFile })
      if (avatarPreviewUrl) URL.revokeObjectURL(avatarPreviewUrl)
      setAvatarFile(undefined)
      setAvatarPreviewUrl(undefined)
      setEditing(false)
    } catch {
      setFormError(extractSubmitErrorMessage())
    } finally {
      setSaving(false)
    }
  }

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
              className="relative rounded-sm bg-leather-700 p-5 shadow-lg"
              style={{ backgroundImage: `url(${leather})`, backgroundSize: 'cover' }}
            >
              {editing ? (
                <form
                  className="flex w-full flex-col gap-4 p-5"
                  style={{
                    backgroundImage: `url(${parchmentBasic})`,
                    backgroundSize: 'cover',
                    transform: 'rotate(-0.8deg)',
                    filter: 'drop-shadow(0 8px 12px rgba(0,0,0,0.5))',
                  }}
                  onSubmit={handleSubmit}
                  noValidate
                >
                  <div className="flex items-center justify-center gap-3 text-wood-700/70" aria-hidden="true">
                    <span className="h-px flex-1 bg-current" />
                    <img src={compass} alt="" className="h-5 w-5 opacity-70 sepia" />
                    <h2 className="font-heading-alt shrink-0 text-lg text-wood-950">Editar Identidade</h2>
                    <img src={compass} alt="" className="h-5 w-5 rotate-180 opacity-70 sepia" />
                    <span className="h-px flex-1 bg-current" />
                  </div>

                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      aria-label="Trocar avatar"
                      className="group relative shrink-0 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
                    >
                      <GuildAvatar avatarUrl={avatarPreviewUrl ?? profile.avatarUrl} size={96} />
                      <span className="absolute inset-0 flex items-center justify-center rounded-full bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
                        <img
                          src={quill}
                          alt=""
                          aria-hidden="true"
                          className="h-8 w-8 -rotate-45 opacity-90 sepia transition-transform group-hover:rotate-0"
                        />
                      </span>
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="hidden"
                      onChange={handleFileChange}
                    />
                    <div className="flex-1">
                      <GuildInput
                        label="Nome"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        error={nomeError}
                      />
                    </div>
                  </div>

                  {avatarError && (
                    <p role="alert" className="font-body text-sm text-red-900">
                      {avatarError}
                    </p>
                  )}
                  {formError && (
                    <p role="alert" className="font-body text-sm text-red-900">
                      {formError}
                    </p>
                  )}

                  <div className="flex gap-3">
                    <GuildButton type="submit" loading={saving}>
                      Selar Alterações
                    </GuildButton>
                    <GuildButton type="button" variant="secondary" onClick={cancelEditing} disabled={saving}>
                      Cancelar
                    </GuildButton>
                  </div>
                </form>
              ) : (
                <div className="flex items-center gap-4">
                  <GuildAvatar avatarUrl={profile.avatarUrl} size={96} />
                  <div className="flex-1">
                    <h1 className="font-heading-alt text-3xl text-parchment-100">{profile.nome || 'Aventureiro sem nome'}</h1>
                    {!profile.nome && (
                      <p className="font-body text-sm text-parchment-200/70">Edite seu perfil para escolher um nome.</p>
                    )}
                    <p className="font-body mt-1 text-lg text-gold-400">{profile.saldoDg} DG</p>
                  </div>
                  <GuildButton type="button" variant="secondary" onClick={startEditing} className="flex items-center gap-2">
                    <img src={quill} alt="" aria-hidden="true" className="h-4 w-4 opacity-80 sepia" />
                    Editar perfil
                  </GuildButton>
                </div>
              )}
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
