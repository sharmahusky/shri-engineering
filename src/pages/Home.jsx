import { Link } from 'react-router-dom'
import { companyInfo, productCategories } from '../data'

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
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mt-4 md:mt-6">
            {companyInfo.hero.title}
          </h1>
          <p className="mt-4 md:mt-6 max-w-3xl text-base md:text-lg lg:text-xl text-slate-200">
            {companyInfo.hero.subtitle}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/products"
              className="font-bold rounded-md transition duration-300 inline-block text-center bg-primary-500 text-white hover:bg-primary-600 py-3 px-8 text-base"
            >
              View Products
            </Link>
            <Link
              to="/contact"
              className="font-bold rounded-md transition duration-300 inline-block text-center bg-white text-secondary-800 hover:bg-primary-500 hover:text-white py-3 px-8 text-base"
            >
              Talk to Engineering
            </Link>
          </div>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {companyInfo.stats.map((stat) => (
              <div key={stat.label} className="bg-white/10 backdrop-blur rounded-xl p-4 md:p-6 border border-white/20">
                <p className="text-2xl md:text-3xl font-bold">{stat.value}</p>
                <p className="text-xs md:text-sm text-white/80 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Preview Section */}
      <section className="section-padding bg-surface-light">
        <div className="container-responsive">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-primary-500 font-semibold uppercase tracking-wide text-sm">Our Solutions</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold mt-4">
              Engineered filtration, storage & process solutions
            </h2>
            <p className="mt-4 text-secondary-600">
              Expertly crafted stainless-steel systems that keep your lines running reliably across critical industries.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {productCategories.slice(0, 4).map((category) => (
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
                <p className="mt-3 text-secondary-600 leading-relaxed text-sm">
                  {category.description}
                </p>
                <Link to="/products" className="mt-6 inline-flex items-center text-primary-500 font-semibold hover:underline text-sm">
                  View Products
                  <span className="material-icons text-base ml-1">arrow_forward</span>
                </Link>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              to="/products"
              className="font-bold rounded-md transition duration-300 inline-block text-center bg-primary-500 text-white hover:bg-primary-600 py-3 px-8 text-base"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section id="clients" className="section-padding bg-background-light">
        <div className="container-responsive text-center">
          <p className="text-primary-500 font-semibold uppercase tracking-wide text-sm">Trusted By</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold mt-3 md:mt-4">Process plants that demand reliability</h2>
          <p className="mt-3 md:mt-4 text-secondary-600 max-w-2xl mx-auto text-sm md:text-base">
            We partner with utilities, project consultants and OEMs to deliver filtration packages that meet stringent quality, safety and documentation requirements.
          </p>
          <div className="mt-8 md:mt-10 flex flex-wrap justify-center gap-3 md:gap-4">
            {companyInfo.clients.map((client) => (
              <div key={client} className="rounded-full border border-border-light bg-white px-4 md:px-6 py-2 md:py-3 text-secondary-600 shadow-sm text-xs md:text-sm">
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

