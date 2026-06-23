import { usePage } from '../hooks/usePage'
import { BlockRenderer } from '../blocks/BlockRenderer'
import { Section } from '../components/ui/Section'

export default function Page({ slug }: { slug: string }) {
  const { page, loading, notFound } = usePage(slug)

  if (loading) {
    return (
      <Section pad="xl">
        <div className="mx-auto h-8 w-48 animate-pulse rounded-base bg-surface-alt" />
      </Section>
    )
  }

  if (notFound || !page) {
    return (
      <Section pad="xl" className="text-center">
        <h1 className="text-4xl font-semibold">Page not found</h1>
        <p className="mt-4 text-text-muted">No published page exists at this address.</p>
      </Section>
    )
  }

  return <BlockRenderer blocks={page.blocks} />
}
