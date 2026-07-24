import { Howl } from 'howler'

const cache = new Map<string, Howl>()

function getHowl(src: string, volume: number): Howl {
  let howl = cache.get(src)
  if (!howl) {
    howl = new Howl({ src: [src], volume })
    cache.set(src, howl)
  }
  return howl
}

/** Toca um efeito sonoro curto. Instâncias são cacheadas por src (sem recriar `Howl` a cada clique). */
export function playSfx(src: string, volume = 0.6): void {
  getHowl(src, volume).play()
}
