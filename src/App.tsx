import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Approaches from './components/Approaches';
import SustainingChange from './components/SustainingChange';
import DigitPlatform from './components/DigitPlatform';
import LatestNews from './components/LatestNews';
import Supporters from './components/Supporters';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Approaches />
      <SustainingChange />
      <DigitPlatform />
      <LatestNews />
      <Supporters />
      <Footer />
    </>
  );
};

export default App;
