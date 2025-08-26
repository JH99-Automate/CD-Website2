import React, { useRef, useState } from 'react';
import { Bot, Megaphone, MessageSquare, HeadphonesIcon, Phone, ChevronLeft, ChevronRight } from 'lucide-react';
import ServiceCard from './ServiceCard';

const Services: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const services = [
    {
      icon: Bot,
      title: "24/7 Receptionist Systems",
      description: "Captures after-hours leads and books consults while you sleep."
    },
    {
      icon: Megaphone,
      title: "AI Lead Generation", 
      description: "Send thousands of personalized emails daily to fill your pipeline."
    },
    {
      icon: MessageSquare,
      title: "Social Media & Content Systems",
      description: "Posts, replies, and closes across every platform automatically."
    },
    {
      icon: HeadphonesIcon,
      title: "Support Automation",
      description: "Instant Patient Support with knowledge bases + human handoff."
    },
    {
      icon: Phone,
      title: "Call Automation Systems",
      description: "Answers at 2am, follows up, and closes — nonstop."
    }
  ];

  const checkScrollButtons = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -320, behavior: 'smooth' });
      setTimeout(checkScrollButtons, 300);
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 320, behavior: 'smooth' });
      setTimeout(checkScrollButtons, 300);
    }
  };

  React.useEffect(() => {
    const handleScroll = () => checkScrollButtons();
    const handleResize = () => checkScrollButtons();
    
    if (scrollRef.current) {
      scrollRef.current.addEventListener('scroll', handleScroll);
      window.addEventListener('resize', handleResize);
      checkScrollButtons();
    }

    return () => {
      if (scrollRef.current) {
        scrollRef.current.removeEventListener('scroll', handleScroll);
      }
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section id="services" className="py-16 sm:py-24 lg:py-32 bg-black tech-grid relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-transparent"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <h2 className="font-geist-mono text-lg sm:text-xl md:text-2xl font-medium text-white text-center mb-8 sm:mb-12 lg:mb-16 uppercase tracking-wider gradient-text">
          Services
        </h2>
        
        <div className="relative">
          {/* Navigation Arrows */}
          <button
            onClick={scrollLeft}
            disabled={!canScrollLeft}
            className={`hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-gray-700 bg-black/80 backdrop-blur-sm items-center justify-center transition-all duration-300 ${
              canScrollLeft 
                ? 'text-white hover:border-gray-500 hover:bg-gray-900/80 cursor-pointer' 
                : 'text-gray-600 cursor-not-allowed opacity-50'
            }`}
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          <button
            onClick={scrollRight}
            disabled={!canScrollRight}
            className={`hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-gray-700 bg-black/80 backdrop-blur-sm items-center justify-center transition-all duration-300 ${
              canScrollRight 
                ? 'text-white hover:border-gray-500 hover:bg-gray-900/80 cursor-pointer' 
                : 'text-gray-600 cursor-not-allowed opacity-50'
            }`}
            aria-label="Scroll right"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Carousel Container */}
          <div 
            ref={scrollRef}
            className="flex gap-4 sm:gap-6 overflow-x-auto pb-6 sm:pb-8 scrollbar-hide parallax-container mx-0 sm:mx-8 lg:mx-16"
            style={{ 
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitScrollbarDisplay: 'none'
            }}
          >
            {services.map((service, index) => (
              <div 
                key={index}
                className="opacity-0 animate-slide-in-left parallax-element"
                style={{ 
                  animationDelay: `${index * 150}ms`,
                  animationFillMode: 'forwards'
                }}
              >
                <ServiceCard {...service} />
              </div>
            ))}
          </div>
        </div>
        
        <div className="flex justify-center mt-6 sm:mt-8">
          <div className="flex space-x-2">
            {services.map((_, index) => (
              <div 
                key={index}
                className="w-2 h-2 rounded-full bg-gray-700 hover:bg-gray-300 transition-all duration-300 cursor-pointer hover:scale-125"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;