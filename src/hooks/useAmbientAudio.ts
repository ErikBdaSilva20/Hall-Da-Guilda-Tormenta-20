import { useEffect, useState } from 'react'
import { playAmbientLoop, stopAmbientLoop } from '@/audio/sfx'

export interface AmbientTrack {
  src: string
  volume: number
}

/**
 * Ambientação sonora de uma tela — uma ou mais camadas em loop (trilha + sons de fundo),
 * todas silenciadas/religadas juntas pelo mesmo toggle.
 */
export function useAmbientAudio(tracks: AmbientTrack[]) {
  const [muted, setMuted] = useState(false)
  // Compara por conteúdo: o array é remontado a cada render pela página, mas as faixas em si não mudam.
  const trackKey = tracks.map((track) => `${track.src}@${track.volume}`).join('|')

  useEffect(() => {
    const active = trackKey.split('|').map((entry) => {
      const separator = entry.lastIndexOf('@')
      return { src: entry.slice(0, separator), volume: Number(entry.slice(separator + 1)) }
    })

    active.forEach((track) => playAmbientLoop(track.src, track.volume))

    return () => {
      active.forEach((track) => stopAmbientLoop(track.src))
    }
  }, [trackKey])

  function toggleMute() {
    setMuted((prev) => {
      const next = !prev
      tracks.forEach((track) => {
        if (next) stopAmbientLoop(track.src)
        else playAmbientLoop(track.src, track.volume)
      })
      return next
    })
  }

  return { muted, toggleMute }
}
