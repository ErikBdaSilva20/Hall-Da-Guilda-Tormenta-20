import clickSoundFile from '@/audio/utilsAudio/SomDeClick.mp3'
import { playSfx } from '@/audio/sfx'

/** Som de clique global. Cursor temático fica em globals.css (é CSS puro, não precisa de JS). */
export function setupGlobalEffects() {
  window.addEventListener('mousedown', () => {
    playSfx(clickSoundFile, 0.5)
  })
}
