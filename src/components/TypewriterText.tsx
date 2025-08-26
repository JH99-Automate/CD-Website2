import React from 'react';
import { useTypewriter } from '../hooks/useTypewriter';

interface TypewriterTextProps {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
}

const TypewriterText: React.FC<TypewriterTextProps> = ({ 
  text, 
  speed = 50, 
  delay = 0, 
  className = '' 
}) => {
  const { displayText, isComplete } = useTypewriter({ text, speed, delay });

  return (
    <span className={`${className} ${text.includes('WE BUILD') ? 'text-gray-300' : ''}`}>
      {displayText}
      {!isComplete && (
        <span className="animate-pulse text-white/80 font-thin">|</span>
      )}
    </span>
  );
};

export default TypewriterText;