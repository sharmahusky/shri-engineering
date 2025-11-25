import { footerNavigation, companyInfo } from '../../data';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface-dark text-text-dark border-t border-border-dark">
      <div className="container-responsive section-container-padding">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div>
            <div className="flex items-center space-x-3">
              <span className="material-icons-outlined text-primary-400 text-3xl">precision_manufacturing</span>
              <div>
                <p className="font-display text-xl font-bold text-white">{companyInfo.name}</p>
                <p className="text-sm text-subtext-dark">{companyInfo.tagline}</p>
              </div>
            </div>
            <p className="mt-4 text-subtext-dark">
              {companyInfo.description}
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold text-lg text-white">Quick Links</h4>
            <ul className="mt-4 space-y-2 text-subtext-dark">
              {footerNavigation.quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.path} className="hover:text-primary-300 transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-lg text-white">Expertise</h4>
            <ul className="mt-4 space-y-2 text-subtext-dark">
              {footerNavigation.expertise.map((link) => (
                <li key={link.label}>
                  <a href={link.path} className="hover:text-primary-300 transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-lg text-white">Contact</h4>
            <ul className="mt-4 space-y-3 text-subtext-dark">
              <li className="flex items-start space-x-3">
                <span className="material-icons-outlined text-primary-400 mt-1">email</span>
                <a href={`mailto:${companyInfo.contact.email}`} className="hover:text-primary-300 transition-colors">
                  {companyInfo.contact.email}
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <span className="material-icons-outlined text-primary-400 mt-1">call</span>
                <a href={`tel:${companyInfo.contact.phone}`} className="hover:text-primary-300 transition-colors">
                  {companyInfo.contact.phone}
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <span className="material-icons-outlined text-primary-400 mt-1">location_on</span>
                <p>{companyInfo.address.full}</p>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-lg text-white">Follow Us</h4>
            <ul className="mt-4 space-y-2 text-subtext-dark">
              {footerNavigation.follow.map((item) => (
                <li key={item.label}>
                  <a href={item.path} className="hover:text-primary-300 transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-border-dark pt-6 flex flex-col items-center text-center text-subtext-dark space-y-3">
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            {footerNavigation.legal.map((item) => (
              <a key={item.label} href={item.path} className="hover:text-primary-300 transition-colors">
                {item.label}
              </a>
            ))}
          </div>
          <p className="text-sm">{companyInfo.contact.gst}</p>
          <p className="text-sm">© {currentYear} {companyInfo.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
