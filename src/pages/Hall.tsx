import { useNavigate } from 'react-router'
import { GuildButton } from '@/components/GuildButton'
import { GuildDialog } from '@/components/GuildDialog'
import { GuildNavbar } from '@/components/GuildNavbar'
import { GuildWantedPoster } from '@/components/GuildWantedPoster'
import { GuildPaintingFrame, PAINTING_FRAME_INSET } from '@/components/GuildPaintingFrame'
import { GuildTavernScene } from '@/components/GuildTavernScene'
import { useAuth } from '@/hooks/useAuth'
import { useProfile } from '@/hooks/useProfile'
import { useTypewriter } from '@/hooks/useTypewriter'
import { useAmbientAudio } from '@/hooks/useAmbientAudio'
import { dialogos } from '@/configs/dialogos'
import { MODULOS_GUILDA } from '@/configs/navegacao'
import woodGrain from '@/assets/images/wood/Wood051_color.jpg'
import parchmentBasic from '@/assets/images/parchment/parchmentBasic.jpg'
import bannerCurtain from '@/assets/images/frames/banner_curtain.png'
import roundFrame from '@/assets/images/frames/round_brown.png'
import tavernSign from '@/assets/images/icons/delapouite_tavern-sign.svg'
import candleFlame from '@/assets/images/icons/lorc_candle-flame.svg'
import knightBanner from '@/assets/images/icons/delapouite_knight-banner.svg'
import beerStein from '@/assets/images/icons/lorc_beer-stein.svg'
import scrollUnfurled from '@/assets/images/icons/lorc_scroll-unfurled.svg'
import mainHallSoundtrack from '@/audio/AmbientMusics/MainHallSoundtrack.mp3'
import campfireLoop from '@/audio/BackgroundSounds/campfire.mp3'
import crowdLoop from '@/audio/BackgroundSounds/pessoas-conversando.mp3'

/** Camadas sonoras do Hall: trilha + lareira crepitando + murmúrio da taverna ao fundo. */
const HALL_AMBIENTE = [
  { src: mainHallSoundtrack, volume: 0.22 },
  { src: campfireLoop, volume: 0.18 },
  { src: crowdLoop, volume: 0.1 },
]

/** Brasão pendurado na parede — moldura redonda de madeira com um ícone dentro. */
function BrasaoParede({ icon, side, rotate }: { icon: string; side: 'left' | 'right'; rotate: number }) {
  return (
    <div
      className={`pointer-events-none absolute top-1/3 hidden lg:block ${side === 'left' ? 'left-14' : 'right-14'}`}
      style={{ transform: `rotate(${rotate}deg)`, filter: 'drop-shadow(0 12px 16px rgba(0,0,0,0.7))' }}
    >
      {/* prego + cordão de onde o brasão pende */}
      <div className="mx-auto mb-1 h-6 w-px bg-wood-700/70" />
      <div
        className="relative flex h-24 w-24 items-center justify-center"
        style={{ backgroundImage: `url(${roundFrame})`, backgroundSize: 'cover' }}
      >
        <img src={icon} alt="" aria-hidden="true" className="h-11 w-11 opacity-75 sepia" />
      </div>
    </div>
  )
}

/** Estandarte de tecido pendurado no alto da parede. */
function Estandarte({ side }: { side: 'left' | 'right' }) {
  return (
    <div
      className={`pointer-events-none absolute top-0 hidden md:block ${side === 'left' ? 'left-[6%]' : 'right-[6%]'}`}
      style={{ filter: 'drop-shadow(0 10px 14px rgba(0,0,0,0.65))' }}
    >
      <div
        className="h-40 w-24"
        style={{
          backgroundImage: `url(${bannerCurtain})`,
          backgroundSize: '100% 100%',
          backgroundColor: '#6b0f1a',
          imageRendering: 'pixelated',
          clipPath: 'polygon(0 0, 100% 0, 100% 82%, 50% 100%, 0 82%)',
        }}
      />
    </div>
  )
}

/** Bilhete de pergaminho pregado no mural — leve rotação, sombra e um prego de ferro no topo. */
function BilheteMural({ children, rotate, icon }: { children: React.ReactNode; rotate: number; icon: string }) {
  return (
    <div
      className="relative w-full max-w-xs p-4 shadow-[0_8px_14px_rgba(0,0,0,0.55)]"
      style={{
        backgroundImage: `url(${parchmentBasic})`,
        backgroundSize: 'cover',
        backgroundColor: '#ead9b8',
        transform: `rotate(${rotate}deg)`,
      }}
    >
      <div className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full border border-black/40 bg-gradient-to-b from-[#6b6b6b] to-[#242424] shadow-md" />
      <div className="flex items-start gap-3">
        <img src={icon} alt="" aria-hidden="true" className="mt-0.5 h-7 w-7 shrink-0 opacity-65 sepia" />
        <p className="font-body text-sm leading-relaxed text-wood-950">{children}</p>
      </div>
    </div>
  )
}

export function Hall() {
  const navigate = useNavigate()
  const { signOut } = useAuth()
  const { profile } = useProfile()
  const { muted, toggleMute } = useAmbientAudio(HALL_AMBIENTE)
  const boasVindas = dialogos.hallBoasVindas
  const dialogue = useTypewriter(boasVindas.texto, { speed: 15 })

  async function handleSignOut() {
    await signOut()
    navigate('/login', { replace: true })
  }

  return (
    <main className="relative min-h-screen overflow-hidden" style={{ padding: `${PAINTING_FRAME_INSET}px 16px` }}>
      <GuildTavernScene />

      <Estandarte side="left" />
      <BrasaoParede icon={knightBanner} side="left" rotate={-4} />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-10 pb-36">
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? 'Ativar música ambiente' : 'Silenciar música ambiente'}
          aria-pressed={!muted}
          className="absolute top-0 right-0 rounded-full p-2 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
        >
          <img
            src={candleFlame}
            alt=""
            aria-hidden="true"
            className={`h-7 w-7 sepia transition-opacity ${muted ? 'opacity-30 grayscale' : 'opacity-90 drop-shadow-[0_0_8px_rgba(255,180,90,0.8)]'}`}
          />
        </button>

        {/* ── Cabeçalho: placa da taverna + nome em relevo dourado ── */}
        <header className="mt-6 flex flex-col items-center gap-3">
          <img
            src={tavernSign}
            alt=""
            aria-hidden="true"
            className="h-14 w-14 opacity-90 sepia drop-shadow-[0_0_14px_rgba(255,180,90,0.55)]"
          />
          <h1
            className="font-heading text-center text-4xl tracking-wide sm:text-5xl"
            style={{
              background: 'linear-gradient(180deg, #fff4c2 0%, #d4af37 45%, #8a6710 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
              filter: 'drop-shadow(0 3px 4px rgba(0,0,0,0.85))',
            }}
          >
            Taverna da Guilda
          </h1>
          <div className="flex items-center gap-3 text-gold-500/70" aria-hidden="true">
            <span className="h-px w-16 bg-gradient-to-r from-transparent to-current sm:w-24" />
            <span className="text-xs">❖</span>
            <span className="h-px w-16 bg-gradient-to-l from-transparent to-current sm:w-24" />
          </div>
          <p className="font-heading-alt text-lg text-parchment-200/90 drop-shadow-[0_2px_3px_rgba(0,0,0,0.9)]">
            {profile?.nome ? `Bem-vindo(a) de volta, ${profile.nome}` : 'Bem-vindo(a), aventureiro(a)'}
          </p>
        </header>

        {/* ── Mural de avisos: tábua de madeira com bilhetes pregados ── */}
        <section className="w-full max-w-2xl">
          <div
            className="relative rounded-sm border-[6px] border-wood-900 p-6 shadow-[0_16px_32px_rgba(0,0,0,0.7)] sm:p-8"
            style={{ backgroundImage: `url(${woodGrain})`, backgroundSize: '300px', backgroundColor: '#3b2a1e' }}
          >
            {/* pregos nos 4 cantos da tábua */}
            {['top-2 left-2', 'top-2 right-2', 'bottom-2 left-2', 'bottom-2 right-2'].map((pos) => (
              <span
                key={pos}
                aria-hidden="true"
                className={`absolute ${pos} h-3 w-3 rounded-full border border-black/50 bg-gradient-to-b from-[#7a7a7a] to-[#2a2a2a] shadow`}
              />
            ))}

            <h2 className="font-heading-alt mb-6 text-center text-2xl text-parchment-100 drop-shadow-[0_2px_3px_rgba(0,0,0,0.9)]">
              Mural de Avisos
            </h2>

            <div className="flex flex-wrap items-start justify-center gap-6">
              <BilheteMural rotate={-2.2} icon={scrollUnfurled}>
                Nenhum comunicado da guilda por enquanto. Quando o Mestre pregar algo aqui, você verá primeiro.
              </BilheteMural>
              <BilheteMural rotate={1.8} icon={beerStein}>
                A taverna segue aberta. Sirva-se, descanse e volte quando a próxima jornada chamar.
              </BilheteMural>
            </div>
          </div>
        </section>

        <GuildButton variant="secondary" onClick={handleSignOut}>
          Deixar a Taverna
        </GuildButton>

        <GuildDialog id={boasVindas.id} title={boasVindas.titulo} npcImage={boasVindas.npcImage} footer={boasVindas.footer}>
          {dialogue.text}
        </GuildDialog>
      </div>

      <GuildWantedPoster label="Cartaz de atalhos da guilda">
        <GuildNavbar modulos={MODULOS_GUILDA} />
      </GuildWantedPoster>

      <GuildPaintingFrame />
    </main>
  )
}
