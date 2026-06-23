import { SectionHeader } from '../components/ui/SectionHeader'
import { TestimonialCard } from '../components/ui/TestimonialCard'
import { Skeleton } from '../components/ui/Skeleton'
import type { Testimonial } from '../lib/types'

interface TestimonialsSectionProps {
  title?: string
  testimonials: Testimonial[]
  loading: boolean
}

export function TestimonialsSection({ title, testimonials, loading }: TestimonialsSectionProps) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title={title ?? 'What Our Customers Say'} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="bg-surface p-8 space-y-3">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                  <Skeleton className="h-4 w-4/6" />
                  <div className="flex items-center gap-3 pt-2">
                    <Skeleton className="w-10 h-10 rounded-full" />
                    <div className="space-y-1 flex-1">
                      <Skeleton className="h-3 w-1/2" />
                      <Skeleton className="h-3 w-1/3" />
                    </div>
                  </div>
                </div>
              ))
            : testimonials.map((t) => (
                <TestimonialCard key={t.id} testimonial={t} />
              ))}
        </div>
      </div>
    </section>
  )
}
