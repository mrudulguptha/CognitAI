
import React from 'react';

interface MascotProps {
  emotion?: 'happy' | 'thinking' | 'excited' | 'kind';
  size?: 'sm' | 'md' | 'lg';
}

const Mascot: React.FC<MascotProps> = ({ emotion = 'happy', size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-24 h-24',
    lg: 'w-48 h-48',
  };

  const getEmoji = () => {
    switch (emotion) {
      case 'thinking': return '🤔';
      case 'excited': return '🤩';
      case 'kind': return '🥰';
      default: return '🤖';
    }
  };

  return (
    <div className={`relative flex items-center justify-center rounded-full bg-white shadow-xl border-4 border-indigo-200 transition-all duration-500 animate-bounce hover:animate-none ${sizeClasses[size]}`}>
      <span className={`${size === 'lg' ? 'text-7xl' : size === 'md' ? 'text-4xl' : 'text-xl'}`}>
        {getEmoji()}
      </span>
      {/* Glow effect */}
      <div className="absolute inset-0 rounded-full bg-indigo-400 opacity-20 blur-xl animate-pulse"></div>
    </div>
  );
};

export default Mascot;
