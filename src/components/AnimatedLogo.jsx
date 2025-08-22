import React, { useEffect } from 'react';

const AnimatedLogo = ({ className = "", onFishSwim, fishSwimming, hasSwumOnce }) => {
  // Trigger fish swimming after 5 seconds ONLY on first visit
  useEffect(() => {
    // Only trigger if fish hasn't swum once yet
    if (!hasSwumOnce) {
      const timer = setTimeout(() => {
        if (onFishSwim) {
          onFishSwim();
        }
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [onFishSwim, hasSwumOnce]);

  return (
    <div className={`flex items-center gap-2 sm:gap-3 cursor-pointer ${className}`}>
      {/* Logo Container - PERFECT FISH POSITIONING PRESERVED */}
      <div className="relative w-16 h-10 sm:w-20 sm:h-12">
        {/* Fish will be rendered from main App component and positioned here */}
      </div>

      {/* Tunalismus text - Mobile Responsive */}
      <div className="flex items-center">
        <div className="w-px h-4 sm:h-6 bg-white mx-1 sm:mx-1.5"></div>
        <span className="text-white font-bold text-sm sm:text-base lg:text-lg">
          Tunalismus
        </span>
      </div>
    </div>
  );
};

export default AnimatedLogo; 