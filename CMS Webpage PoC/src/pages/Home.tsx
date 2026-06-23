import { useHomePage } from '../hooks/useHomePage'
import { useCategories } from '../hooks/useCategories'
import { useProducts } from '../hooks/useProducts'
import { useFeatures } from '../hooks/useFeatures'
import { useTestimonials } from '../hooks/useTestimonials'
import { HeroSection } from '../sections/HeroSection'
import { CollectionsSection } from '../sections/CollectionsSection'
import { FeaturedProductsSection } from '../sections/FeaturedProductsSection'
import { AboutTeaserSection } from '../sections/AboutTeaserSection'
import { FeaturesSection } from '../sections/FeaturesSection'
import { TestimonialsSection } from '../sections/TestimonialsSection'

export default function Home() {
  const { data: homePage, loading: homeLoading } = useHomePage()
  const { data: categories, loading: catsLoading } = useCategories()
  const { data: featuredProducts, loading: productsLoading } = useProducts({ featured: true })
  const { data: features, loading: featuresLoading } = useFeatures()
  const { data: testimonials, loading: testimonialsLoading } = useTestimonials()

  if (homeLoading) {
    return (
      <div className="flex-1 flex items-center justify-center py-32">
        <div className="animate-spin w-10 h-10 border-2 border-accent border-t-transparent rounded-full" />
      </div>
    )
  }

  if (!homePage) return null

  return (
    <main>
      <HeroSection data={homePage} />
      <CollectionsSection
        title={homePage.collections_title}
        subtitle={homePage.collections_subtitle}
        categories={categories}
        loading={catsLoading}
      />
      <FeaturedProductsSection
        title={homePage.featured_title}
        products={featuredProducts}
        loading={productsLoading}
      />
      <AboutTeaserSection data={homePage} />
      <FeaturesSection
        title={homePage.features_title}
        features={features}
        loading={featuresLoading}
      />
      <TestimonialsSection
        title={homePage.testimonials_title}
        testimonials={testimonials}
        loading={testimonialsLoading}
      />
    </main>
  )
}
