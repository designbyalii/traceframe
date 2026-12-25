import { BrandTile, type Brand } from './BrandTile'
import './ServiceCard.css'

type ServiceCardProps = {
  brand: Brand
  name: string
  detail: string
  status: string
  tone: 'red' | 'orange' | 'yellow' | 'green'
}

// Used by both the Alerting and the Integrations tabs.
export function ServiceCard({ brand, name, detail, status, tone }: ServiceCardProps) {
  return (
    <div className={`service-card edge mono service-${tone}`}>
      <BrandTile brand={brand} />
      <div>
        <p>
          {name}
          <span className="service-status">{status}</span>
        </p>
        <p className="service-detail">{detail}</p>
      </div>
    </div>
  )
}
