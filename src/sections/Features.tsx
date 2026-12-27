import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Button } from '../components/Button'
import { SectionHeading } from '../components/SectionHeading'
import { AlertingPanel, IntegrationsPanel, PerformancePanel, StackTracesPanel } from './FeaturePanels'
import './Features.css'

const tabs = [
  {
    id: 'stack-traces',
    label: 'Stack traces',
    title: 'See the exact line that broke.',
    text: "Every error comes with a full stack trace, source context, and the request that triggered it — so you're debugging with facts, not guesses.",
    Panel: StackTracesPanel,
  },
  {
    id: 'alerting',
    label: 'Alerting',
    title: 'Get told once. Not fifty times.',
    text: 'Set rules for what counts as urgent. Duplicate errors get grouped automatically, so your team hears about real problems — not noise.',
    Panel: AlertingPanel,
  },
  {
    id: 'performance',
    label: 'Performance',
    title: 'Know before it gets slow.',
    text: 'Track latency across endpoints and queries. Spot regressions before users start complaining that things feel off.',
    Panel: PerformancePanel,
  },
  {
    id: 'integrations',
    label: 'Integrations',
    title: 'Fits into how your team already works.',
    text: 'Connect Slack, PagerDuty, GitHub, Linear, and more in a few clicks. No new tool to check — issues show up where your team already lives.',
    Panel: IntegrationsPanel,
  },
]

export function Features() {
  const [active, setActive] = useState(0)
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  const panel = useRef<HTMLDivElement>(null)
  const [entered, setEntered] = useState(false)
  const { id, title, text, Panel } = tabs[active]

  // Hold the first animation until the panel has been scrolled into view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setEntered(true)
        observer.disconnect()
      },
      { threshold: 0.4 },
    )
    observer.observe(panel.current!)
    return () => observer.disconnect()
  }, [])

  // Left and right arrow keys move between tabs, as screen reader users expect.
  function onKeyDown(event: KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const next = (active + step + tabs.length) % tabs.length
    setActive(next)
    buttons.current[next]?.focus()
  }

  return (
    <section className="features container" id="features">
      <SectionHeading
        label="What’s inside"
        title="Everything you need."
        subtitle="Nothing you don't."
        text="One tool for catching errors, tracking performance, and staying in the loop — without fifteen tabs open."
      />

      <div className="tabs" role="tablist" aria-label="Features" onKeyDown={onKeyDown}>
        <span className="tabs-pill" style={{ translate: `${active * 100}%` }} />
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            ref={(element) => { buttons.current[index] = element }}
            id={`tab-${tab.id}`}
            role="tab"
            aria-selected={index === active}
            aria-controls="feature-panel"
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div id="feature-panel" role="tabpanel" aria-labelledby={`tab-${id}`}>
        <div className="panel" ref={panel} data-tab={id} data-entered={entered} aria-hidden="true">
          {/* The lights stay in place between tabs, so they can drift instead of starting over. */}
          <div className="panel-glows"><i /><i /></div>
          <div className="dots" />
          {/* The key makes React build a new scene for each tab, which replays its animation. */}
          <div key={id} className={`scene scene-${id}`}>
            <Panel />
          </div>
        </div>
        <div className="features-foot">
          <div>
            <h3>{title}</h3>
            <p className="muted">{text}</p>
          </div>
          <Button href="#pricing">Start catching errors</Button>
        </div>
      </div>
    </section>
  )
}
