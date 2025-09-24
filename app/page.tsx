import { getPrograms, getNews, getTestimonials } from '@/lib/cosmic'
import Hero from '@/components/Hero'
import ProgramsSection from '@/components/ProgramsSection'
import NewsSection from '@/components/NewsSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import StatsSection from '@/components/StatsSection'
import CTASection from '@/components/CTASection'

export default async function Home() {
  const [programs, news, testimonials] = await Promise.all([
    getPrograms(),
    getNews(),
    getTestimonials(),
  ])

  return (
    <div className="space-y-16">
      <Hero />
      <StatsSection />
      <ProgramsSection programs={programs.slice(0, 6)} />
      <TestimonialsSection testimonials={testimonials.slice(0, 6)} />
      <NewsSection news={news.slice(0, 3)} />
      <CTASection />
    </div>
  )
}