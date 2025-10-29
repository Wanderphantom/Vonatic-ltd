
import React from 'react';

const PartnerLogo: React.FC<{ name: string }> = ({ name }) => (
    <div className="flex items-center justify-center h-24 p-4 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
        <p className="text-lg font-display text-vonatic-gray tracking-widest">{name}</p>
    </div>
);

const Partners: React.FC = () => {
  return (
    <section id="partners" className="py-20 md:py-32 bg-vonatic-dark">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-display text-white mb-4">
          Collaborative Excellence
        </h2>
        <p className="max-w-3xl mx-auto text-lg text-vonatic-gray mb-12">
          We partner with academic institutions, government agencies, and industry leaders to push the boundaries of modern engineering and drive collective success.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <PartnerLogo name="ACADEMIA" />
            <PartnerLogo name="GOVERNMENT" />
            <PartnerLogo name="INNOVATE UK" />
            <PartnerLogo name="INDUSTRY LEADERS" />
        </div>
      </div>
    </section>
  );
};

export default Partners;
