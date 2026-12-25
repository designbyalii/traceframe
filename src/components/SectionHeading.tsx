import './SectionHeading.css'

type SectionHeadingProps = {
  label: string
  title: string
  subtitle: string
  text: string
}

// The label, two-tone title and side note used by Features, Testimonials and Pricing.
export function SectionHeading({ label, title, subtitle, text }: SectionHeadingProps) {
  return (
    <header className="section-heading">
      <div>
        <p className="mono section-label">{label}</p>
        <h2>
          {title}
          <span>{subtitle}</span>
        </h2>
      </div>
      <p className="muted">{text}</p>
    </header>
  )
}
