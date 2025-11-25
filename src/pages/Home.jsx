import { Button } from '../components'
import { companyInfo, productCategories, productHighlights, aboutUs } from '../data'

const Home = () => {
  return (
    <div className="bg-background-light text-text-light">
      {/* Hero Section */}
      <section id="home" className="relative overflow-hidden pt-24 md:pt-32">
        <div className="absolute inset-0">
          <img
            src={companyInfo.hero.backgroundImage}
            alt="Industrial filtration systems by Shri Engineering"
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-secondary-900/80" />
        </div>
        <div className="relative container-responsive pb-24 text-white">
          <p className="uppercase tracking-[0.35em] text-accent-200 text-sm">
            {companyInfo.hero.welcomeText}
          </p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mt-6">
            {companyInfo.hero.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg md:text-xl text-slate-200">
            {companyInfo.hero.subtitle}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="#products">
              View Products
            </Button>
            <Button href="#contact" variant="secondary" className="text-secondary-800">
              Talk to Engineering
            </Button>
          </div>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
            {companyInfo.stats.map((stat) => (
              <div key={stat.label} className="bg-white/10 backdrop-blur rounded-xl p-4 border border-white/20">
                <p className="text-3xl font-bold">{stat.value}</p>
                <p className="text-sm text-white/80">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding">
        <div className="container-responsive grid gap-10 lg:grid-cols-2">
          <div>
            <p className="text-primary-500 font-semibold uppercase tracking-wide">About Shri Engineering</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold mt-4">
              {aboutUs.tagline}
            </h2>
            <p className="mt-6 text-secondary-600 leading-relaxed">
              {aboutUs.description}
            </p>
            <div className="mt-6 space-y-3">
              <div className="flex items-start space-x-3">
                <span className="material-icons-outlined text-primary-500 mt-1">location_on</span>
                <p className="text-secondary-600">{aboutUs.legacy.location}</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="material-icons-outlined text-primary-500 mt-1">precision_manufacturing</span>
                <p className="text-secondary-600">{aboutUs.legacy.expertise}</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="material-icons-outlined text-primary-500 mt-1">verified</span>
                <p className="text-secondary-600">{aboutUs.legacy.certification}</p>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {aboutUs.values.map((value) => (
                <span key={value} className="inline-flex items-center rounded-full border border-border-light px-4 py-2 text-sm text-secondary-600">
                  {value}
                </span>
              ))}
            </div>
          </div>
          <div className="bg-surface-light rounded-3xl p-6 shadow-card border border-border-light">
            <h3 className="font-display text-2xl font-bold mb-4">Why teams choose us</h3>
            <div className="space-y-6">
              {companyInfo.differentiators.map((item) => (
                <div key={item.id} className="flex items-start space-x-4">
                  <span className="material-icons-outlined text-primary-500 text-3xl">
                    {item.icon}
                  </span>
                  <div>
                    <h4 className="text-lg font-semibold text-secondary-800">{item.title}</h4>
                    <ul className="mt-3 list-disc pl-5 text-secondary-600 space-y-1">
                      {item.highlights.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 p-5 rounded-2xl bg-primary-50 border border-primary-100">
              <p className="text-secondary-700 italic">“{aboutUs.testimonial.quote}”</p>
              <p className="mt-4 font-semibold text-secondary-800">{aboutUs.testimonial.author}</p>
              <p className="text-secondary-500 text-sm">{aboutUs.testimonial.company}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="section-padding bg-surface-light">
        <div className="container-responsive">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-primary-500 font-semibold uppercase tracking-wide">Product Categories</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold mt-4">
              Engineered filtration, storage & process solutions
            </h2>
            <p className="mt-4 text-secondary-600">
              Expertly crafted stainless-steel systems that keep your lines running reliably across critical industries.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {productCategories.map((category) => (
              <div
                key={category.id}
                className="rounded-2xl border border-border-light bg-white p-6 text-center shadow-card hover:-translate-y-2 transition-all duration-300"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-50 text-primary-500">
                  <span className="material-icons-outlined text-3xl">{category.icon}</span>
                </div>
                <h3 className="mt-6 text-xl font-display font-bold text-secondary-800">
                  {category.name}
                </h3>
                <p className="mt-3 text-secondary-600 leading-relaxed">
                  {category.description}
                </p>
                <p className="mt-4 text-sm text-secondary-500">{category.highlight}</p>
                <a className="mt-6 inline-flex items-center text-primary-500 font-semibold hover:underline" href="#contact">
                  Learn More
                  <span className="material-icons text-base ml-1">arrow_forward</span>
                </a>
              </div>
            ))}
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {productHighlights.map((item) => (
              <div key={item.id} className="rounded-2xl border border-border-light bg-white p-6">
                <h4 className="text-lg font-semibold text-secondary-800">{item.title}</h4>
                <p className="mt-3 text-secondary-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section id="clients" className="section-padding bg-background-light">
        <div className="container-responsive text-center">
          <p className="text-primary-500 font-semibold uppercase tracking-wide">Trusted By</p>
          <h2 className="font-display text-3xl font-bold mt-4">Process plants that demand reliability</h2>
          <p className="mt-4 text-secondary-600 max-w-2xl mx-auto">
            We partner with utilities, project consultants and OEMs to deliver filtration packages that meet stringent quality, safety and documentation requirements.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {companyInfo.clients.map((client) => (
              <div key={client} className="rounded-full border border-border-light bg-white px-6 py-3 text-secondary-600 shadow-sm">
                {client}
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}

export default Home

