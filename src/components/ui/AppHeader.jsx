import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const AppHeader = ({ isAuthenticated = false, userProgression = 0 }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location?.pathname]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const isActive = (path) => {
    return location?.pathname === path;
  };

  const navigationItems = isAuthenticated
    ? [
        { label: 'My Roasts', path: '/roast-results', icon: 'FileText' },
        { label: 'Profile', path: '/persona-selection', icon: 'User' }
      ]
    : [];

  return (
    <header className="header-container">
      <div className="header-content">
        <Link to={isAuthenticated ? '/roast-results' : '/login'} className="header-logo">
          <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
            <Icon name="Scale" size={24} color="var(--color-primary)" />
          </div>
          <span className="header-logo-text">MusicTasteRoast</span>
        </Link>

        {isAuthenticated && (
          <>
            <nav className="header-nav">
              {navigationItems?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  className={`header-nav-link ${isActive(item?.path) ? 'active' : ''}`}
                >
                  {item?.label}
                </Link>
              ))}
            </nav>

            <button
              className="header-mobile-toggle"
              onClick={toggleMobileMenu}
              aria-label="Toggle mobile menu"
              aria-expanded={isMobileMenuOpen}
            >
              <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={24} />
            </button>
          </>
        )}
      </div>
      {isAuthenticated && (
        <div className={`header-mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
          <nav className="header-mobile-nav">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`header-mobile-nav-link ${isActive(item?.path) ? 'active' : ''}`}
              >
                <div className="flex items-center gap-3">
                  <Icon name={item?.icon} size={20} />
                  <span>{item?.label}</span>
                </div>
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default AppHeader;