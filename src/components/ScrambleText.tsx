import { useEffect, useState } from 'react'

const GLYPHS = '!<>-_\\/[]{}—=+*^?#01アイウエオ'

/** Text that decodes itself from random glyphs. Re-runs on hover. */
export function ScrambleText({ text, delay = 0, className }: { text: string; delay?: number; className?: string }) {
  const [out, setOut] = useState(text.replace(/\S/g, ' '))
  const [run, setRun] = useState(0)

  useEffect(() => {
    let frame = 0, raf = 0
    const total = text.length * 3 + 12
    const start = performance.now() + delay
    const step = (t: number) => {
      if (t < start) { raf = requestAnimationFrame(step); return }
      frame++
      const progress = frame / total
      setOut(
        text
          .split('')
          .map((ch, i) => {
            if (ch === ' ') return ' '
            if (i / text.length < progress) return ch
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          })
          .join(''),
      )
      if (frame < total) raf = requestAnimationFrame(step)
      else setOut(text)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [text, delay, run])

  return (
    <span className={className} onMouseEnter={() => setRun((r) => r + 1)} aria-label={text}>
      {out}
    </span>
  )
}
