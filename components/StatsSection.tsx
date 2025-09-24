export default function StatsSection() {
  const stats = [
    {
      number: '15,000+',
      label: 'International Students',
      description: 'Students from over 50 countries'
    },
    {
      number: '25+',
      label: 'Academic Programs',
      description: 'Undergraduate and graduate degrees'
    },
    {
      number: '500+',
      label: 'Expert Faculty',
      description: 'PhD holders and industry experts'
    },
    {
      number: '98%',
      label: 'Graduate Employment',
      description: 'Within 6 months of graduation'
    }
  ]

  return (
    <section className="py-16 bg-primary-50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            JIU by the Numbers
          </h2>
          <p className="text-xl text-gray-600">
            Excellence in education backed by impressive achievements
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="text-3xl lg:text-4xl font-bold text-primary-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-lg font-semibold text-gray-900 mb-2">
                  {stat.label}
                </div>
                <div className="text-sm text-gray-600">
                  {stat.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}