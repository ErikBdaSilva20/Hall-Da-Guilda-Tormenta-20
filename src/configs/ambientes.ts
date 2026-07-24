/**
 * Composição dos ambientes (cenário) — dado, nunca condicional (AD-9).
 * Mover/adicionar uma tocha, janela ou brasão é uma nova linha aqui,
 * nunca um novo branch dentro do componente de cena.
 */

export interface TochaConfig {
  id: string
  /** posição horizontal em % da largura da tela */
  x: number
  /** posição vertical em % da altura da tela */
  y: number
  /** dessincroniza o flicker entre tochas — sem isso todas piscam juntas e parece luz de LED, não fogo */
  delay: string
}

export interface JanelaConfig {
  id: string
  x: number
  y: number
  /** largura em px da janela (a altura acompanha a proporção do tile) */
  size: number
}

export const TAVERNA_TOCHAS: TochaConfig[] = [
  { id: 'tocha-1', x: 8, y: 26, delay: '0s' },
  { id: 'tocha-2', x: 27, y: 19, delay: '-0.7s' },
  { id: 'tocha-3', x: 73, y: 19, delay: '-1.1s' },
  { id: 'tocha-4', x: 92, y: 26, delay: '-0.4s' },
]

export const TAVERNA_JANELAS: JanelaConfig[] = [
  { id: 'janela-esq', x: 17, y: 34, size: 108 },
  { id: 'janela-dir', x: 83, y: 34, size: 108 },
]

/** Brasas subindo da lareira — valores fixos (não aleatórios) pra não "pular" a cada render. */
export const TAVERNA_BRASAS = [
  { id: 'b1', x: 46, size: 3, duration: '8s', delay: '0s', drift: '30px', opacity: 0.75 },
  { id: 'b2', x: 49, size: 2, duration: '11s', delay: '-2.5s', drift: '-22px', opacity: 0.6 },
  { id: 'b3', x: 52, size: 4, duration: '9.5s', delay: '-5s', drift: '38px', opacity: 0.8 },
  { id: 'b4', x: 44, size: 2, duration: '12s', delay: '-1.2s', drift: '-34px', opacity: 0.55 },
  { id: 'b5', x: 55, size: 3, duration: '10s', delay: '-7s', drift: '18px', opacity: 0.7 },
  { id: 'b6', x: 41, size: 2, duration: '13s', delay: '-3.8s', drift: '44px', opacity: 0.5 },
  { id: 'b7', x: 58, size: 3, duration: '9s', delay: '-6.2s', drift: '-28px', opacity: 0.65 },
  { id: 'b8', x: 50, size: 2, duration: '14s', delay: '-9s', drift: '26px', opacity: 0.45 },
]

/** Poeira suspensa no ar, atravessando os feixes de luz das janelas. */
export const TAVERNA_POEIRA = [
  { id: 'p1', x: 15, y: 55, duration: '18s', delay: '0s', drift: '60px' },
  { id: 'p2', x: 24, y: 70, duration: '22s', delay: '-6s', drift: '-45px' },
  { id: 'p3', x: 34, y: 48, duration: '26s', delay: '-12s', drift: '70px' },
  { id: 'p4', x: 66, y: 62, duration: '20s', delay: '-3s', drift: '-55px' },
  { id: 'p5', x: 78, y: 52, duration: '24s', delay: '-15s', drift: '50px' },
  { id: 'p6', x: 88, y: 68, duration: '19s', delay: '-9s', drift: '-38px' },
]
