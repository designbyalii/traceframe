import { Tick02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { Button } from '../components/Button'
import { SectionHeading } from '../components/SectionHeading'
import './Pricing.css'

const plans = [
  {
    name: 'Free Plan', price: '$0', period: '/month',  popular: true,
    text: 'For side projects and small teams getting started.',
    features: ['Up to 5,000 events/month', '1 project', '7-day error retention', 'Community support'],
    action: 'Start free plan',
  },
  {
    name: 'Team Plan', price: '$49', period: '/month',
    text: 'For teams shipping in production, every day.',
    features: ['Up to 100,000 events/month', 'Unlimited projects', '90-day error retention', 'Slack, PagerDuty, GitHub, Linear integrations'],
    action: 'Start free trial',
  },
  {
    name: 'Enterprise Plan', price: 'Custom',
    text: 'For organizations that need scale, security, and support.',
    features: ['Unlimited events (custom volume pricing)', '1-year error retention', 'SSO and SAML', 'Dedicated support and SLA', 'Self-hosting option', 'Custom data residency'],
    action: 'Contact sales',
  },
]

export function Pricing() {
  return (
    <section className="pricing" id="pricing">
      <div className="container">
        <SectionHeading
          label="PRICING"
          title="Simple pricing."
          subtitle="No sales call required."
          text="Start free. Upgrade when your team actually needs to — not before."
        />

        <div className="plans">
          {plans.map((plan) => (
            <article key={plan.name} className={plan.popular ? 'plan plan-popular' : 'plan'}>
              <div className="plan-name">
                <h3>{plan.name}</h3>
                {plan.popular && <span className="mono">MOST POPULAR</span>}
              </div>
              <p className="plan-price">
                {plan.price}
                {plan.period && <span>{plan.period}</span>}
              </p>
              <p className="plan-text">{plan.text}</p>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <HugeiconsIcon icon={Tick02Icon} size={16} />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button href="#top" variant={plan.popular ? 'primary' : 'secondary'}>{plan.action}</Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
