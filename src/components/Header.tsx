import React, { useState } from 'react';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './Header.scss';

interface HeaderProps {
  currentPage?: string;
  onNavigate?: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage = 'home', onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: 'bi-house', url: '/' },
    { id: 'downloads', label: 'Downloads', icon: 'bi-download', url: '/download.html' },
    { id: 'about', label: 'About', icon: 'bi-info-circle', url: '/about.html' },
  ];

  const handleNavClick = (pageId: string, url: string) => {
    if (onNavigate) {
      onNavigate(pageId);
    } else {
      // Navigate to the actual HTML file
      window.location.href = url;
    }
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className="navbar navbar-expand-lg navbar-dark bg-dark border-bottom border-secondary custom-header">
      <div className="container">
        <a className="navbar-brand d-flex align-items-center" href="#" onClick={() => handleNavClick('home', '/')}>
          <img 
            src="/icon.png" 
            alt="Open Worship Logo" 
            className="me-2"
            style={{ 
              width: '24px', 
              height: '24px', 
              objectFit: 'contain' 
            }}
          />
          <span className="fw-bold">Open Worship</span>
        </a>

        <button 
          className="navbar-toggler" 
          type="button" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-expanded={isMenuOpen}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`}>
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {navItems.map((item) => (
              <li key={item.id} className="nav-item">
                <a 
                  className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id, item.url);
                  }}
                >
                  <i className={`${item.icon} me-1`}></i>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="navbar-nav">
            <a 
              className="nav-link" 
              href="https://github.com/OpenWorshipApp/open-worship-app-dt" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <i className="bi bi-github me-1"></i>
              GitHub
            </a>
          </div>
        </div>
      </div>
    </header>
    </>
  );
};

export default Header;
