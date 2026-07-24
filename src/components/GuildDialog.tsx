import { useEffect, useRef, useState } from 'react'
import backgroundDialogImage from '@/assets/images/parchment/DialogBackground.jpg'
import arrowNextImage from '@/assets/images/ui/arrowBlue_right.png'
import swapSoundFile from '@/audio/utilsAudio/SomDeSwap.mp3'
import { playSfx } from '@/audio/sfx'
import type { GuildDialogProps } from '@/types/dialogueProps'

/** Diálogo de NPC estilo RPG — balão de texto + retrato, com entrada/saída animada e "não mostrar novamente" por cena. */
export function GuildDialog({ id, title, backgroundImage, npcImage, children, footer, onClose }: GuildDialogProps) {
  const dismissKey = `hide_dialog_${id}`
  const [isClosing, setIsClosing] = useState(false)
  const [isHidden, setIsHidden] = useState(false)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    if (localStorage.getItem(dismissKey) === 'true') {
      setIsHidden(true)
      onCloseRef.current?.()
    } else {
      playSfx(swapSoundFile)
    }
  }, [dismissKey])

  function handleClose() {
    if (isClosing) return
    setIsClosing(true)
    playSfx(swapSoundFile)
    setTimeout(() => {
      // Some sozinho da arvore mesmo que o pai nao controle visibilidade via onClose —
      // senao a camada fixed inset-0 continua capturando clique na tela inteira, so invisivel.
      setIsHidden(true)
      onCloseRef.current?.()
    }, 600)
  }

  function handleNeverShowAgain() {
    localStorage.setItem(dismissKey, 'true')
    handleClose()
  }

  if (isHidden) return null

  return (
    <div
      className={`fixed inset-0 z-50 flex items-end justify-center bg-black/80 transition-opacity duration-300 sm:px-4 md:px-8 ${isClosing ? 'opacity-0' : 'opacity-100'}`}
    >
      <div className="relative flex w-full max-w-[2000px] items-end justify-between sm:gap-4 md:gap-8">
        {/* Caixa / Balão de Diálogo (Esquerda) */}
        <div
          className={`relative mb-4 w-full flex-1 sm:mb-8 md:mb-12 ${isClosing ? 'animate-dialog-out-left pointer-events-none' : 'animate-dialog-in-left'}`}
        >
          <div className="relative h-[300px] w-full overflow-hidden rounded-2xl border-4 border-[#4a2e15] bg-[#2e1d0f] shadow-[0_0_0_2px_#1f1207,0_0_40px_rgba(0,0,0,0.9)] sm:h-[380px] sm:rounded-3xl sm:border-[6px] md:h-[480px] md:border-[8px]">
            {/* 1. Camada do Pergaminho */}
            <div
              className="absolute inset-0 z-0"
              style={{
                backgroundImage: `url(${backgroundImage ?? backgroundDialogImage})`,
                backgroundPosition: 'center',
                backgroundSize: 'cover',
              }}
            />

            {backgroundImage && <div className="pointer-events-none absolute inset-0 z-0 bg-black/40 backdrop-blur-[1px]" />}

            {/* 2. Efeitos de Borda Estilo RPG (Sombras internas e linhas) */}
            <div className="pointer-events-none absolute inset-0 z-10 shadow-[inset_0_0_40px_rgba(60,20,0,0.7)]" />
            <div className="pointer-events-none absolute inset-2 z-10 rounded-xl border border-[#7a4b24]/50 shadow-[inset_0_0_15px_rgba(0,0,0,0.5)] sm:inset-3 sm:border-2 md:inset-4" />

            {/* 3. Ornamentos nos Cantos (Estilo Moldura) */}
            <div className="pointer-events-none absolute top-2 left-2 z-20 h-6 w-6 rounded-tl-lg border-t-4 border-l-4 border-[#4a2e15] shadow-sm sm:top-3 sm:left-3 sm:h-8 sm:w-8 md:top-4 md:left-4" />
            <div className="pointer-events-none absolute top-2 right-2 z-20 h-6 w-6 rounded-tr-lg border-t-4 border-r-4 border-[#4a2e15] shadow-sm sm:top-3 sm:right-3 sm:h-8 sm:w-8 md:top-4 md:right-4" />
            <div className="pointer-events-none absolute bottom-2 left-2 z-20 h-6 w-6 rounded-bl-lg border-b-4 border-l-4 border-[#4a2e15] shadow-sm sm:bottom-3 sm:left-3 sm:h-8 sm:w-8 md:bottom-4 md:left-4" />
            <div className="pointer-events-none absolute right-2 bottom-2 z-20 h-6 w-6 rounded-br-lg border-r-4 border-b-4 border-[#4a2e15] shadow-sm sm:right-3 sm:bottom-3 sm:h-8 sm:w-8 md:right-4 md:bottom-4" />

            {/* 4. Camada do Conteúdo */}
            <div className="relative z-20 flex h-full w-full flex-col p-6 sm:p-8 md:p-12">
              <header className="shrink-0">
                <h2 className="font-serif text-2xl font-bold tracking-wide text-amber-950 drop-shadow-sm sm:text-3xl md:text-4xl">
                  {title}
                </h2>
                <div className="mt-2 h-[2px] w-full rounded-full bg-gradient-to-r from-[#6b3e15] via-[#a87038] to-transparent opacity-90 sm:mt-3 sm:h-[3px]" />
              </header>

              <main className="font-serif mt-3 flex-1 overflow-y-auto pr-2 text-lg leading-relaxed text-[#29170a] drop-shadow-sm [-ms-overflow-style:none] [scrollbar-width:none] sm:mt-4 sm:text-2xl md:mt-6 md:text-3xl [&::-webkit-scrollbar]:hidden">
                {children}
              </main>

              <footer className="mt-4 flex shrink-0 items-end justify-between sm:mt-6">
                <div className="flex flex-col">
                  <div className="text-sm font-medium text-amber-900/90 sm:text-lg md:text-xl">{footer}</div>
                  <button
                    type="button"
                    onClick={handleNeverShowAgain}
                    className="mt-1 text-left font-sans text-xs text-amber-900/60 underline underline-offset-2 transition-colors hover:text-[#6b3e15] sm:mt-2 sm:text-sm"
                  >
                    Não exibir esta mensagem novamente
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleClose}
                  disabled={isClosing}
                  className={`animate-bounce p-2 transition-transform select-none hover:scale-110 focus:outline-none active:scale-95 ${isClosing ? 'cursor-default opacity-50' : 'cursor-pointer'}`}
                  aria-label="Avançar/Fechar Diálogo"
                >
                  <img src={arrowNextImage} alt="Continuar" className="h-8 w-8 object-contain drop-shadow-md sm:h-10 sm:w-10 md:h-12 md:w-12" />
                </button>
              </footer>
            </div>
          </div>
        </div>

        {/* Personagem (NPC) Fora da Div Principal (Direita) */}
        {npcImage && (
          <aside
            className={`relative z-10 flex w-[45%] max-w-[800px] shrink-0 justify-end drop-shadow-2xl sm:w-[50%] ${isClosing ? 'animate-dialog-out-right pointer-events-none' : 'animate-dialog-in-right'}`}
          >
            <img src={npcImage} alt={title} className="max-h-[320px] w-auto max-w-full object-contain object-bottom select-none sm:max-h-[550px] md:max-h-[800px]" />
          </aside>
        )}
      </div>
    </div>
  )
}
