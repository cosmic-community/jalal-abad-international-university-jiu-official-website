import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute inset-0 bg-black/20" />
      
      {/* Background image */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=1920&h=1080&fit=crop&auto=format"
          alt="University campus"
          className="w-full h-full object-cover opacity-30"
          width="1920"
          height="1080"
        />
      </div>

      {/* Content */}
      <div className="relative container py-24 lg:py-32">
        <div className="max-w-4xl text-white">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 animate-fade-in">
            Welcome to
            <span className="block text-yellow-300">Jalal-abad International University</span>
          </h1>
          
          <p className="text-xl lg:text-2xl mb-8 text-gray-100 animate-slide-up">
            Your gateway to world-class education in medicine, engineering, business, and social sciences. 
            Join thousands of international students in our affordable, globally recognized programs.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-slide-up">
            <Link href="/apply" className="btn-primary bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-semibold px-8 py-4 text-lg">
              Apply Now
            </Link>
            <Link href="/programs" className="btn-secondary bg-white/20 hover:bg-white/30 text-white border-white/50 px-8 py-4 text-lg backdrop-blur-sm">
              Explore Programs
            </Link>
          </div>

          {/* Key highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-yellow-300">15,000+</div>
              <div className="text-sm">International Students</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-yellow-300">25+</div>
              <div className="text-sm">Academic Programs</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-yellow-300">98%</div>
              <div className="text-sm">Graduate Employment</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}