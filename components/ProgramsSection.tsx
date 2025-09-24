import Link from 'next/link'
import { Program } from '@/types'

interface ProgramsSectionProps {
  programs: Program[]
}

export default function ProgramsSection({ programs }: ProgramsSectionProps) {
  if (!programs || programs.length === 0) {
    return (
      <section className="py-16 bg-white">
        <div className="container">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Academic Programs</h2>
            <p className="text-gray-600">No programs available at the moment.</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 bg-white">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Our Academic Programs
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover world-class education opportunities across medicine, engineering, business, and social sciences
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program) => (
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

                <h3 className="text-xl font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                  {program.title}
                </h3>

                <p className="text-gray-600 line-clamp-3">
                  {program.metadata?.description || 'Comprehensive program designed to provide excellent education and practical experience.'}
                </p>

                {program.metadata?.fees && (
                  <div className="text-sm text-gray-500">
                    <span className="font-medium">Fees: </span>
                    {program.metadata.fees.international ? 
                      `$${program.metadata.fees.international} (International)` :
                      'Contact for pricing'
                    }
                  </div>
                )}

                <Link 
                  href={`/programs/${program.slug}`}
                  className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
                >
                  Learn More
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/programs" className="btn-primary">
            View All Programs
          </Link>
        </div>
      </div>
    </section>
  )
}