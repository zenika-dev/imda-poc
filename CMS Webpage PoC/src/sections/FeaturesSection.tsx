import { SectionHeader } from '../components/ui/SectionHeader'
import { FeatureCard } from '../components/ui/FeatureCard'
import { Skeleton } from '../components/ui/Skeleton'
import type { Feature } from '../lib/types'

interface FeaturesSectionProps {
  title?: string
  features: Feature[]
  loading: boolean
}

export function FeaturesSection({ title, features, loading }: FeaturesSectionProps) {
  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title={title ?? 'Why Choose Us'} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="p-6 text-center space-y-3">
                  <Skeleton className="w-12 h-12 rounded-full mx-auto" />
                  <Skeleton className="h-5 w-2/3 mx-auto" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-4/5 mx-auto" />
                </div>
              ))
            : features.map((f) => (
                <FeatureCard key={f.id} icon={f.icon} title={f.title} description={f.description} />
              ))}
        </div>
      </div>
    </section>
  )
}
