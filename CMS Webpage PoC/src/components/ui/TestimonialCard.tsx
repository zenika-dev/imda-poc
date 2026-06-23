import { assetUrl } from '../../lib/assets'
import type { Testimonial } from '../../lib/types'

interface TestimonialCardProps {
  testimonial: Testimonial
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const avatarSrc = assetUrl(testimonial.avatar, { width: 80, height: 80, fit: 'cover' })

  return (
    <div className="bg-surface p-8 flex flex-col gap-4">
      {/* Stars */}
      {testimonial.rating && (
        <div className="flex gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <svg
              key={i}
              className={`w-4 h-4 ${i < testimonial.rating! ? 'text-accent' : 'text-surface-dark'}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
      )}

      <p className="text-primary/80 italic leading-relaxed">"{testimonial.quote}"</p>

      <div className="flex items-center gap-3 mt-auto">
        {avatarSrc ? (
          <img
            src={avatarSrc}
            alt={testimonial.author_name}
            className="w-10 h-10 rounded-full object-cover"
          />
        ) : (
          <div className="w-10 h-10 rounded-full bg-surface-dark flex items-center justify-center text-muted font-medium text-sm">
            {testimonial.author_name.charAt(0)}
          </div>
        )}
        <div>
          <p className="font-medium text-primary text-sm">{testimonial.author_name}</p>
          {testimonial.author_role && (
            <p className="text-xs text-muted">{testimonial.author_role}</p>
          )}
        </div>
      </div>
    </div>
  )
}
