import { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './MenuBar.scss';

const MENU_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'Download', href: '#download' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const MenuBar = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 991);
  const [navbarOpen, setNavbarOpen] = useState(false);
  const [activeHash, setActiveHash] = useState(window.location.hash || '#home');

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 991);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const onHashChange = () => setActiveHash(window.location.hash || '#home');
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleMenuClick = (href: string) => {
    setNavbarOpen(false);
    setActiveHash(href);
    window.location.hash = href;
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm px-3 custom-menubar">
      <div className="container">
        <a className="navbar-brand d-flex align-items-center" href="#home" onClick={(e) => {
          e.preventDefault();
          handleMenuClick('#home');
        }}>
          <img 
            src="/images/logo.png" 
            alt="Open Worship Logo" 
            className="logo-img me-2" 
          />
          <span className="logo-text">Open Worship</span>
        </a>
        
        <button
          className="navbar-toggler"
          type="button"
          aria-controls="navbarNav"
          aria-expanded={navbarOpen}
          aria-label="Toggle navigation"
          onClick={() => setNavbarOpen(open => !open)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className={`collapse navbar-collapse${navbarOpen ? ' show' : ''}`} id="navbarNav">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            {MENU_ITEMS.map((item, index) => (
              <li className="nav-item" key={index}>
                <a
                  className={`nav-link ${activeHash === item.href ? 'active' : ''}`}
                  href={item.href}
                  onClick={e => {
                    e.preventDefault();
                    handleMenuClick(item.href);
                  }}
                >
                  {item.label}
                  <span className="nav-link-underline"></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default MenuBar;
