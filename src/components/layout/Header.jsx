import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { navigationItems, companyInfo } from '../../data';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const renderNavItem = (item, className = 'nav-link') => {
    if (item.type === 'anchor') {
      return (
        <a
          key={item.id}
          href={item.path}
          className={className}
          onClick={handleNavClick}
        >
          {item.label}
        </a>
      );
    }

    const activeClass = isActive(item.path) ? 'text-primary-500 font-semibold' : '';
    const combinedClassName = `${className} ${activeClass}`.trim();

    return (
      <Link
        key={item.id}
        to={item.path}
        className={combinedClassName}
        onClick={handleNavClick}
      >
        {item.label}
      </Link>
    );
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface-light/80 backdrop-blur-lg border-b border-border-light">
      <nav className="container-responsive flex items-center justify-between py-4">
        <Link to="/" className="flex items-center space-x-3">
          <span className="material-icons-outlined text-primary-500 text-3xl">
            precision_manufacturing
          </span>
          <div>
            <p className="font-display text-lg font-bold text-text-light">
              {companyInfo.name}
            </p>
            <p className="text-xs uppercase tracking-wide text-subtext-light">
              Filtration & Fabrication
            </p>
          </div>
        </Link>

        <div className="hidden md:flex items-center space-x-6">
          {navigationItems.map((item) => {
            if (item.isButton) {
              const activeButtonClass = isActive(item.path)
                ? 'bg-primary-600'
                : 'bg-primary-500 hover:bg-primary-600';
              return renderNavItem(
                item,
                `${activeButtonClass} text-white px-5 py-2.5 rounded-full font-medium transition-colors duration-200 shadow-sm`
              );
            }
            return renderNavItem(item);
          })}
        </div>

        <button
          className="md:hidden text-secondary-700 hover:text-primary-500 p-2 rounded-lg hover:bg-secondary-50 transition-colors duration-200"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          <span className="material-icons text-2xl">
            {isMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </nav>

      {isMenuOpen && (
        <div className="md:hidden bg-surface-light border-t border-border-light shadow-lg">
          <div className="container-responsive py-4 space-y-2">
            {navigationItems.map((item) => {
              if (item.isButton) {
                const activeButtonClass = isActive(item.path)
                  ? 'bg-primary-600'
                  : 'bg-primary-500';
                return renderNavItem(
                  item,
                  `block w-full rounded-full ${activeButtonClass} text-white text-center py-3 font-semibold`
                );
              }
              const activeMobileClass = isActive(item.path)
                ? 'bg-primary-50 text-primary-500'
                : 'text-secondary-700 hover:bg-primary-50 hover:text-primary-500';
              return renderNavItem(
                item,
                `block rounded-lg px-4 py-3 ${activeMobileClass} font-medium transition-colors duration-200`
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
