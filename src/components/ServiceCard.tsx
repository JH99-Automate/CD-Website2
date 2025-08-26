import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon: Icon, title, description }) => {
  return (
    <div className="service-card flex-shrink-0 w-72 sm:w-80 md:w-72 bg-gray-950/80 backdrop-blur-sm border border-gray-800 rounded-sm p-4 sm:p-6 
                    hover:border-gray-500 transition-all duration-500 hover:transform hover:scale-[1.02] sm:hover:scale-[1.03] hover:shadow-2xl
                    group cursor-pointer animate-border-glow relative">
      <div className="mb-4 sm:mb-6 relative">
        <div className="absolute inset-0 bg-white/5 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-gray-300 group-hover:text-white transition-all duration-500 animate-icon-pulse relative z-10" />
      </div>
      
      <h3 className="font-geist-mono text-sm sm:text-base font-semibold text-white mb-3 sm:mb-4 uppercase tracking-wide group-hover:gradient-text transition-all duration-300">
        {title}
      </h3>
      
      <p className="text-xs sm:text-xs text-gray-400 leading-relaxed group-hover:text-gray-300 transition-all duration-300 font-normal group-hover:transform group-hover:translateY(-1px)">
        {description}
      </p>
      
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    </div>
  );
};

export default ServiceCard;