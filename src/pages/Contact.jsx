import { Button } from '../components'
import { companyInfo } from '../data'

const Contact = () => {
  return (
    <div className="bg-background-light text-text-light pt-24 md:pt-32">
      <section className="container-responsive">
        <div className="max-w-3xl">
          <p className="text-primary-500 font-semibold uppercase tracking-wide">Contact</p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-3 md:mt-4">
            Let's scope your next filtration project
          </h1>
          <p className="mt-3 md:mt-4 text-secondary-600 text-sm md:text-base">
            Share your flow-rate data, media properties or existing drawings and our engineering team will respond within 24 hours with sizing or a call back.
          </p>
        </div>
      </section>

      <section className="section-padding bg-surface-dark text-text-dark mt-10">
        <div className="container-responsive grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              Speak with Shri Engineering
            </h2>
            <p className="mt-3 md:mt-4 text-subtext-dark text-sm md:text-base">
              Email us documentation, call directly for urgent requirements or visit the fabrication facility for FAT and inspections.
            </p>
            <div className="mt-6 md:mt-8 space-y-3 md:space-y-4">
              <div className="flex items-start space-x-3 md:space-x-4">
                <span className="material-icons-outlined text-primary-300 text-lg md:text-xl flex-shrink-0">email</span>
                <a href={`mailto:${companyInfo.contact.email}`} className="text-white hover:text-primary-200 text-sm md:text-base break-all">
                  {companyInfo.contact.email}
                </a>
              </div>
              <div className="flex items-start space-x-3 md:space-x-4">
                <span className="material-icons-outlined text-primary-300 text-lg md:text-xl flex-shrink-0">call</span>
                <a href={`tel:${companyInfo.contact.phone}`} className="text-white hover:text-primary-200 text-sm md:text-base">
                  {companyInfo.contact.phone}
                </a>
              </div>
              <div className="flex items-start space-x-3 md:space-x-4">
                <span className="material-icons-outlined text-primary-300 text-lg md:text-xl flex-shrink-0">location_on</span>
                <p className="text-subtext-dark text-sm md:text-base">{companyInfo.address.full}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-3xl p-8 shadow-card">
            <h3 className="text-2xl font-display font-bold text-secondary-800">Share your requirements</h3>
            <form
              className="mt-6 space-y-4"
              name="contact"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
            >
              <input type="hidden" name="form-name" value="contact" />
              <p className="hidden">
                <label>
                  Don’t fill this out if you’re human:
                  <input name="bot-field" />
                </label>
              </p>
              <div>
                <label className="block text-sm font-medium text-secondary-700">Full Name</label>
                <input
                  type="text"
                  name="name"
                  className="mt-2 w-full rounded-lg border border-border-light px-4 py-3 focus:border-primary-500 focus:outline-none"
                  placeholder="Enter your name"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-700">Company</label>
                <input
                  type="text"
                  name="company"
                  className="mt-2 w-full rounded-lg border border-border-light px-4 py-3 focus:border-primary-500 focus:outline-none"
                  placeholder="Organization name"
                />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-secondary-700">Email</label>
                  <input
                    type="email"
                    name="email"
                    className="mt-2 w-full rounded-lg border border-border-light px-4 py-3 focus:border-primary-500 focus:outline-none"
                    placeholder="name@company.com"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-700">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    className="mt-2 w-full rounded-lg border border-border-light px-4 py-3 focus:border-primary-500 focus:outline-none"
                    placeholder="+91 123 456 7890"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-700">Requirement Details</label>
                <textarea
                  name="message"
                  rows={4}
                  className="mt-2 w-full rounded-lg border border-border-light px-4 py-3 focus:border-primary-500 focus:outline-none"
                  placeholder="Share flow rate, media, operating pressure or attachment links"
                  required
                />
              </div>
              <div className="pt-2">
                <Button type="submit" className="w-full">
                  Submit Enquiry
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact

