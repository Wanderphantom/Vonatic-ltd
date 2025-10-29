
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 md:py-32 bg-vonatic-secondary text-center">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold font-display text-white mb-4">
          Let's Build the Future Together
        </h2>
        <p className="max-w-2xl mx-auto text-lg text-vonatic-gray mb-8">
          Have a visionary concept or a complex challenge? We are always looking for new opportunities to collaborate and innovate. Reach out to discuss how we can turn your ideas into reality.
        </p>
        <a 
          href="mailto:contact@vonatic.co.uk"
          className="inline-block bg-vonatic-primary hover:bg-sky-400 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          Get in Touch
        </a>
        <div className="mt-12 text-vonatic-gray">
          <p>Vonatic R&D Ltd.</p>
          <p>Innovation Centre, London, United Kingdom</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
