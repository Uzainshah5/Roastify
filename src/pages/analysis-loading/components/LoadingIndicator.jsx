import React from 'react';

const LoadingIndicator = ({ className = '' }) => {
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <div className="relative w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28">
        <div className="absolute inset-0 border-4 border-muted rounded-full"></div>
        <div className="absolute inset-0 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
      </div>
    </div>
  );
};

export default LoadingIndicator;