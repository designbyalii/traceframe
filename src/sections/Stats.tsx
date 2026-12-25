import { useEffect, useRef, useState, type CSSProperties } from 'react'
import './Stats.css'

const stats = [
  { value: 82, text: 'Of errors auto-grouped before a human sees them' },
  { value: 94, text: 'Of critical alerts acknowledged within 5 minutes' },
  { value: 61, text: 'Faster time-to-resolution vs. manual monitoring' },
]

const tileCount = 60

export function Stats() {
  const section = useRef<HTMLElement>(null)
  const tiles = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [visible, setVisible] = useState(false)
  const [entered, setEntered] = useState(false)

  // Only run the timer while the section is on screen.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 })
    observer.observe(section.current!)
    return () => observer.disconnect()
  }, [])

  // Play the tile cascade once, the first time the grid scrolls into view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setEntered(true)
        observer.disconnect()
      },
      { threshold: 0.2 },
    )
    observer.observe(tiles.current!)
    return () => observer.disconnect()
  }, [])

  // 82% of 60 tiles is 49 green ones, so the first 11 stay gray.
  const grayTiles = tileCount - Math.round((stats[active].value / 100) * tileCount)

  return (
    <section className="stats" ref={section} data-playing={visible}>
      <div className="stats-tiles" ref={tiles} data-entered={entered} aria-hidden="true">
        {Array.from({ length: tileCount }, (_, index) => (
          // --i is the tile's place in line. The CSS turns it into a delay.
          <div key={index} className="tile" data-on={entered && index >= grayTiles} style={{ '--i': index } as CSSProperties}>
            <span className="edge" />
          </div>
        ))}
      </div>

      <div className="stats-list">
        {stats.map((stat, index) => (
          <button key={stat.value} aria-pressed={index === active} onClick={() => setActive(index)}>
            <strong>{stat.value}%</strong>
            <span className="stats-text">{stat.text}</span>
            {/* The bar is the timer: when its CSS animation ends, the next stat starts. */}
            <span className="stats-bar">
              {index === active && <i key={active} onAnimationEnd={() => setActive((active + 1) % stats.length)} />}
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}
