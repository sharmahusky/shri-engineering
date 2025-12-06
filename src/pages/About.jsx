import { Button } from '../components'
import { aboutUs, companyInfo } from '../data'

const About = () => {
  return (
    <div className="bg-background-light text-text-light pt-24 md:pt-32">
      {/* Hero Section */}
      <section className="container-responsive pb-12">
        <div className="max-w-4xl">
          <p className="text-primary-500 font-semibold uppercase tracking-wide">About Us</p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mt-3 md:mt-4 leading-tight">
            {aboutUs.tagline}
          </h1>
          <p className="mt-4 md:mt-6 text-base md:text-lg lg:text-xl text-secondary-600 leading-relaxed">
            {aboutUs.description}
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="section-padding">
        <div className="container-responsive grid gap-10 lg:grid-cols-2">
          <div>
            <p className="text-primary-500 font-semibold uppercase tracking-wide">About Shri Engineering</p>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold mt-3 md:mt-4">
              {aboutUs.tagline}
            </h2>
            <p className="mt-4 md:mt-6 text-secondary-600 leading-relaxed text-sm md:text-base">
              {aboutUs.description}
            </p>
            <div className="mt-4 md:mt-6 space-y-2 md:space-y-3">
              <div className="flex items-start space-x-2 md:space-x-3">
                <span className="material-icons-outlined text-primary-500 mt-0.5 md:mt-1 text-lg md:text-xl">location_on</span>
                <p className="text-secondary-600 text-sm md:text-base">{aboutUs.legacy.location}</p>
              </div>
              <div className="flex items-start space-x-2 md:space-x-3">
                <span className="material-icons-outlined text-primary-500 mt-0.5 md:mt-1 text-lg md:text-xl">precision_manufacturing</span>
                <p className="text-secondary-600 text-sm md:text-base">{aboutUs.legacy.expertise}</p>
              </div>
              <div className="flex items-start space-x-2 md:space-x-3">
                <span className="material-icons-outlined text-primary-500 mt-0.5 md:mt-1 text-lg md:text-xl">verified</span>
                <p className="text-secondary-600 text-sm md:text-base">{aboutUs.legacy.certification}</p>
              </div>
            </div>
            <div className="mt-6 md:mt-8 flex flex-wrap gap-2 md:gap-3">
              {aboutUs.values.map((value) => (
                <span key={value} className="inline-flex items-center rounded-full border border-border-light px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm text-secondary-600">
                  {value}
                </span>
              ))}
            </div>
          </div>
          <div className="bg-surface-light rounded-3xl p-6 shadow-card border border-border-light">
            <h3 className="font-display text-xl md:text-2xl font-bold mb-3 md:mb-4">Why teams choose us</h3>
            <div className="space-y-4 md:space-y-6">
              {companyInfo.differentiators.map((item) => (
                <div key={item.id} className="flex items-start space-x-3 md:space-x-4">
                  <span className="material-icons-outlined text-primary-500 text-2xl md:text-3xl flex-shrink-0">
                    {item.icon}
                  </span>
                  <div>
                    <h4 className="text-base md:text-lg font-semibold text-secondary-800">{item.title}</h4>
                    <ul className="mt-2 md:mt-3 list-disc pl-4 md:pl-5 text-secondary-600 space-y-1 text-sm md:text-base">
                      {item.highlights.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 p-5 rounded-2xl bg-primary-50 border border-primary-100">
              <p className="text-secondary-700 italic">"{aboutUs.testimonial.quote}"</p>
              <p className="mt-4 font-semibold text-secondary-800">{aboutUs.testimonial.author}</p>
              <p className="text-secondary-500 text-sm">{aboutUs.testimonial.company}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Commitments Section */}
      <section className="section-padding bg-surface-light">
        <div className="container-responsive">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-secondary-800">
              Our Commitment
            </h2>
            <p className="mt-4 text-secondary-600">
              We deliver excellence through every stage of your project lifecycle.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
            {aboutUs.commitments.map((commitment) => (
              <div key={commitment.title} className="bg-white rounded-2xl p-6 border border-border-light shadow-card">
                <span className="material-icons-outlined text-primary-500 text-4xl mb-4">
                  {commitment.icon}
                </span>
                <h4 className="font-semibold text-secondary-800 text-lg mb-2">{commitment.title}</h4>
                <p className="text-secondary-600 text-sm">{commitment.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding">
        <div className="container-responsive max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-secondary-800">
              Our Track Record
            </h2>
            <p className="mt-4 text-secondary-600">
              {aboutUs.experience}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-8 border border-border-light shadow-card text-center">
              <p className="text-4xl font-bold text-primary-500 mb-2">20+</p>
              <p className="text-secondary-600">{aboutUs.experience}</p>
            </div>
            <div className="bg-white rounded-2xl p-8 border border-border-light shadow-card text-center">
              <p className="text-4xl font-bold text-primary-500 mb-2">150+</p>
              <p className="text-secondary-600">{aboutUs.clientsServed}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="section-padding bg-surface-dark text-text-dark">
        <div className="container-responsive max-w-3xl">
          <div className="bg-white/5 backdrop-blur rounded-3xl p-8 md:p-12 border border-white/10">
            <span className="material-icons-outlined text-primary-300 text-5xl mb-4">format_quote</span>
            <p className="text-xl md:text-2xl text-white leading-relaxed italic">
              "{aboutUs.testimonial.quote}"
            </p>
            <div className="mt-8 pt-6 border-t border-white/10">
              <p className="font-semibold text-white text-lg">{aboutUs.testimonial.author}</p>
              <p className="text-subtext-dark mt-1">{aboutUs.testimonial.company}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-surface-light">
        <div className="container-responsive text-center max-w-3xl">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-secondary-800">
            Ready to discuss your project?
          </h2>
          <p className="mt-4 text-secondary-600">
            Let's explore how our engineering expertise can solve your filtration challenges.
          </p>
          <div className="mt-8">
            <Button href="/contact">
              Get in Touch
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About

