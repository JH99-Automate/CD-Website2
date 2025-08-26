import React from 'react';
import ParticleWave from './ParticleWave';
import TypewriterText from './TypewriterText';
import LeadForm from './LeadForm';

const Hero: React.FC = () => {
  const [isFormOpen, setIsFormOpen] = React.useState(false);

  const handleGetStarted = () => {
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
  };

  return (
    <>
      <section className="relative min-h-screen bg-gradient-to-b from-black to-gray-900 flex items-center justify-center overflow-hidden pt-16 sm:pt-20">
      <ParticleWave />
      
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-6xl mx-auto">
        <h1 className="font-geist-mono text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-medium text-white mb-8 sm:mb-12 lg:mb-16 leading-tight tracking-wider uppercase">
          <TypewriterText 
            text="WE BUILD AI SYSTEMS THAT " 
            speed={40}
            delay={500}
          />
          <span className="highlight-text-blue-green">
            <TypewriterText
              text="BOOK MORE PATIENTS, CUT OVERHEAD, AND GROW YOUR CLINIC 24/7."
              speed={40}
              delay={2000}
            />
          </span>
        </h1>
        
        <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '8s', animationFillMode: 'forwards' }}>
          <p className="enhanced-subline font-geist-mono text-sm sm:text-base md:text-lg lg:text-xl mb-12 sm:mb-16 lg:mb-20 leading-relaxed max-w-4xl mx-auto font-normal px-2 sm:px-0">
            From receptionist agents to lead-gen engines and call automation, our systems capture enquiries, 
            follow up instantly, and convert high-value cases — while your team focuses on treatment.
          </p>
          
          {/* Get Started Button */}
          <div className="flex justify-center">
            <button 
              onClick={handleGetStarted}
              className="get-started-button bg-transparent text-white px-8 sm:px-12 py-3 rounded-sm text-xs sm:text-sm font-medium uppercase tracking-wider
                         border border-gray-400 hover:border-white hover:bg-white/5 
                         transition-all duration-300 transform hover:scale-105
                         focus:outline-none focus:ring-2 focus:ring-white/20"
            >
              Get Started
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-float z-0">
        <div className="w-5 h-8 border border-gray-400 rounded-full flex justify-center">
          <div className="w-0.5 h-2 bg-gray-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
      </section>
      
      {/* Lead Form */}
      <LeadForm isOpen={isFormOpen} onClose={handleCloseForm} />
    </>
  );
};

export default Hero;