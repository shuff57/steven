'use client'
import { useEffect, useState } from 'react'

interface TypewriterProps {
  text: string | string[]
  speed?: number
  cursor?: string
  loop?: boolean
  deleteSpeed?: number
  delay?: number
  className?: string
}

export default function Typewriter({
  text,
  speed = 100,
  cursor = '|',
  loop = false,
  deleteSpeed = 50,
  delay = 1500,
  className,
}: TypewriterProps) {
  const [displayText, setDisplayText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [textArrayIndex, setTextArrayIndex] = useState(0)

  const [reducedMotion, setReducedMotion] = useState(false)

  const textArray = Array.isArray(text) ? text : [text]
  const currentText = textArray[textArrayIndex] || ''

  useEffect(() => {
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  useEffect(() => {
    if (reducedMotion || !currentText) return

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (currentIndex < currentText.length) {
            setDisplayText((prev) => prev + currentText[currentIndex])
            setCurrentIndex((prev) => prev + 1)
          } else if (loop) {
            setTimeout(() => setIsDeleting(true), delay)
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText((prev) => prev.slice(0, -1))
          } else {
            setIsDeleting(false)
            setCurrentIndex(0)
            setTextArrayIndex((prev) => (prev + 1) % textArray.length)
          }
        }
      },
      isDeleting ? deleteSpeed : speed,
    )

    return () => clearTimeout(timeout)
  }, [reducedMotion, currentIndex, isDeleting, displayText, currentText, speed, deleteSpeed, delay, loop, textArray.length])

  if (reducedMotion) {
    return <span className={className}>{textArray[0]}</span>
  }

  return (
    <span className={className}>
      {displayText}
      <span
        style={{
          color: 'inherit',
          animation: currentIndex === currentText.length && !isDeleting ? 'blink 1s step-end infinite' : 'none',
        }}
      >
        {cursor}
      </span>
    </span>
  )
}
