import Link from 'next/link'
import { NewsPost } from '@/types'

interface NewsSectionProps {
  news: NewsPost[]
}

export default function NewsSection({ news }: NewsSectionProps) {
  if (!news || news.length === 0) {
    return (
      <section className="py-16 bg-gray-50">
        <div className="container">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Latest News</h2>
            <p className="text-gray-600">No news available at the moment.</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Latest News & Updates
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay informed about university events, academic achievements, and campus developments
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map((post) => (
            <article key={post.id} className="card group">
              {post.metadata?.featured_image && (
                <div className="mb-4 overflow-hidden rounded-lg">
                  <img 
                    src={`${post.metadata.featured_image.imgix_url}?w=600&h=300&fit=crop&auto=format,compress`}
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    width="300"
                    height="150"
                  />
                </div>
              )}
              
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  {post.metadata?.category && (
                    <span className="bg-secondary-100 text-secondary-600 px-2 py-1 rounded-full font-medium capitalize">
                      {post.metadata.category}
                    </span>
                  )}
                  <time className="text-gray-500">
                    {new Date(post.metadata?.published_date || post.created_at).toLocaleDateString()}
                  </time>
                </div>

                <h3 className="text-xl font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                  {post.title}
                </h3>

                <p className="text-gray-600 line-clamp-3">
                  {post.metadata?.summary || 'Read more about this important university update and its impact on our academic community.'}
                </p>

                {post.metadata?.author && (
                  <div className="text-sm text-gray-500">
                    <span>By {post.metadata.author.title}</span>
                  </div>
                )}

                <Link 
                  href={`/news/${post.slug}`}
                  className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
                >
                  Read More
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/news" className="btn-primary">
            View All News
          </Link>
        </div>
      </div>
    </section>
  )
}