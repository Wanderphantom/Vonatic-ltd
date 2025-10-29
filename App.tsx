
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import RD from './components/RD';
import Partners from './components/Partners';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-vonatic-dark text-vonatic-light font-sans overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <RD />
        <Partners />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
