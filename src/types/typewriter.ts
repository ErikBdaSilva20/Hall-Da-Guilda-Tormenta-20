export interface UseTypewriterOptions {
  speed?: number
  onFinished?: () => void
}

export interface UseTypewriterReturn {
  text: string
  finished: boolean
  skip: () => void
  restart: (newText?: string) => void
}
