import { useState } from 'react'
import { Cancel01Icon, Menu01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { Button } from '../components/Button'
import { Logo } from '../components/Logo'
import './Header.css'

// Docs, Changelog and Sign In have no page of their own yet, so they stay on this page.
const links = [
  { label: 'Product', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Docs', href: '#how-it-works' },
  { label: 'Changelog', href: '#top' },
]

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header container">
      <a className="site-logo" href="#top">
        <Logo />
        Traceframe
      </a>

      <button
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="site-menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen(!open)}
      >
        <HugeiconsIcon icon={open ? Cancel01Icon : Menu01Icon} size={24} />
      </button>

      <div id="site-menu" className="site-menu" data-open={open} onClick={() => setOpen(false)}>
        <nav aria-label="Main">
          {links.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="site-actions">
          <a href="#top">Sign In</a>
          <Button href="#pricing">Start for free</Button>
        </div>
      </div>
    </header>
  )
}
