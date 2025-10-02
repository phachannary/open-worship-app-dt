import { useState } from 'react';
import HomePage from '../pages/HomePage';
import AboutPage from '../pages/AboutPage';
import DownloadPage from '../pages/DownloadPage';
import DocsPage from '../pages/DocsPage';
import LanguageDropdown from './LanguageDropdown';

const AppRouter = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [currentLanguage, setCurrentLanguage] = useState('en');

  const handleLanguageChange = (languageCode: string) => {
    setCurrentLanguage(languageCode);
    // TODO: Implement actual translation logic here
    console.log(`Language changed to: ${languageCode}`);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} />;
      case 'about':
        return <AboutPage onNavigate={setCurrentPage} />;
      case 'download':
        return <DownloadPage onNavigate={setCurrentPage} />;
      case 'docs':
        return <DocsPage onNavigate={setCurrentPage} />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div>
      {/* Navigation Header - Hidden on Home Page */}
      {currentPage !== 'home' && (
        <nav style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '60px',
          backgroundColor: '#252526',
          borderBottom: '1px solid #3e3e42',
          display: 'flex',
          alignItems: 'center',
          padding: '0 20px',
          zIndex: 1000
        }}>
        <a href="/" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          textDecoration: 'none',
          color: '#cccccc',
          fontWeight: '600',
          fontSize: '18px'
        }}>
          <img src="/icon.png" alt="Open Worship" style={{ width: '32px', height: '32px' }} />
          Open Worship
        </a>
        
        <div style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
          <div style={{ display: 'flex', gap: '30px', marginLeft: '40px' }}>
            <button
              onClick={() => setCurrentPage('home')}
              style={{
                background: 'none',
                border: 'none',
                color: currentPage === 'home' ? '#ff1493' : '#969696',
                textDecoration: 'none',
                fontSize: '14px',
                cursor: 'pointer',
                transition: 'color 0.2s ease'
              }}
            >
              Home
            </button>
            <button
              onClick={() => setCurrentPage('docs')}
              style={{
                background: 'none',
                border: 'none',
                color: currentPage === 'docs' ? '#ff1493' : '#969696',
                textDecoration: 'none',
                fontSize: '14px',
                cursor: 'pointer',
                transition: 'color 0.2s ease'
              }}
            >
              Docs
            </button>
            <button
              onClick={() => setCurrentPage('download')}
              style={{
                background: 'none',
                border: 'none',
                color: currentPage === 'download' ? '#ff1493' : '#969696',
                textDecoration: 'none',
                fontSize: '14px',
                cursor: 'pointer',
                transition: 'color 0.2s ease'
              }}
            >
              Download
            </button>
            <button
              onClick={() => setCurrentPage('about')}
              style={{
                background: 'none',
                border: 'none',
                color: currentPage === 'about' ? '#ff1493' : '#969696',
                textDecoration: 'none',
                fontSize: '14px',
                cursor: 'pointer',
                transition: 'color 0.2s ease'
              }}
            >
              About
            </button>
            <button
              onClick={() => window.open('https://github.com/OpenWorshipApp/open-worship-app-dt', '_blank')}
              style={{
                background: 'none',
                border: 'none',
                color: '#969696',
                textDecoration: 'none',
                fontSize: '14px',
                cursor: 'pointer',
                transition: 'color 0.2s ease'
              }}
            >
              GitHub
            </button>
          </div>
          
          <div style={{ marginLeft: 'auto', marginRight: '20px' }}>
            <LanguageDropdown 
              currentLanguage={currentLanguage}
              onLanguageChange={handleLanguageChange}
            />
          </div>
        </div>
        </nav>
      )}

      {/* Page Content */}
      <div style={{ marginTop: currentPage === 'home' ? '0px' : '60px' }}>
        {renderPage()}
      </div>
    </div>
  );
};

export default AppRouter;
