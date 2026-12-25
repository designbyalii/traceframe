import { useEffect, useRef, useState } from 'react'
import './Stats.css'

const stats = [
  { value: 82, text: 'Of errors auto-grouped before a human sees them' },
  { value: 94, text: 'Of critical alerts acknowledged within 5 minutes' },
  { value: 61, text: 'Faster time-to-resolution vs. manual monitoring' },
]

const tileCount = 60

export function Stats() {
  const section = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const [visible, setVisible] = useState(false)

  // Only run the timer while the section is on screen.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 })
    observer.observe(section.current!)
    return () => observer.disconnect()
  }, [])

  // 82% of 60 tiles is 49 green ones, so the first 11 stay gray.
  const grayTiles = tileCount - Math.round((stats[active].value / 100) * tileCount)

  return (
    <section className="stats" ref={section} data-playing={visible}>
      <div className="stats-tiles" aria-hidden="true">
        {Array.from({ length: tileCount }, (_, index) => (
          <span key={index} className="edge" data-on={index >= grayTiles} style={{ transitionDelay: `${(index % 12) * 25}ms` }} />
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
