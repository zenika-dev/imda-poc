import { cva, type VariantProps } from 'class-variance-authority'
import { Container } from './Container'

const section = cva('w-full', {
  variants: {
    tone: {
      default: 'bg-background text-text',
      surface: 'bg-surface text-text',
      alt: 'bg-surface-alt text-text',
      primary: 'bg-primary text-primary-contrast',
    },
    pad: {
      md: 'py-12',
      lg: 'py-20',
      xl: 'py-28',
    },
  },
  defaultVariants: { tone: 'default', pad: 'lg' },
})

type SectionProps = VariantProps<typeof section> & {
  children: React.ReactNode
  className?: string
}

export function Section({ children, tone, pad, className = '' }: SectionProps) {
  return (
    <section className={section({ tone, pad })}>
      <Container className={className}>{children}</Container>
    </section>
  )
}
