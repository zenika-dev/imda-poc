import { Section } from '../../components/ui/Section'
import type { BlockComponentProps, RichTextBlock } from '../../lib/types'

export function RichText({ item }: BlockComponentProps) {
  const data = item as RichTextBlock
  const centered = data.align === 'center'

  return (
    <Section pad="md">
      <div className={`mx-auto max-w-3xl ${centered ? 'text-center' : ''}`}>
        {data.heading && <h2 className="mb-6 text-3xl font-semibold">{data.heading}</h2>}
        {data.body && (
          <div
            className="prose-like space-y-4 text-lg leading-relaxed text-text-muted [&_a]:text-primary [&_a]:underline [&_h3]:text-text [&_h3]:font-semibold"
            dangerouslySetInnerHTML={{ __html: data.body }}
          />
        )}
      </div>
    </Section>
  )
}
