import React from 'react';

const AnimatedBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Soft Animated Gradient using Ivory and Warm Beige */}
      <div 
        className="absolute inset-0 opacity-40"
        style={{
          background: 'radial-gradient(circle at 20% 30%, #EDE6DF 0%, transparent 50%), radial-gradient(circle at 80% 70%, #F8F5F2 0%, transparent 50%)',
          filter: 'blur(80px)',
          animation: 'pulse-slow 15s infinite alternate'
        }}
      />
      
      {/* Light Field / Beam Texture using Muted Gold */}
      <div 
        className="absolute top-0 left-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-lunelle-gold/10 to-transparent transform -skew-x-12"
      />
      <div 
        className="absolute top-0 right-1/3 w-[1px] h-full bg-gradient-to-b from-transparent via-lunelle-gold/5 to-transparent transform skew-x-12"
      />

      {/* Grid Shimmer using Soft Taupe */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: 'linear-gradient(to right, rgba(184, 175, 166, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(184, 175, 166, 0.05) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* Particle Drift (Simplified) using Dusty Rose with low opacity */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-white/50 backdrop-blur-sm"
          style={{
            width: Math.random() * 300 + 100 + 'px',
            height: Math.random() * 300 + 100 + 'px',
            top: Math.random() * 100 + '%',
            left: Math.random() * 100 + '%',
            animation: `float ${Math.random() * 10 + 10}s linear infinite`,
            opacity: 0.2,
          }}
        />
      ))}
    </div>
  );
};

export default AnimatedBackground;