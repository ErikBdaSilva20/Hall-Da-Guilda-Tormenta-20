import { useEffect, useRef, useState } from 'react'
import type { UseTypewriterOptions, UseTypewriterReturn } from '@/types/typewriter'

export function useTypewriter(initialText: string, options?: UseTypewriterOptions): UseTypewriterReturn {
  const speed = options?.speed ?? 30

  const [text, setText] = useState('')
  const [finished, setFinished] = useState(false)

  const currentText = useRef(initialText)
  const onFinishedRef = useRef(options?.onFinished)
  onFinishedRef.current = options?.onFinished

  useEffect(() => {
    currentText.current = initialText

    setText('')
    setFinished(false)

    let index = 0

    const interval = setInterval(() => {
      index++

      setText(currentText.current.slice(0, index))

      if (index >= currentText.current.length) {
        clearInterval(interval)
        setFinished(true)
        onFinishedRef.current?.()
      }
    }, speed)

    return () => clearInterval(interval)
  }, [initialText, speed])

  function skip() {
    setText(currentText.current)
    setFinished(true)
  }

  function restart(newText?: string) {
    currentText.current = newText ?? currentText.current
    setText('')
    setFinished(false)
  }

  return {
    text,
    finished,
    skip,
    restart,
  }
}
