
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'about', title: 'About' },
    { id: 'services', title: 'Specialisations' },
    { id: 'rd', title: 'R&D' },
    { id: 'contact', title: 'Contact' },
  ];

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-vonatic-secondary shadow-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-display font-bold text-white cursor-pointer" onClick={() => handleScrollTo('hero')}>
          VONATIC
        </div>
        <nav className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <button key={link.id} onClick={() => handleScrollTo(link.id)} className="text-vonatic-gray hover:text-vonatic-primary transition-colors duration-300 font-medium">
              {link.title}
            </button>
          ))}
        </nav>
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
            </svg>
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-vonatic-secondary pb-4">
          {navLinks.map((link) => (
            <button key={link.id} onClick={() => handleScrollTo(link.id)} className="block w-full text-left px-6 py-2 text-vonatic-gray hover:bg-vonatic-dark hover:text-vonatic-primary transition-colors duration-300">
              {link.title}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;
