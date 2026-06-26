import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useGlobals } from '../../hooks/useGlobals'
import { useNavigation } from '../../hooks/useNavigation'
import { assetUrl } from '../../lib/assets'
import { Container } from '../ui/Container'
import type { NavItem } from '../../lib/types'

function NavLink({
  url,
  children,
  className,
  onClick,
}: {
  url: string
  children: React.ReactNode
  className?: string
  onClick?: () => void
}) {
  return url.startsWith('/') ? (
    <Link to={url} onClick={onClick} className={className}>
      {children}
    </Link>
  ) : (
    <a href={url} onClick={onClick} className={className}>
      {children}
    </a>
  )
}

function ChildCard({ child, onClick }: { child: NavItem; onClick: () => void }) {
  const imgSrc = child.image ? assetUrl(child.image, { width: 130, height: 85 }) : null
  return (
    <NavLink
      url={child.url}
      onClick={onClick}
      className="group flex items-start gap-4 rounded-base py-4 px-5 transition-colors hover:bg-surface-alt"
    >
      {imgSrc && (
        <img src={imgSrc} alt={child.label} className="h-[85px] w-[130px] shrink-0 rounded object-cover" />
      )}
      <div>
        <p className="font-medium text-text transition-colors group-hover:text-primary">{child.label}</p>
        {child.description && (
          <p className="mt-1 text-sm leading-relaxed text-text-muted">{child.description}</p>
        )}
      </div>
    </NavLink>
  )
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null)
  const [mobileExpanded, setMobileExpanded] = useState<number | null>(null)
  const globals = useGlobals()
  const navItems = useNavigation()
  const logoSrc = assetUrl(globals?.logo, { height: 56 })
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveDropdown(null)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const closeAll = () => {
    setActiveDropdown(null)
    setMenuOpen(false)
    setMobileExpanded(null)
  }

  return (
    <header ref={headerRef} className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <Container>
        <div className="flex h-20 items-center justify-between">
          <Link to="/" className="flex items-center gap-2" onClick={closeAll}>
            {logoSrc ? (
              <img src={logoSrc} alt={globals?.site_name ?? 'Logo'} className="h-10 w-auto object-contain" />
            ) : (
              <span className="text-2xl font-semibold tracking-tight text-primary">
                {globals?.site_name ?? 'IMDA'}
              </span>
            )}
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => {
              const hasChildren = (item.children?.length ?? 0) > 0
              const isOpen = activeDropdown === item.id

              if (!hasChildren) {
                return (
                  <NavLink
                    key={item.id}
                    url={item.url}
                    onClick={closeAll}
                    className="text-sm font-medium text-text transition-colors hover:text-primary"
                  >
                    {item.label}
                  </NavLink>
                )
              }

              return (
                <button
                  key={item.id}
                  onClick={() => setActiveDropdown(isOpen ? null : item.id)}
                  className={`flex items-center gap-1 text-sm font-medium transition-colors ${
                    isOpen ? 'text-primary' : 'text-text hover:text-primary'
                  }`}
                >
                  {item.label}
                  <svg
                    className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              )
            })}
          </nav>

          {/* Mobile toggle */}
          <button
            className="p-2 text-text md:hidden"
            onClick={() => {
              setMenuOpen(!menuOpen)
              setActiveDropdown(null)
            }}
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

      {/* Desktop mega-menu panel */}
      {navItems.map((item) => {
        if (!item.children?.length || activeDropdown !== item.id) return null
        return (
          <div key={`dd-${item.id}`} className="border-t border-border bg-surface shadow-card">
            <Container>
              <div className="flex gap-16 py-10">
                <div className="hidden w-72 shrink-0 md:block">
                  <p className="text-base font-semibold text-text">{item.label}</p>
                  {item.description && (
                    <p className="mt-2 text-sm leading-relaxed text-text-muted">{item.description}</p>
                  )}
                </div>
                <div className="grid flex-1 grid-cols-2 gap-x-0 gap-y-0">
                  {item.children.map((child) => (
                    <li key={child.id} className="list-none px-4">
                      <ChildCard child={child} onClick={closeAll} />
                    </li>
                  ))}
                </div>
              </div>
            </Container>
          </div>
        )
      })}

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="flex flex-col border-t border-border bg-background md:hidden">
          {navItems.map((item) => {
            const hasChildren = (item.children?.length ?? 0) > 0
            const isExpanded = mobileExpanded === item.id

            return (
              <div key={item.id} className="border-b border-border last:border-0">
                {hasChildren ? (
                  <>
                    <button
                      onClick={() => setMobileExpanded(isExpanded ? null : item.id)}
                      className="flex w-full items-center justify-between px-6 py-4 text-sm font-medium text-text"
                    >
                      {item.label}
                      <svg
                        className={`h-4 w-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {isExpanded && (
                      <div className="flex flex-col bg-surface px-6 pb-4">
                        {item.children!.map((child) => (
                          <NavLink
                            key={child.id}
                            url={child.url}
                            onClick={closeAll}
                            className="py-3 text-sm text-text-muted hover:text-primary"
                          >
                            {child.label}
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <NavLink
                    url={item.url}
                    onClick={closeAll}
                    className="block px-6 py-4 text-sm font-medium text-text hover:text-primary"
                  >
                    {item.label}
                  </NavLink>
                )}
              </div>
            )
          })}
        </nav>
      )}
    </header>
  )
}
