
import React from 'react';

interface HeroProps {
  onContactClick: () => void;
  onExploreClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onContactClick, onExploreClick }) => {
  return (
    <div className="relative bg-blue-900 h-[600px] flex items-center overflow-hidden">
      {/* Background Pattern/Image Overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-20 bg-cover bg-center"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80")' }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-r from-blue-950 to-transparent z-10"></div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <span className="inline-block bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-6 tracking-widest uppercase">
            Your Trusted Chemical Partner in Nigeria
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-[1.1]">
            Reliable Chemical Supply Solutions for <span className="text-blue-400">Industrial & Pharma</span> Industries
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed font-light">
            Sourcing high-quality raw materials globally to fuel Nigeria's manufacturing, food processing, and pharmaceutical sectors since 2017.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={onContactClick}
              className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-md shadow-lg transition-all transform hover:-translate-y-1"
            >
              Request a Quote
            </button>
            <button 
              onClick={onExploreClick}
              className="px-8 py-4 bg-white hover:bg-gray-100 text-blue-900 font-bold rounded-md shadow-lg transition-all transform hover:-translate-y-1"
            >
              Explore Products
            </button>
          </div>
        </div>
      </div>

      {/* Decorative side element */}
      <div className="hidden lg:block absolute right-[-5%] top-[10%] w-[40%] h-[80%] bg-blue-800/20 rounded-full blur-3xl z-0"></div>
    </div>
  );
};

export default Hero;
