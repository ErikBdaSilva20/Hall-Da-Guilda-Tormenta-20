import { TAVERNA_BRASAS, TAVERNA_JANELAS, TAVERNA_POEIRA, TAVERNA_TOCHAS } from '@/configs/ambientes'
import woodWall from '@/assets/images/wood/wood_wall_gilded.webp'
import windowMetal from '@/assets/images/scene/window_metal.png'

const FIRE_CORE = 'radial-gradient(circle, #fff3b0 0%, #ffb347 35%, #e2681a 62%, rgba(180,60,10,0) 78%)'
const WINDOW_LIGHT = 'radial-gradient(circle, rgba(255,214,140,0.85) 0%, rgba(255,180,90,0.35) 45%, rgba(255,160,70,0) 72%)'

/** Chama de tocha — SVG desenhado, sem asset (o acervo não tem sprite de fogo animado). */
function Chama({ delay }: { delay: string }) {
  return (
    <svg viewBox="0 0 24 40" className="animate-torch-flicker h-9 w-6" style={{ animationDelay: delay }} aria-hidden="true">
      <defs>
        <radialGradient id="guild-flame-outer" cx="50%" cy="70%">
          <stop offset="0%" stopColor="#ffd97a" />
          <stop offset="55%" stopColor="#f2871f" />
          <stop offset="100%" stopColor="#c2410c" stopOpacity="0.1" />
        </radialGradient>
      </defs>
      <path d="M12 2 C17 12 22 18 22 26 a10 10 0 0 1-20 0 C2 18 7 12 12 2 Z" fill="url(#guild-flame-outer)" />
      <path d="M12 14 C14.5 20 16 23 16 27 a4 4 0 0 1-8 0 C8 23 9.5 20 12 14 Z" fill="#fff6d0" opacity="0.9" />
    </svg>
  )
}

/** Tocha de parede: suporte de ferro + chama + halo de luz que respira sobre a madeira. */
function Tocha({ x, y, delay }: { x: number; y: number; delay: string }) {
  return (
    <div className="absolute" style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}>
      <div
        className="animate-glow-breathe absolute top-1/2 left-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
        style={{ background: FIRE_CORE, animationDelay: delay }}
      />
      <div className="relative flex flex-col items-center">
        <Chama delay={delay} />
        <div className="h-5 w-2 rounded-sm bg-gradient-to-b from-[#4a4a4a] to-[#1c1c1c] shadow-md" />
        <div className="h-1.5 w-7 rounded-sm bg-gradient-to-b from-[#3d3d3d] to-[#141414]" />
      </div>
    </div>
  )
}

/** Janela gradeada com luz quente entrando e feixe descendo até o chão. */
function Janela({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <div className="absolute" style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}>
      <div
        className="animate-glow-breathe absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{ background: WINDOW_LIGHT }}
      />
      <div
        className="relative border-4 border-[#2b2b2b] shadow-[0_0_30px_rgba(255,190,110,0.45)]"
        style={{
          width: size,
          height: size,
          backgroundColor: '#3a3a3a',
          backgroundImage: `url(${windowMetal})`,
          backgroundSize: 'cover',
          imageRendering: 'pixelated',
        }}
      />
      {/* feixe de luz projetado no ambiente */}
      <div
        className="absolute top-full left-1/2 h-[52vh] w-[220%] -translate-x-1/2 opacity-30 blur-xl"
        style={{
          background: 'linear-gradient(to bottom, rgba(255,200,120,0.55), rgba(255,180,90,0))',
          clipPath: 'polygon(32% 0%, 68% 0%, 100% 100%, 0% 100%)',
        }}
      />
    </div>
  )
}

/** Lustre de ferro balançando, com velas acesas. */
function Lustre() {
  return (
    <div className="animate-chandelier-sway absolute top-0 left-1/2 hidden -translate-x-1/2 lg:block">
      <div className="mx-auto h-16 w-0.5 bg-gradient-to-b from-[#1a1a1a] to-[#3d3d3d]" />
      <div className="relative">
        <div
          className="animate-glow-breathe absolute top-0 left-1/2 h-64 w-72 -translate-x-1/2 -translate-y-1/3 rounded-full blur-3xl"
          style={{ background: FIRE_CORE, opacity: 0.5 }}
        />
        <div className="relative h-4 w-52 rounded-full border-4 border-[#2e2a26] bg-gradient-to-b from-[#4a4038] to-[#221c17] shadow-lg" />
        <div className="absolute -top-8 flex w-52 justify-around">
          {['0s', '-0.5s', '-1s', '-1.5s', '-0.8s'].map((delay, i) => (
            <div key={i} className="flex flex-col items-center">
              <Chama delay={delay} />
              <div className="h-5 w-2 rounded-sm bg-gradient-to-b from-[#f3e8cf] to-[#c9b895]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/**
 * Cenário da taverna — uma única imagem de madeira entalhada cobrindo 100% da tela,
 * com janelas, tochas, lustre, lareira, brasa e poeira em camadas por cima.
 * 100% decorativo (`pointer-events-none`): nunca captura clique nem recebe dado de negócio.
 */
export function GuildTavernScene() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* 1. Parede de madeira entalhada — imagem única cobrindo a tela, sem repetição (a própria imagem já tem a moldura dourada nos cantos) */}
      <div className="absolute inset-0 bg-wood-950" style={{ backgroundImage: `url(${woodWall})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />

      {/* 2. Janelas + feixes de luz */}
      {TAVERNA_JANELAS.map((janela) => (
        <Janela key={janela.id} {...janela} />
      ))}

      {/* 3. Lustre */}
      <Lustre />

      {/* 4. Tochas de parede */}
      {TAVERNA_TOCHAS.map((tocha) => (
        <Tocha key={tocha.id} {...tocha} />
      ))}

      {/* 5. Brilho quente da lareira, subindo do rodapé */}
      <div
        className="animate-glow-breathe absolute bottom-0 left-1/2 h-72 w-[38rem] max-w-[92vw] -translate-x-1/2 translate-y-1/3 rounded-full blur-3xl"
        style={{ background: FIRE_CORE, opacity: 0.42 }}
      />

      {/* 6. Brasas subindo */}
      {TAVERNA_BRASAS.map((brasa) => (
        <span
          key={brasa.id}
          className="animate-ember-rise absolute bottom-8 rounded-full bg-[#ffb347] shadow-[0_0_6px_2px_rgba(255,150,60,0.7)]"
          style={
            {
              left: `${brasa.x}%`,
              width: brasa.size,
              height: brasa.size,
              '--ember-duration': brasa.duration,
              '--ember-delay': brasa.delay,
              '--ember-drift': brasa.drift,
              '--ember-opacity': brasa.opacity,
            } as React.CSSProperties
          }
        />
      ))}

      {/* 7. Poeira suspensa atravessando a luz */}
      {TAVERNA_POEIRA.map((particula) => (
        <span
          key={particula.id}
          className="animate-dust-drift absolute h-1 w-1 rounded-full bg-parchment-100/60 blur-[1px]"
          style={
            {
              left: `${particula.x}%`,
              top: `${particula.y}%`,
              '--dust-duration': particula.duration,
              '--dust-delay': particula.delay,
              '--dust-drift': particula.drift,
            } as React.CSSProperties
          }
        />
      ))}

      {/* 8. Vinheta — fecha a cena e garante contraste do conteúdo por cima */}
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at 50% 45%, transparent 28%, rgba(6,4,3,0.88) 100%)' }}
      />
    </div>
  )
}
