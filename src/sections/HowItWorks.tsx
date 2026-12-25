import { useEffect, useRef, useState } from 'react'
import { AlertCircleIcon, Cancel01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { BrandTile } from '../components/BrandTile'
import { Button } from '../components/Button'
import { IssueMeta } from '../components/IssueMeta'
import './HowItWorks.css'

const backgroundCode = `import * as Traceframe from '@traceframe/node';

Traceframe.init({
  dsn: 'https://a1b2c3d4@ingest.traceframe.io/42891',
  environment: 'production',
  release: 'checkout-service@2.4.1',
  tracesSampleRate: 1.0,
});

app.use(Traceframe.Handlers.requestHandler());

try {
  await processPayment(orderId);
} catch (err) {
  Traceframe.captureException(err, {
    tags: { module: 'checkout' },
  });
}`

const alertDetails = [
  ['Channel label:', '#eng-alerts'],
  ['Alert source:', 'Traceframe'],
  ['Alert title:', "Cannot read property 'user'"],
  ['Alert subtext:', 'checkout.js:142'],
  ['Users affected:', '12 users'],
  ['Channel label:', '#eng-alerts'],
  ['Channel label:', '#eng-alerts'],
]

function AddCode() {
  return (
    <div className="popup popup-code edge mono">
      <div className="popup-head">
        Add this code?
        <HugeiconsIcon icon={Cancel01Icon} size={24} />
      </div>
      <pre className="popup-snippet">{`const app = express();
+ Traceframe.init({ dsn: 'https://...' });
  app.listen(3000);`}</pre>
      <div className="popup-foot">
        <p>Traceframe will start capturing errors as soon as this is added</p>
        <div className="popup-actions">
          <span className="button button-primary">Add code</span>
          <span className="button button-secondary">Dismiss</span>
        </div>
      </div>
    </div>
  )
}

function ErrorDetected() {
  return (
    <div className="popup popup-error edge mono">
      <div className="popup-head">
        <p className="popup-alert">ERROR DETECTED</p>
        <p>12 SIMILAR EVENTS GROUPED</p>
      </div>
      <pre className="popup-trace">{`at processPayment (checkout.js:142)
at async /routes/checkout.js:34
at Layer.handle [as handle_request]`}</pre>
      <div className="popup-issue">
        <span className="issue-icon issue-red">
          <HugeiconsIcon icon={AlertCircleIcon} size={24} />
        </span>
        <div>
          <p>Type error cannot read</p>
          <p className="popup-file">checkout.js:142</p>
        </div>
        <IssueMeta users="12 users" time="2m ago" />
      </div>
    </div>
  )
}

function SlackAlert() {
  return (
    <div className="popup popup-slack edge mono">
      <div className="popup-slack-head">
        <BrandTile brand="slack" />
        <div>
          <p>Slack alert</p>
          <p className="popup-file">12 messages</p>
        </div>
        <span>Just now</span>
      </div>
      <ul>
        {alertDetails.map(([label, value], index) => (
          <li key={index}>
            {label} <span>{value}</span>
          </li>
        ))}
      </ul>
      <div className="popup-actions">
        <span className="button button-primary">Assign to me</span>
        <span className="button button-secondary">View issue</span>
      </div>
    </div>
  )
}

const steps = [
  {
    name: 'Instrument',
    title: 'Add one line of code.',
    text: "Install the SDK for your language, initialize it, and you're done. Traceframe starts capturing errors immediately — no config files, no sampling setup.",
    picture: <AddCode />,
  },
  {
    name: 'Detect',
    title: 'We catch it before your users report it.',
    text: "Every error is captured with a full stack trace, the request that triggered it, and how many users it's affecting — then grouped so duplicates don't flood your team.",
    picture: <ErrorDetected />,
  },
  {
    name: 'Resolve',
    title: 'Get alerted. Fix it. Move on',
    text: 'Critical issues route straight to Slack or PagerDuty. Assign, track, and mark resolved — all without leaving the tool your team already uses.',
    picture: <SlackAlert />,
  },
]

export function HowItWorks() {
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  // Where the pinned part begins on the page, and how far you scroll while it is pinned.
  function measure() {
    const box = section.current!.getBoundingClientRect()
    const stageHeight = stage.current!.offsetHeight
    return {
      start: window.scrollY + box.top + stageHeight - window.innerHeight,
      distance: Math.max(box.height - stageHeight, 1),
    }
  }

  // On tablet and desktop the section is about three screens tall and its content sticks
  // in place. How far you have scrolled through it decides which step is showing.
  useEffect(() => {
    function update() {
      const { start, distance } = measure()
      const progress = Math.min(Math.max((window.scrollY - start) / distance, 0), 0.999)
      setActive(Math.floor(progress * steps.length))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  function goToStep(index: number) {
    const { start, distance } = measure()
    window.scrollTo({ top: start + (distance * (index + 0.5)) / steps.length })
  }

  return (
    <section className="how" id="how-it-works" ref={section}>
      <div className="how-stage" ref={stage}>
        <div className="how-layout container">
          <div className="how-intro">
            <div>
              <p className="mono section-label">How it works</p>
              <h2>From broken to fixed in three steps.</h2>
              <p className="muted">
                No agents to babysit. No dashboards to configure for hours. Just errors, caught.
              </p>
            </div>
            <Button href="#pricing">Try for yourself</Button>
          </div>

          <div className="how-bars">
            {steps.map((step, index) => (
              <button
                key={step.name}
                aria-label={`Step ${index + 1}: ${step.name}`}
                aria-current={index === active ? 'step' : undefined}
                onClick={() => goToStep(index)}
              />
            ))}
          </div>

          <ol className="how-steps">
            {steps.map((step, index) => (
              <li key={step.name} className="how-step" data-active={index === active}>
                <div className="how-glow" />
                <article className="how-card">
                  <p className="how-name">
                    <span className="mono">{index + 1}</span>
                    {step.name}
                  </p>
                  <h3>{step.title}</h3>
                  <p className="muted">{step.text}</p>
                  <div className="how-picture" aria-hidden="true">
                    <div className="how-window edge">
                      <pre className="mono">{backgroundCode}</pre>
                    </div>
                    {step.picture}
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
