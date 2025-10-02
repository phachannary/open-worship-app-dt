import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './Navigation.scss';

export const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { id: 'home', label: 'Home', path: '/' },
    { id: 'features', label: 'Features', path: '/#features' },
    { id: 'downloads', label: 'Downloads', path: '/download' },
    { id: 'about', label: 'About', path: '/about' },
    { id: 'contact', label: 'Contact', path: '/#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={`navigation ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="nav-wrapper">
          <Link to="/" className="logo" onClick={closeMenu}>
            <img 
              src="/images/logo.png" 
              alt="Open Worship Logo" 
              className="logo-img"
            />
            <span className="logo-text">Open Worship</span>
          </Link>

          <button 
            className={`hamburger ${isMenuOpen ? 'open' : ''}`} 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle navigation"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <nav className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
            <ul>
              {navItems.map((item) => {
                const isActive = location.pathname === item.path || 
                              (item.path === '/#features' && location.hash === '#features') ||
                              (item.path === '/#contact' && location.hash === '#contact');
                
                return (
                  <li key={item.id}>
                    <Link 
                      to={item.path} 
                      className={`nav-link ${isActive ? 'active' : ''}`}
                      onClick={closeMenu}
                    >
                      {item.label}
                      <span className="link-underline"></span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            
            <div className="nav-actions">
              <a 
                href="https://github.com/OpenWorshipApp/open-worship-app-dt" 
                target="_blank" 
                rel="noopener noreferrer"
                className="github-button"
              >
                <i className="bi bi-github"></i>
                <span>GitHub</span>
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navigation;
