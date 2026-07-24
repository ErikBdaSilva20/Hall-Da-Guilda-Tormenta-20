import type { ReactNode } from 'react'

export interface GuildDialogProps {
  /** identifica o diálogo pra persistir "não mostrar novamente" por cena, não globalmente */
  id: string
  title: string
  children: ReactNode
  backgroundImage?: string
  npcImage?: string
  footer?: ReactNode
  onClose?: () => void
}
