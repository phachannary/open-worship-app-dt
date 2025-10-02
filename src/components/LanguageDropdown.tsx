import React, { useState, useRef, useEffect } from 'react';

interface Language {
  code: string;
  name: string;
  flag: string;
}

const languages: Language[] = [
  { code: 'en', name: 'English', flag: '/assets/flags/en.svg' },
  { code: 'us', name: 'English (US)', flag: '/assets/flags/us.svg' },
  { code: 'kh', name: 'ខ្មែរ', flag: '/assets/flags/kh.svg' },
  { code: 'es', name: 'Español', flag: '/assets/flags/es.svg' },
  { code: 'fr', name: 'Français', flag: '/assets/flags/fr.svg' },
  { code: 'de', name: 'Deutsch', flag: '/assets/flags/de.svg' },
  { code: 'zh', name: '中文', flag: '/assets/flags/zh.svg' },
  { code: 'pt', name: 'Português', flag: '/assets/flags/pt.svg' },
];

interface LanguageDropdownProps {
  currentLanguage?: string;
  onLanguageChange?: (languageCode: string) => void;
}

const LanguageDropdown: React.FC<LanguageDropdownProps> = ({ 
  currentLanguage = 'en', 
  onLanguageChange 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLang = languages.find(lang => lang.code === currentLanguage) || languages[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLanguageSelect = (languageCode: string) => {
    setIsOpen(false);
    onLanguageChange?.(languageCode);
  };

  return (
    <div ref={dropdownRef} style={{ position: 'relative', display: 'inline-block' }}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          background: 'none',
          border: 'none',
          color: '#969696',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '14px',
          padding: '4px 8px',
          borderRadius: '4px',
          transition: 'all 0.2s ease',
          ':hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.1)'
          }
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
          e.currentTarget.style.color = '#ffffff';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'transparent';
          e.currentTarget.style.color = '#969696';
        }}
      >
        <img 
          src={currentLang.flag} 
          alt={currentLang.name}
          style={{
            width: '20px',
            height: '14px',
            objectFit: 'cover',
            borderRadius: '2px',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}
        />
        <span>{currentLang.code.toUpperCase()}</span>
        <svg 
          width="12" 
          height="12" 
          viewBox="0 0 12 12" 
          fill="currentColor"
          style={{
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.2s ease'
          }}
        >
          <path d="M2 4l4 4 4-4H2z"/>
        </svg>
      </button>

      {isOpen && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            right: 0,
            marginTop: '4px',
            backgroundColor: '#2d2d30',
            border: '1px solid #3e3e42',
            borderRadius: '6px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
            zIndex: 1000,
            minWidth: '160px',
            overflow: 'hidden'
          }}
        >
          {languages.map((language) => (
            <button
              key={language.code}
              onClick={() => handleLanguageSelect(language.code)}
              style={{
                width: '100%',
                background: 'none',
                border: 'none',
                color: currentLanguage === language.code ? '#ff1493' : '#cccccc',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 16px',
                fontSize: '14px',
                textAlign: 'left',
                transition: 'all 0.2s ease',
                backgroundColor: currentLanguage === language.code ? 'rgba(255, 20, 147, 0.1)' : 'transparent'
              }}
              onMouseEnter={(e) => {
                if (currentLanguage !== language.code) {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                  e.currentTarget.style.color = '#ffffff';
                }
              }}
              onMouseLeave={(e) => {
                if (currentLanguage !== language.code) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = '#cccccc';
                }
              }}
            >
              <img 
                src={language.flag} 
                alt={language.name}
                style={{
                  width: '24px',
                  height: '16px',
                  objectFit: 'cover',
                  borderRadius: '2px',
                  border: '1px solid rgba(255, 255, 255, 0.2)'
                }}
              />
              <span>{language.name}</span>
              {currentLanguage === language.code && (
                <svg 
                  width="16" 
                  height="16" 
                  viewBox="0 0 16 16" 
                  fill="currentColor"
                  style={{ marginLeft: 'auto' }}
                >
                  <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z"/>
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageDropdown;
