import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useGlobals } from '../../hooks/useGlobals'
import { useNavigation } from '../../hooks/useNavigation'
import { assetUrl } from '../../lib/assets'
import { Container } from '../ui/Container'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const globals = useGlobals()
  const navItems = useNavigation()
  const logoSrc = assetUrl(globals?.logo, { height: 56 })

  const isInternal = (url: string) => url.startsWith('/')

  const renderLink = (url: string, label: string, onClick?: () => void) =>
    isInternal(url) ? (
      <Link key={url} to={url} onClick={onClick} className="text-sm font-medium text-text transition-colors hover:text-primary">
        {label}
      </Link>
    ) : (
      <a key={url} href={url} onClick={onClick} className="text-sm font-medium text-text transition-colors hover:text-primary">
        {label}
      </a>
    )

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            {logoSrc ? (
              <img src={logoSrc} alt={globals?.site_name ?? 'Logo'} className="h-8 w-auto object-contain" />
            ) : (
              <span className="text-2xl font-semibold tracking-tight text-primary">{globals?.site_name ?? 'IMDA'}</span>
            )}
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => renderLink(item.url, item.label))}
          </nav>

          <button
            className="p-2 text-text md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </Container>

      {menuOpen && (
        <nav className="flex flex-col gap-4 border-t border-border bg-background px-6 py-4 md:hidden">
          {navItems.map((item) => renderLink(item.url, item.label, () => setMenuOpen(false)))}
        </nav>
      )}
    </header>
  )
}
