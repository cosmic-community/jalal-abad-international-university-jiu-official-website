import { Testimonial } from '@/types'

interface TestimonialsSectionProps {
  testimonials: Testimonial[]
}

export default function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  if (!testimonials || testimonials.length === 0) {
    return (
      <section className="py-16 bg-white">
        <div className="container">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Student Success Stories</h2>
            <p className="text-gray-600">No testimonials available at the moment.</p>
          </div>
        </div>
      </section>
    )
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <svg
        key={index}
        className={`w-5 h-5 ${index < rating ? 'text-yellow-400' : 'text-gray-300'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path
          fillRule="evenodd"
          d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"
          clipRule="evenodd"
        />
      </svg>
    ))
  }

  return (
    <section className="py-16 bg-white">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Student Success Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from our graduates who have built successful careers worldwide
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="card">
              <div className="space-y-4">
                {/* Rating */}
                {testimonial.metadata?.rating && (
                  <div className="flex text-yellow-400">
                    {renderStars(testimonial.metadata.rating)}
                  </div>
                )}

                {/* Testimonial text */}
                <blockquote className="text-gray-600 italic">
                  "{testimonial.metadata?.testimonial_text || 'Amazing experience at JIU. The education quality and international environment prepared me well for my career.'}"
                </blockquote>

                {/* Student info */}
                <div className="flex items-center space-x-4 border-t pt-4">
                  {testimonial.metadata?.student_photo && (
                    <img 
                      src={`${testimonial.metadata.student_photo.imgix_url}?w=120&h=120&fit=crop&auto=format,compress`}
                      alt={testimonial.metadata?.student_name || 'Student'}
                      className="w-12 h-12 rounded-full object-cover"
                      width="48"
                      height="48"
                    />
                  )}
                  <div>
                    <div className="font-semibold text-gray-900">
                      {testimonial.metadata?.student_name || 'Anonymous Student'}
                    </div>
                    <div className="text-sm text-gray-500">
                      {testimonial.metadata?.program?.title && (
                        <>
                          {testimonial.metadata.program.title}
                          {testimonial.metadata?.graduation_year && ` - ${testimonial.metadata.graduation_year}`}
                        </>
                      )}
                    </div>
                    {testimonial.metadata?.nationality && (
                      <div className="text-sm text-gray-500">
                        {testimonial.metadata.nationality}
                      </div>
                    )}
                    {testimonial.metadata?.current_position && (
                      <div className="text-sm text-primary-600 font-medium">
                        {testimonial.metadata.current_position}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}