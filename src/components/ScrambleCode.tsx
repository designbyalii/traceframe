import { useEffect, useRef } from 'react'

// Timing, in milliseconds. These are the numbers to play with.
const hold = 3600 // how long a finished snippet stays readable
const lineDelay = 90 // wait before the next line down starts to scramble
const spread = 700 // how unevenly the letters in one line start: higher is looser
const scribble = 450 // how long each letter flickers before it settles
const flicker = 50 // time between symbol changes: higher is calmer

const symbols = '!<>-_/[]{}=+*^?#$%&;:01'

const randomSymbol = () => symbols[Math.floor(Math.random() * symbols.length)]

// One entry per letter: what it was, what it becomes, and when it starts to flicker.
function planScramble(from: string, to: string) {
  const fromLines = from.split('\n')
  const toLines = to.split('\n')

  return Array.from({ length: Math.max(fromLines.length, toLines.length) }, (_, row) => {
    const before = fromLines[row] ?? ''
    const after = toLines[row] ?? ''
    return Array.from({ length: Math.max(before.length, after.length) }, (_, column) => ({
      before: before[column] ?? ' ',
      after: after[column] ?? ' ',
      start: row * lineDelay + Math.random() * spread,
    }))
  })
}

type Props = {
  snippets: string[]
  className?: string
  /** Wait before the first change, so two blocks don't scramble at once. */
  delay?: number
}

/** Decorative code that scribbles itself into the next snippet, over and over. */
export function ScrambleCode({ snippets, className, delay = 0 }: Props) {
  const block = useRef<HTMLPreElement>(null)

  useEffect(() => {
    const element = block.current!
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let current = 0
    let timer = 0

    function scrambleToNext() {
      const next = (current + 1) % snippets.length
      const plan = planScramble(snippets[current], snippets[next])
      const duration = Math.max(...plan.flat().map((letter) => letter.start)) + scribble
      const startedAt = performance.now()
      current = next

      function draw() {
        const elapsed = performance.now() - startedAt
        if (elapsed >= duration) {
          element.textContent = snippets[current]
          timer = window.setTimeout(scrambleToNext, hold)
          return
        }
        element.textContent = plan
          .map((line) =>
            line
              .map(({ before, after, start }) => {
                if (before === after || elapsed < start) return before
                return elapsed < start + scribble ? randomSymbol() : after
              })
              .join(''),
          )
          .join('\n')
        timer = window.setTimeout(draw, flicker)
      }
      draw()
    }

    function stop() {
      window.clearTimeout(timer)
      element.textContent = snippets[current]
    }

    // Only run while the code is on screen, and never for people who ask for less motion.
    let visible = false
    function update() {
      stop()
      if (visible && !reducedMotion.matches) timer = window.setTimeout(scrambleToNext, delay)
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    observer.observe(element)
    reducedMotion.addEventListener('change', update)

    return () => {
      stop()
      observer.disconnect()
      reducedMotion.removeEventListener('change', update)
    }
  }, [snippets, delay])

  return (
    <pre className={className} ref={block}>
      {snippets[0]}
    </pre>
  )
}
