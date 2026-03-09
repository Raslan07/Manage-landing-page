import React from 'react';
import Header from './layouts/Header/Header';
import Hero from './layouts/Hero/Hero';
import Features from './layouts/Features/Features';
import Testimonials from './layouts/Testimonials/Testimonials';
import CTA from './layouts/CTA/CTA';
import Footer from './layouts/Footer/Footer';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <div className="bg-pattern pattern-top"></div>
      
      <Header />
      
      <main>
        <Hero />
        <Features />
        <Testimonials />
      </main>

      <CTA />
      <Footer />
    </div>
  );
}

export default App;
