
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-vonatic-secondary">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-6 text-vonatic-primary">
            Engineering the Future
          </h2>
          <p className="text-lg text-vonatic-gray mb-8 leading-relaxed">
            Vonatic is a UK-based research and development company at the forefront of innovation. Founded on a strong engineering heritage, our mission is to design and develop intelligent systems that enhance operational efficiency, resilience, and technological capability across both civil and defence sectors.
          </p>
          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div className="p-6 bg-vonatic-dark rounded-lg">
              <h3 className="text-xl font-bold mb-2 font-display text-white">Innovation</h3>
              <p className="text-vonatic-gray">
                We unite rigorous scientific research with creative problem-solving, ensuring our solutions are not only forward-looking but also viable in real-world contexts.
              </p>
            </div>
            <div className="p-6 bg-vonatic-dark rounded-lg">
              <h3 className="text-xl font-bold mb-2 font-display text-white">Integrity</h3>
              <p className="text-vonatic-gray">
                Our work is built on a foundation of trust and transparency, fostering strong partnerships with academic institutions, government agencies, and industry leaders.
              </p>
            </div>
            <div className="p-6 bg-vonatic-dark rounded-lg">
              <h3 className="text-xl font-bold mb-2 font-display text-white">Impact</h3>
              <p className="text-vonatic-gray">
                Driven by a vision to be a leading force in shaping the UK’s technological future, we are committed to delivering solutions that make a tangible difference.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
