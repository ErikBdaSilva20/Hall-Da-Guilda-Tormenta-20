import { Howl } from 'howler'

const cache = new Map<string, Howl>()
const loopCache = new Map<string, Howl>()

function getHowl(src: string, volume: number): Howl {
  let howl = cache.get(src)
  if (!howl) {
    howl = new Howl({ src: [src], volume })
    cache.set(src, howl)
  }
  return howl
}

function getLoopHowl(src: string, volume: number): Howl {
  let howl = loopCache.get(src)
  if (!howl) {
    howl = new Howl({ src: [src], volume, loop: true })
    loopCache.set(src, howl)
  }
  return howl
}

/** Toca um efeito sonoro curto. Instâncias são cacheadas por src (sem recriar `Howl` a cada clique). */
export function playSfx(src: string, volume = 0.6): void {
  getHowl(src, volume).play()
}

/** Toca uma trilha ambiente em loop (música de fundo por tela). Autoplay bloqueado pelo navegador é tolerado — Howler tenta de novo no primeiro gesto do usuário. */
export function playAmbientLoop(src: string, volume = 0.3): Howl {
  const howl = getLoopHowl(src, volume)
  if (!howl.playing()) howl.play()
  return howl
}

export function stopAmbientLoop(src: string): void {
  loopCache.get(src)?.stop()
}
