import React from 'react';
import LeadForm from './LeadForm';

const Navigation: React.FC = () => {
  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const handleBookCall = () => {
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setIsMobileMenuOpen(false);
  };

  const scrollToServices = () => {
    const servicesSection = document.querySelector('#services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          {/* Desktop Navigation */}
          <div className="hidden md:flex justify-between items-center">
            {/* Left spacer for symmetry */}
            <div className="flex-1"></div>
            
            {/* Center Navigation */}
            <div className="flex items-center space-x-8">
              <button
                onClick={scrollToTop}
                className="nav-button-bracket group font-geist-mono text-xs text-gray-400 hover:text-white 
                         px-6 py-2 transition-all duration-300 uppercase tracking-wider
                         focus:outline-none focus:ring-2 focus:ring-gray-600 focus:ring-opacity-50
                         relative overflow-hidden"
                aria-label="Navigate to home section"
              >
                <span className="bracket-left">[ </span>
                <span className="button-text">HOME</span>
                <span className="bracket-right"> ]</span>
              </button>
              
              <button
                onClick={scrollToServices}
                className="nav-button-bracket group font-geist-mono text-xs text-gray-400 hover:text-white 
                         px-6 py-2 transition-all duration-300 uppercase tracking-wider
                         focus:outline-none focus:ring-2 focus:ring-gray-600 focus:ring-opacity-50
                         relative overflow-hidden"
                aria-label="Navigate to services section"
              >
                <span className="bracket-left">[ </span>
                <span className="button-text">SERVICES</span>
                <span className="bracket-right"> ]</span>
              </button>
            </div>
            
            {/* Right side - Book a Call Button */}
            <div className="flex-1 flex justify-end">
              <button
                onClick={handleBookCall}
                className="bg-white text-black px-6 py-2 rounded-sm text-xs font-medium uppercase tracking-wider
                           hover:bg-gray-100 transition-all duration-300 transform hover:scale-105
                           border border-white hover:border-gray-200"
              >
                Book a Call
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden flex justify-between items-center">
            {/* Mobile Logo/Brand */}
            <div className="font-geist-mono text-sm font-semibold text-white uppercase tracking-wider">
              JH AI
            </div>
            
            {/* Mobile Book a Call Button */}
            <button
              onClick={handleBookCall}
              className="bg-white text-black px-4 py-2 rounded-sm text-xs font-medium uppercase tracking-wider
                         hover:bg-gray-100 transition-all duration-300
                         border border-white hover:border-gray-200"
            >
              Book a Call
            </button>
          </div>
        </div>
      </nav>
      
      {/* Import and render LeadForm */}
      <LeadForm isOpen={isFormOpen} onClose={handleCloseForm} />
    </>
  );
};

export default Navigation;