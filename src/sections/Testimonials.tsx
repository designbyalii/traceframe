import { useRef, useState } from 'react'
import { ArrowLeft01Icon, ArrowRight01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { PixelAvatar } from '../components/PixelAvatar'
import { SectionHeading } from '../components/SectionHeading'
import './Testimonials.css'

// The first quote is from the design. The other three are invented samples:
// the design shows four dots but only one quote. All people and companies are fictional.
const quotes = [
  {
    before: 'We replaced two tools with Traceframe and ',
    highlight: 'cut our mean time to resolution in half.',
    after: ' The stack traces alone saved us hours every week.',
    name: 'Priya Nair', role: 'Staff Engineer', company: 'Fenwick Labs',
    pixels: 'opwppwwp ppwggwpp gowwwwwp bwppopgo bwoopwwg ooowwggw oowoowoo oooppwpo',
  },
  {
    before: 'Our alerts used to be pure noise. Now ',
    highlight: 'every page we get is worth waking up for.',
    after: ' I slept through my last three on-call weeks.',
    name: 'Marcus Oyelaran', role: 'Engineering Manager', company: 'Tidewell',
    pixels: 'ggwwbbwg gwwbbwwg wwoobbww wooggoow bbggggbb bwwoowwb wwoooowg gwwbbwwg',
  },
  {
    before: 'A bad deploy went out on a Friday, and ',
    highlight: 'we found the exact line in four minutes.',
    after: ' Before Traceframe, that was a lost weekend.',
    name: 'Elena Sorvik', role: 'Backend Lead', company: 'Parcelry',
    pixels: 'bbppwwbb bpwwppwb pwwoowwp pwooggwp wwggoowb bpwwwwpb bbwppwbb pbbwwbbp',
  },
  {
    before: 'Setup took one coffee break. By lunch ',
    highlight: 'we had fixed a bug customers had hit for months,',
    after: ' and nobody had ever reported it to us.',
    name: 'Jonah Adeyemi', role: 'Founding Engineer', company: 'Loomstack',
    pixels: 'oowwggoo owppwwgo wppoopww wpoggopw ggwoowgg owwppwwo oowwwwoo goowwoog',
  },
]

export function Testimonials() {
  const swipeStart = useRef<number | null>(null)
  const [active, setActive] = useState(0)

  function goTo(index: number) {
    setActive((index + quotes.length) % quotes.length)
  }

  return (
    <section className="testimonials" data-quote={active + 1}>
      {/* The five blurred lights behind the card. They drift a little with every quote. */}
      <div className="quote-glows" aria-hidden="true"><i /><i /><i /><i /><i /></div>

      <div className="container">
        <SectionHeading
          label="WHAT TEAMS ARE SAYING"
          title="Teams don't just use it."
          subtitle="They notice the difference"
          text="A few words from engineers who used to dread on-call before switching to Traceframe."
        />
      </div>

      {/* The card stays still. All quotes are stacked inside it and only the active one shows.
          The fade itself is in Testimonials.css. */}
      <ul
        className="quotes edge"
        aria-label="Customer quotes"
        aria-live="polite"
        onPointerDown={(event) => {
          // Swiping is for touch only, so a mouse can still select the text.
          swipeStart.current = event.pointerType === 'mouse' ? null : event.clientX
        }}
        onPointerUp={(event) => {
          if (swipeStart.current === null) return
          const distance = event.clientX - swipeStart.current
          swipeStart.current = null
          if (Math.abs(distance) > 40) goTo(active + (distance < 0 ? 1 : -1))
        }}
        onPointerCancel={() => { swipeStart.current = null }}
      >
        {quotes.map((quote, index) => (
          <li key={index} data-active={index === active}>
            <figure className="quote">
              <blockquote>
                "{quote.before}<strong>{quote.highlight}</strong>{quote.after}"
              </blockquote>
              <figcaption>
                <PixelAvatar pixels={quote.pixels} />
                <div>
                  <p>{quote.name}</p>
                  <p className="quote-role">{quote.role} &nbsp;•&nbsp; {quote.company}</p>
                </div>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <div className="quote-controls">
        <div className="quote-dots" aria-hidden="true">
          {quotes.map((_, index) => <i key={index} data-active={index === active} />)}
        </div>
        <button aria-label="Previous quote" onClick={() => goTo(active - 1)}>
          <HugeiconsIcon icon={ArrowLeft01Icon} size={24} />
        </button>
        <button aria-label="Next quote" onClick={() => goTo(active + 1)}>
          <HugeiconsIcon icon={ArrowRight01Icon} size={24} />
        </button>
      </div>
    </section>
  )
}
