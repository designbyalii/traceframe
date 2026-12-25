import { Button } from '../components/Button'
import { Logo } from '../components/Logo'
import './CallToAction.css'

// A block of random-looking characters for the texture at both sides of the card.
// It is worked out once with a fixed formula, so it looks the same on every visit.
const alphabet = 'EURQVSBXKHNCGTPLADZ0+=#&%.-   '
const texture = Array.from({ length: 27 }, (_, row) =>
  Array.from({ length: 118 }, (_, column) => {
    const noise = Math.abs(Math.sin(row * 127.1 + column * 311.7) * 43758.5) % 1
    const gap = Math.sin(row * 0.55 + column * 0.13) + Math.sin(column * 0.31 - row * 0.4) < -0.1
    return gap ? ' ' : alphabet[Math.floor(noise * alphabet.length)]
  }).join(''),
).join('\n')

export function CallToAction() {
  return (
    <section className="cta">
      <div className="cta-card container">
        <pre className="cta-texture" aria-hidden="true">{texture}</pre>
        <span className="cta-logo"><Logo size={30} /></span>
        <h2>Start catching errors in 5 minutes</h2>
        <p>No credit card. No sales call. Just install and go.</p>
        <div className="cta-actions">
          <Button href="#pricing">Start for free</Button>
          <Button href="#how-it-works" variant="text">View docs</Button>
        </div>
      </div>
    </section>
  )
}
