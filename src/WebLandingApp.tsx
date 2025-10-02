import './appInit.scss';
import './components/Navigation.scss';
import React from 'react';
import MenuBar from './components/MenuBar';
import HomePage from './pages/HomePage';
import ScrollToTopButton from './components/ScrollToTopButton';

const WebLandingApp = () => {
  return (
    <>
      <MenuBar />
      <HomePage />
      <ScrollToTopButton />
    </>
  );
};

export default WebLandingApp;
