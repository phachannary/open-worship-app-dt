import React from 'react';
import ReactDOM from 'react-dom/client';
import AboutPage from './pages/AboutPage';
import './appInit.scss';
import './components/Navigation.scss';

const root = ReactDOM.createRoot(
  document.getElementById('app') as HTMLElement
);

root.render(
  <React.StrictMode>
    <AboutPage />
  </React.StrictMode>
);
