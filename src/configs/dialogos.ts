import attendantImg from '@/assets/images/npc/ThorneValerius.webp'

export interface DialogoConfig {
  id: string
  titulo: string
  npcImage: string
  texto: string
  footer: string
}

/** Conteúdo dos diálogos de NPC — nunca lógica condicional, só dado (AD-9). Nova cena = nova entrada aqui. */
export const dialogos = {
  hallBoasVindas: {
    id: 'hall-boas-vindas',
    titulo: 'Atendente da taverna',
    npcImage: attendantImg,
    texto:
      'Bem-vindo(a) à Taverna da Guilda. Me chamo Thorne Valerius!! Aqui você encontrará novidades, avisos e atalhos para facilitar sua jornada. Aproveite sua estadia e explore tudo o que temos a oferecer!',
    footer: 'Clique na seta para continuar!',
  },
} satisfies Record<string, DialogoConfig>
