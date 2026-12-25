import { Logo } from '../components/Logo'
import './Footer.css'

// Only Features and Pricing exist on this page. The rest return to the top until you add pages.
const columns = [
  { title: 'Product', links: ['Features', 'Pricing', 'Changelog', 'Docs'] },
  { title: 'Company', links: ['About', 'Careers', 'Blog'] },
  { title: 'Connect', links: ['Status', 'Twitter/X', 'Github', 'Discord'] },
  { title: 'Legal', links: ['Privacy Policy', 'Terms of service', 'Security'] },
]

const targets: Record<string, string> = { Features: '#features', Pricing: '#pricing', Docs: '#how-it-works' }

export function Footer() {
  return (
    <footer className="site-footer container">
      <div className="footer-brand">
        <Logo size={64} />
        <div>
          <p>© 2026 Traceframe, Inc.</p>
          <p className="muted">Built for teams who ship fast.</p>
        </div>
      </div>
      <nav aria-label="Footer">
        {columns.map((column) => (
          <div key={column.title}>
            <h2>{column.title}</h2>
            <ul>
              {column.links.map((link) => (
                <li key={link}><a href={targets[link] ?? '#top'}>{link}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </footer>
  )
}
