import { useGlobals } from '../../hooks/useGlobals'
import { Container } from '../ui/Container'

export function Footer() {
  const globals = useGlobals()

  return (
    <footer className="mt-auto border-t border-border bg-surface-alt">
      <Container className="flex flex-col items-center justify-between gap-4 py-8 text-sm text-text-muted sm:flex-row">
        <span className="text-base font-semibold text-text">{globals?.site_name ?? 'IMDA'}</span>
        <span>{globals?.footer_text ?? `© ${new Date().getFullYear()} Info-communications Media Development Authority`}</span>
      </Container>
    </footer>
  )
}
