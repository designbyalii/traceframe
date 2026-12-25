import { useRef, useState } from 'react'
import { ArrowLeft01Icon, ArrowRight01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { PixelAvatar } from '../components/PixelAvatar'
import { SectionHeading } from '../components/SectionHeading'
import './Testimonials.css'

// The first quote is from the design. The other three are PLACEHOLDERS:
// the design shows four dots but only one quote. Replace them with your own copy.
const quotes = [
  {
    before: 'We replaced two tools with Traceframe and ',
    highlight: 'cut our mean time to resolution in half.',
    after: ' The stack traces alone saved us hours every week.',
    name: 'Priya Nair', role: 'Staff Engineer', company: 'Fenwick Labs',
    pixels: 'opwppwwp ppwggwpp gowwwwwp bwppopgo bwoopwwg ooowwggw oowoowoo oooppwpo',
  },
  {
    before: 'Placeholder quote. Say what changed for this team, then ',
    highlight: 'highlight the one result that matters.',
    after: ' Close with a small, specific detail.',
    name: 'Placeholder name', role: 'Role', company: 'Company',
    pixels: 'ggwwbbwg gwwbbwwg wwoobbww wooggoow bbggggbb bwwoowwb wwoooowg gwwbbwwg',
  },
  {
    before: 'Placeholder quote. Three lines is the longest that fits, so ',
    highlight: 'keep the key phrase short',
    after: ' and let the rest of the sentence support it.',
    name: 'Placeholder name', role: 'Role', company: 'Company',
    pixels: 'bbppwwbb bpwwppwb pwwoowwp pwooggwp wwggoowb bpwwwwpb bbwppwbb pbbwwbbp',
  },
  {
    before: 'Placeholder quote. This last one could cover on-call, ',
    highlight: 'because that is the pain you lead with',
    after: ' in the section title above.',
    name: 'Placeholder name', role: 'Role', company: 'Company',
    pixels: 'oowwggoo owppwwgo wppoopww wpoggopw ggwoowgg owwppwwo oowwwwoo goowwoog',
  },
]

export function Testimonials() {
  const track = useRef<HTMLUListElement>(null)
  const [active, setActive] = useState(0)

  function goTo(index: number) {
    const next = (index + quotes.length) % quotes.length
    const list = track.current!
    list.scrollTo({ left: next * list.clientWidth, behavior: 'smooth' })
  }

  return (
    <section className="testimonials">
      <div className="container">
        <SectionHeading
          label="WHAT TEAMS ARE SAYING"
          title="Teams don't just use it."
          subtitle="They notice the difference"
          text="A few words from engineers who used to dread on-call before switching to Traceframe."
        />
      </div>

      {/* A normal scrolling list, so swiping works on phones without extra code. */}
      <ul
        className="quotes"
        ref={track}
        tabIndex={0}
        aria-label="Customer quotes"
        onScroll={(event) => {
          const list = event.currentTarget
          setActive(Math.round(list.scrollLeft / list.clientWidth))
        }}
      >
        {quotes.map((quote, index) => (
          <li key={index}>
            <figure className="quote edge">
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
