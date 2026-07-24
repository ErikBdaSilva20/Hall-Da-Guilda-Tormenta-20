import templarShield from '@/assets/images/icons/delapouite_templar-shield.svg'
import coins from '@/assets/images/icons/delapouite_coins.svg'
import chest from '@/assets/images/icons/delapouite_chest.svg'
import crossedSwords from '@/assets/images/icons/lorc_crossed-swords.svg'
import treasureMap from '@/assets/images/icons/lorc_treasure-map.svg'
import openBook from '@/assets/images/icons/lorc_open-book.svg'

export interface ModuloGuilda {
  id: string
  label: string
  path: string
  icon: string
  /** false enquanto o módulo (Epics 2-6) não tiver página própria — vira true quando a Epic implementar a rota. */
  enabled: boolean
  /** linha de "pista" do cartaz de Procura-se — flavor text, nunca lógica. */
  pista: string
}

/** Atalhos do Hall (cartaz de Procura-se) — nova entrada aqui é a única mudança necessária pra um módulo "ligar" (AD-9). */
export const MODULOS_GUILDA: ModuloGuilda[] = [
  { id: 'perfil', label: 'Perfil', path: '/perfil', icon: templarShield, enabled: true, pista: 'Visto por último bem aqui — é você mesmo.' },
  { id: 'banco', label: 'Banco', path: '/banco', icon: coins, enabled: true, pista: 'Suas moedas estão logo ali.' },
  { id: 'loja', label: 'Loja', path: '/loja', icon: chest, enabled: false, pista: 'Estoque em preparação. Em breve.' },
  { id: 'leilao', label: 'Leilão', path: '/leilao', icon: crossedSwords, enabled: false, pista: 'Ainda não decretado. Em breve.' },
  { id: 'sorteio', label: 'Sorteio', path: '/sorteio', icon: treasureMap, enabled: false, pista: 'A sorte ainda não foi lançada. Em breve.' },
  { id: 'historico', label: 'Histórico', path: '/historico', icon: openBook, enabled: false, pista: 'Registros ainda selados. Em breve.' },
]
