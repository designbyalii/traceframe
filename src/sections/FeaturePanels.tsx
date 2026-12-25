import { InformationCircleIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { Logo } from '../components/Logo'
import { ServiceCard } from '../components/ServiceCard'
import type { Brand } from '../components/BrandTile'

/* ---------- Stack traces ---------- */

const brokenLine = 142
const firstLine = 133
const source = `
  const payment = await db.payments.create({
    orderId,
    chargeId: charge.id,
    amount: total,
    status: 'completed',
  });

  await sendConfirmationEmail(order, payment);
  const receipt = payment.user.email;
  return receipt;
}

module.exports = { processPayment };`
  .split('\n')

const notes = [
  'total is calculated in cents but Stripe expects a float here — currency mismatch risk.',
  'payment.user is undefined — the payment object never included user data.',
  'No check if cart is empty — an empty cart still reaches checkout.',
]

export function StackTracesPanel() {
  return (
    <>
      <div className="trace-notes">
        {notes.map((note) => (
          <p key={note} className="trace-note edge">
            <HugeiconsIcon icon={InformationCircleIcon} size={16} />
            {note}
          </p>
        ))}
      </div>
      <div className="trace-line" />
      <div className="trace-code mono">
        {source.map((line, index) => {
          const number = firstLine + index
          return (
            <div key={number} data-broken={number === brokenLine}>
              <span>{number}</span>
              <code>{line}</code>
            </div>
          )
        })}
      </div>
    </>
  )
}

/* ---------- Alerting ---------- */

export function AlertingPanel() {
  return (
    <div className="alert-cards">
      <ServiceCard brand="slack" name="Slack alert" detail="#eng-alerts" status="Critical Errors" tone="red" />
      <ServiceCard brand="pagerduty" name="Pager Duty" detail="Page on-call" status="Payment failures" tone="orange" />
      <ServiceCard brand="gmail" name="E-mail" detail="Weekly summary" status="Low-priority" tone="yellow" />
    </div>
  )
}

/* ---------- Performance ---------- */

const endpoints = [
  { path: '/api/checkout', latency: '842ms', status: '+180% vs last week', slow: true },
  { path: '/api/cart', latency: '120ms', status: 'normal' },
  { path: '/api/user/profile', latency: '95ms', status: 'normal' },
  { path: '/api/webhooks/stripe', latency: '210ms', status: 'normal' },
]

export function PerformancePanel() {
  return (
    <div className="perf">
      <div className="perf-chart edge">
        <svg viewBox="0 0 494 250" className="mono">
          <defs>
            <linearGradient id="latency" x2="0" y2="1">
              <stop stopColor="#2c4f95" />
              <stop offset="1" stopColor="#0d1830" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <path d="M88 178 L196 168 L274 50 L324 66 L348 118 L404 180 L470 196 L70 196 Z" fill="url(#latency)" />
          <path d="M70.5 24 V196.5 H468" fill="none" stroke="#8a8a8a" />
          <g fill="#8f8f8f">
            <text x="58" y="38" textAnchor="end">2sec</text>
            <text x="58" y="115" textAnchor="end">1sec</text>
            <text x="58" y="192" textAnchor="end">0</text>
            <text x="70" y="222">12pm</text>
            <text x="227" y="222">2pm (deploy)</text>
            <text x="450" y="222">4pm</text>
          </g>
          <g fill="#ffd600">
            <circle cx="274" cy="50" r="4" />
            <text x="274" y="38" textAnchor="middle">p95: 340ms → 2.1s</text>
          </g>
        </svg>
      </div>
      <div className="perf-table edge mono">
        <div className="perf-row perf-head">
          <span>Endpoint</span><span>Latency</span><span>Status</span>
        </div>
        {endpoints.map((endpoint) => (
          <div className="perf-row" key={endpoint.path}>
            <span>{endpoint.path}</span>
            <span>{endpoint.latency}</span>
            <span className={endpoint.slow ? 'perf-slow' : 'perf-ok'}>{endpoint.status}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------- Integrations ---------- */

type Integration = { brand: Brand; name: string; detail: string }

const integrations: Integration[][] = [
  [
    { brand: 'linear', name: 'Linear', detail: 'Sync tickets' },
    { brand: 'github', name: 'Github', detail: 'Auto-create issues' },
    { brand: 'trello', name: 'Trello', detail: 'Card sync' },
  ],
  [
    { brand: 'pagerduty', name: 'Pagerduty', detail: 'On-call rotation' },
    { brand: 'discord', name: 'Discord', detail: 'Team notifications' },
    { brand: 'asana', name: 'Asana', detail: 'Task sync' },
  ],
  [
    { brand: 'slack', name: 'Slack', detail: '#eng-alerts' },
    { brand: 'notion', name: 'Notion', detail: 'Incident docs' },
    { brand: 'teams', name: 'Microsoft Teams', detail: 'Channel alerts' },
  ],
]

export function IntegrationsPanel() {
  return (
    <div className="tree">
      <svg className="tree-lines" width="400" height="371" fill="none" stroke="#2f9e4f">
        <path d="M96 185.5H292M384 70.5H184a8 8 0 0 0-8 8V291.5a8 8 0 0 0 8 8H228" />
      </svg>
      <div className="tree-hub edge"><Logo /></div>
      {integrations.map((row, index) => (
        <div className="tree-row" key={index}>
          {row.map((item) => (
            <ServiceCard key={item.name} {...item} status="Connected" tone="green" />
          ))}
        </div>
      ))}
    </div>
  )
}
