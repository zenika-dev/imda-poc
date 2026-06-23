import { useAboutPage } from '../hooks/useAboutPage'
import { useTeamMembers } from '../hooks/useTeamMembers'
import { assetUrl } from '../lib/assets'
import { Skeleton } from '../components/ui/Skeleton'
import { SectionHeader } from '../components/ui/SectionHeader'

export default function About() {
  const { data: about, loading: aboutLoading } = useAboutPage()
  const { data: team, loading: teamLoading } = useTeamMembers()

  const heroBg = assetUrl(about?.hero_image, { width: 1920, height: 600, fit: 'cover' })

  return (
    <main>
      {/* Hero Banner */}
      <section
        className="relative h-72 md:h-96 flex items-center justify-center bg-surface-dark overflow-hidden"
        style={heroBg ? { backgroundImage: `url(${heroBg})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined}
      >
        <div className="absolute inset-0 bg-primary/50" />
        <div className="relative text-center px-4">
          {aboutLoading ? (
            <Skeleton className="h-12 w-64 mx-auto" />
          ) : (
            <h1 className="font-heading text-5xl md:text-6xl text-white font-medium">
              {about?.hero_headline ?? 'About Us'}
            </h1>
          )}
        </div>
      </section>

      {/* Story & Mission */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {aboutLoading ? (
            <div className="space-y-8">
              <div className="space-y-3">
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-4/6" />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Story */}
              {(about?.story_headline || about?.story_text) && (
                <div>
                  {about.story_headline && (
                    <h2 className="font-heading text-3xl text-primary mb-4">{about.story_headline}</h2>
                  )}
                  {about.story_text && (
                    <div
                      className="prose prose-sm text-muted leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: about.story_text }}
                    />
                  )}
                </div>
              )}
              {/* Mission */}
              {(about?.mission_headline || about?.mission_text) && (
                <div>
                  {about.mission_headline && (
                    <h2 className="font-heading text-3xl text-primary mb-4">{about.mission_headline}</h2>
                  )}
                  {about.mission_text && (
                    <div
                      className="prose prose-sm text-muted leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: about.mission_text }}
                    />
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title={about?.team_title ?? 'Meet Our Team'} />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamLoading
              ? Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="text-center space-y-3">
                    <Skeleton className="aspect-square w-full max-w-[240px] mx-auto rounded" />
                    <Skeleton className="h-5 w-1/2 mx-auto" />
                    <Skeleton className="h-4 w-1/3 mx-auto" />
                  </div>
                ))
              : team.map((member) => {
                  const photoSrc = assetUrl(member.photo, { width: 400, height: 400, fit: 'cover' })
                  return (
                    <div key={member.id} className="text-center">
                      <div className="aspect-square overflow-hidden bg-surface-dark mb-4 max-w-[240px] mx-auto">
                        {photoSrc ? (
                          <img
                            src={photoSrc}
                            alt={member.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-surface-dark flex items-center justify-center text-muted text-3xl font-heading">
                            {member.name.charAt(0)}
                          </div>
                        )}
                      </div>
                      <h3 className="font-heading text-xl text-primary">{member.name}</h3>
                      {member.role && <p className="text-sm text-accent mt-1 uppercase tracking-widest">{member.role}</p>}
                      {member.bio && <p className="text-sm text-muted mt-2 leading-relaxed">{member.bio}</p>}
                    </div>
                  )
                })}
          </div>
        </div>
      </section>
    </main>
  )
}
