
import React from 'react';

const Hero: React.FC = () => {
    const handleScrollTo = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="hero" className="relative h-screen flex items-center justify-center text-center text-white">
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(https://picsum.photos/1920/1080?grayscale&blur=2)` }}></div>
            <div className="absolute inset-0 bg-vonatic-dark bg-opacity-70"></div>
            <div className="relative z-10 px-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <h1 className="text-5xl md:text-7xl font-bold font-display tracking-tight leading-tight mb-4">
                    VONATIC
                </h1>
                <p className="text-xl md:text-2xl text-vonatic-gray max-w-3xl mx-auto mb-8 font-light">
                    Bridging the gap between research and real-world application — transforming visionary concepts into practical, high-impact solutions.
                </p>
                <button 
                    onClick={() => handleScrollTo('about')}
                    className="bg-vonatic-primary hover:bg-sky-400 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                    Discover Our Innovations
                </button>
            </div>
        </section>
    );
};

export default Hero;
