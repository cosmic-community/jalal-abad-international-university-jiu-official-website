import Link from 'next/link'

export default function CTASection() {
  return (
    <section className="py-16 bg-primary-600">
      <div className="container">
        <div className="text-center text-white">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
            Join thousands of successful graduates who chose JIU for their higher education. 
            Take the first step towards your global career today.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/apply" 
              className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200"
            >
              Apply Now
            </Link>
            <Link 
              href="/contact" 
              className="bg-white/20 hover:bg-white/30 text-white border border-white/50 px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200 backdrop-blur-sm"
            >
              Get Information
            </Link>
          </div>

          <div className="mt-8 text-sm opacity-75">
            <p>Need help with your application? Contact our admissions team</p>
            <p>Email: admissions@jiu.edu.kg | Phone: +996 (3722) 5-XX-XX</p>
          </div>
        </div>
      </div>
    </section>
  )
}