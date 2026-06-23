import { Section } from '../../components/ui/Section'
import type { BlockComponentProps, CardGridBlock } from '../../lib/types'

const colClass: Record<number, string> = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 lg:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
}

export function CardGrid({ item }: BlockComponentProps) {
  const data = item as CardGridBlock
  const cards = data.cards ?? []
  const cols = colClass[data.columns ?? 3] ?? colClass[3]

  return (
    <Section tone="surface">
      {(data.heading || data.subheading) && (
        <div className="mx-auto mb-12 max-w-2xl text-center">
          {data.heading && <h2 className="text-3xl font-semibold">{data.heading}</h2>}
          {data.subheading && <p className="mt-4 text-lg text-text-muted">{data.subheading}</p>}
        </div>
      )}
      <div className={`grid grid-cols-1 gap-6 ${cols}`}>
        {cards.map((card, i) => {
          const inner = (
            <>
              {card.icon && <div className="mb-4 text-3xl">{card.icon}</div>}
              {card.title && <h3 className="mb-2 text-lg font-semibold text-text">{card.title}</h3>}
              {card.text && <p className="text-text-muted">{card.text}</p>}
            </>
          )
          const base = 'block rounded-base border border-border bg-background p-6 shadow-card'
          return card.url ? (
            <a key={i} href={card.url} className={`${base} transition-transform hover:-translate-y-1`}>{inner}</a>
          ) : (
            <div key={i} className={base}>{inner}</div>
          )
        })}
      </div>
    </Section>
  )
}
