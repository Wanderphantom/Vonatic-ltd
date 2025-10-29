
import React from 'react';

const RD: React.FC = () => {
  return (
    <section id="rd" className="py-20 md:py-32 bg-vonatic-secondary">
      <div className="container mx-auto px-6">
        <div className="relative max-w-4xl mx-auto text-center p-8 md:p-12 border-2 border-vonatic-primary rounded-lg shadow-xl">
          <div className="absolute -top-5 -left-5 w-12 h-12 bg-vonatic-secondary flex items-center justify-center">
             <svg className="w-8 h-8 text-vonatic-primary" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM5.5 8.5a.5.5 0 01.5-.5h2a.5.5 0 01.5.5v2a.5.5 0 01-.5.5h-2a.5.5 0 01-.5-.5v-2zm7-1a.5.5 0 00-.5.5v2a.5.5 0 00.5.5h2a.5.5 0 00.5-.5v-2a.5.5 0 00-.5-.5h-2z" clipRule="evenodd"></path></svg>
          </div>
          <blockquote className="text-xl md:text-2xl font-light italic text-white leading-relaxed">
            “True innovation begins with curiosity and is realised through precision — where every idea holds the potential to ignite reality.”
          </blockquote>
          <p className="mt-6 text-vonatic-primary font-display font-semibold">- The Vonatic Philosophy</p>
        </div>
      </div>
    </section>
  );
};

export default RD;
