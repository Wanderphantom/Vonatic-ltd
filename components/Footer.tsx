
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-vonatic-dark border-t border-vonatic-secondary py-8">
      <div className="container mx-auto px-6 text-center text-vonatic-gray">
        <p>&copy; {new Date().getFullYear()} Vonatic R&D Ltd. All rights reserved.</p>
        <p className="text-sm mt-2">Shaping the United Kingdom’s technological future.</p>
        {/* Placeholder for social links if needed in the future */}
        {/* <div className="flex justify-center space-x-4 mt-4">
          <a href="#" className="hover:text-vonatic-primary">LinkedIn</a>
          <a href="#" className="hover:text-vonatic-primary">Twitter</a>
        </div> */}
      </div>
    </footer>
  );
};

export default Footer;
