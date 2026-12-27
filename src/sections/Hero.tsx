import type { CSSProperties } from 'react'
import { AlertCircleIcon, CloudAlertIcon, CreditCardNotAcceptIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { Button } from '../components/Button'
import { IssueMeta } from '../components/IssueMeta'
import { ScrambleCode } from '../components/ScrambleCode'
import './Hero.css'

const issues = [
  { title: 'Null reference in cart total', file: 'cart.js:56', users: '47 users', time: '9m ago', color: 'red', icon: AlertCircleIcon },
  { title: "TypeError: Cannot read property 'user'", file: 'checkout.js:142', users: '12 users', time: '2m ago', color: 'yellow', icon: CloudAlertIcon },
  { title: 'Payment webhook timeout', file: 'webhooks/stripe.ts:88', users: '65 users', time: '9 min.', color: 'blue', icon: CreditCardNotAcceptIcon },
]

// The code beside the card. Each block scrambles from one snippet to the next.
// Keep lines to 57 letters, the width set in Hero.css.
const setupCode = `import * as Traceframe from '@traceframe/node';

Traceframe.init({
  dsn: 'https://a1b2c3d4e5f6@ingest.traceframe.io/42891',
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0,
  release: 'checkout-service@2.4.1',
  integrations: [
    new Traceframe.Integrations.Http({ tracing: true }),
    new Traceframe.Integrations.Express({ app }),
  ],
});`

const captureCode = `app.post('/checkout', async (req, res, next) => {
  const span = Traceframe.startSpan({ name: 'payment' });

  try {
    const cart = await loadCart(req.session.cartId);
    const order = await processPayment(cart, req.user);
    res.status(201).json({ id: order.id, ok: true });
  } catch (err) {
    Traceframe.captureException(err, { user: req.user });
    next(err);
  } finally { span.end(); }
});`

const alertCode = `export const checkoutAlert = Traceframe.defineAlert({
  name: 'Checkout errors above normal',
  when: ({ issue }) => issue.usersAffected > 10,
  groupBy: ['release', 'environment', 'file'],
  notify: [
    slack({ channel: '#eng-alerts', mention: 'team' }),
    pagerduty({ service: 'checkout', urgency: 'high' }),
    linear({ team: 'Payments', label: 'live-bug' }),
  ],
  resolveAfter: '30m',
  owner: 'payments-team',
});`

const leftSnippets = [setupCode, captureCode, alertCode]
const rightSnippets = [setupCode, alertCode, captureCode]

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-art" aria-hidden="true">
        <div className="hero-glow" />
        <div className="dots" />
        <ScrambleCode className="hero-code hero-code-left" snippets={leftSnippets} delay={2200} />
        <ScrambleCode className="hero-code hero-code-right" snippets={rightSnippets} delay={4900} />

        <div className="hero-window edge">
          <div className="hero-window-bar">
            <i /><i /><i />
            <span>Live Issues</span>
          </div>
          {issues.map((issue, index) => (
            <div className="hero-issue" key={issue.title} style={{ '--i': index } as CSSProperties}>
              <span className={`issue-icon issue-${issue.color}`}>
                <HugeiconsIcon icon={issue.icon} size={20} />
              </span>
              <div>
                <p>{issue.title}</p>
                <p className="hero-issue-file">{issue.file}</p>
              </div>
              <IssueMeta users={issue.users} time={issue.time} />
            </div>
          ))}
        </div>
      </div>

      <div className="hero-copy container">
        <h1>
          <em>Errors</em> happen. Finding them shouldn't take all night.
        </h1>
        <p className="muted">
          Traceframe catches production errors the moment they happen with full stack traces and zero alert fatigue.
        </p>
        <div className="hero-actions">
          <Button href="#pricing">Start for free</Button>
          <Button href="#how-it-works" variant="text">View docs</Button>
        </div>
      </div>
    </section>
  )
}
