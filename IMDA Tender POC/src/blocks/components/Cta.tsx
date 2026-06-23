import { Button } from '../../components/ui/Button'
import { Section } from '../../components/ui/Section'
import type { BlockComponentProps, CtaBlock } from '../../lib/types'

export function Cta({ item }: BlockComponentProps) {
  const data = item as CtaBlock
  const button = data.button_label && (
    <Button to={data.button_url || '#'} variant="outline" size="lg" className="border-primary-contrast text-primary-contrast hover:bg-primary-contrast hover:text-primary">
      {data.button_label}
    </Button>
  )

  // Boxed: a contained card on a neutral band.
  if (data.variant === 'boxed') {
    return (
      <Section>
        <div className="rounded-base bg-primary p-10 text-center text-primary-contrast shadow-card md:p-16">
          {data.heading && <h2 className="text-3xl font-semibold">{data.heading}</h2>}
          {data.text && <p className="mx-auto mt-4 max-w-2xl text-primary-contrast/85">{data.text}</p>}
          {button && <div className="mt-8">{button}</div>}
        </div>
      </Section>
    )
  }

  // Banner: full-width primary band.
  return (
    <Section tone="primary" pad="lg" className="text-center">
      {data.heading && <h2 className="text-3xl font-semibold">{data.heading}</h2>}
      {data.text && <p className="mx-auto mt-4 max-w-2xl text-primary-contrast/85">{data.text}</p>}
      {button && <div className="mt-8">{button}</div>}
    </Section>
  )
}
