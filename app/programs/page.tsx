import { getPrograms } from '@/lib/cosmic'
import { Program } from '@/types'

export const metadata = {
  title: 'Academic Programs - Jalal-abad International University',
  description: 'Explore our comprehensive range of academic programs including MBBS, engineering, business, and social sciences at JIU.',
}

export default async function ProgramsPage() {
  const programs = await getPrograms()

  return (
    <div className="py-16">
      <div className="container">
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Academic Programs
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our diverse range of internationally recognized programs designed to prepare you for global success
          </p>
        </div>

        {programs && programs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program: Program) => (
              <div key={program.id} className="card group">
                {program.metadata?.featured_image && (
                  <div className="mb-4 overflow-hidden rounded-lg">
                    <img 
                      src={`${program.metadata.featured_image.imgix_url}?w=600&h=300&fit=crop&auto=format,compress`}
                      alt={program.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      width="300"
                      height="150"
                    />
                  </div>
                )}
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm bg-primary-100 text-primary-600 px-3 py-1 rounded-full font-medium">
                      {program.metadata?.degree_type || 'Program'}
                    </span>
                    {program.metadata?.duration && (
                      <span className="text-sm text-gray-500">
                        {program.metadata.duration}
                      </span>
                    )}
                  </div>

                  <h2 className="text-xl font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                    {program.title}
                  </h2>

                  <p className="text-gray-600">
                    {program.metadata?.description || 'Comprehensive program designed to provide excellent education and practical experience.'}
                  </p>

                  {program.metadata?.fees && (
                    <div className="text-sm text-gray-500">
                      <span className="font-medium">International Fees: </span>
                      {program.metadata.fees.international ? 
                        `$${program.metadata.fees.international}` :
                        'Contact for pricing'
                      }
                    </div>
                  )}

                  <a 
                    href={`/programs/${program.slug}`}
                    className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
                  >
                    Learn More
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="bg-gray-100 rounded-lg p-8">
              <h2 className="text-2xl font-semibold text-gray-700 mb-4">Programs Coming Soon</h2>
              <p className="text-gray-600">
                We're currently updating our program listings. Please check back soon or contact our admissions office for current program information.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}