import React from 'react';

const Loading = ({ 
  size = 'md', 
  text, 
  variant = 'spinner',
  className = '',
  color = 'blue'
}) => {
  const sizes = {
    xs: 'h-3 w-3',
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
    xl: 'h-16 w-16'
  };

  const colors = {
    blue: {
      primary: 'border-t-blue-700',
      secondary: 'bg-blue-700'
    },
    gray: {
      primary: 'border-t-gray-600',
      secondary: 'bg-gray-600'
    },
    green: {
      primary: 'border-t-green-600',
      secondary: 'bg-green-600'
    },
    red: {
      primary: 'border-t-red-600',
      secondary: 'bg-red-600'
    },
    yellow: {
      primary: 'border-t-yellow-500',
      secondary: 'bg-yellow-500'
    },
    teal: {
      primary: 'border-t-teal-600',
      secondary: 'bg-teal-600'
    }
  };

  const textSizes = {
    xs: 'text-xs',
    sm: 'text-sm',
    md: 'text-sm',
    lg: 'text-base',
    xl: 'text-lg'
  };
  
  if (variant === 'spinner') {
    return (
      <div className={`flex flex-col items-center justify-center space-y-2 ${className}`}>
        <div className={`animate-spin rounded-full border-4 border-gray-200 ${colors[color].primary} ${sizes[size]}`}></div>
        {text && <p className={`text-gray-600 ${textSizes[size]}`}>{text}</p>}
      </div>
    );
  }
  
  if (variant === 'dots') {
    const dotSize = size === 'xs' ? 'h-1 w-1' : size === 'sm' ? 'h-1.5 w-1.5' : size === 'lg' ? 'h-3 w-3' : size === 'xl' ? 'h-4 w-4' : 'h-2 w-2';
    
    return (
      <div className={`flex items-center justify-center space-x-2 ${className}`}>
        <div className={`animate-bounce ${colors[color].secondary} rounded-full ${dotSize}`}></div>
        <div className={`animate-bounce ${colors[color].secondary} rounded-full ${dotSize}`} style={{ animationDelay: '0.1s' }}></div>
        <div className={`animate-bounce ${colors[color].secondary} rounded-full ${dotSize}`} style={{ animationDelay: '0.2s' }}></div>
        {text && <span className={`ml-2 text-gray-600 ${textSizes[size]}`}>{text}</span>}
      </div>
    );
  }
  
  if (variant === 'pulse') {
    return (
      <div className={`flex flex-col items-center justify-center space-y-2 ${className}`}>
        <div className={`animate-pulse ${colors[color].secondary} rounded-full ${sizes[size]}`}></div>
        {text && <p className={`text-gray-600 ${textSizes[size]}`}>{text}</p>}
      </div>
    );
  }

  if (variant === 'bars') {
    const barHeight = size === 'xs' ? 'h-3' : size === 'sm' ? 'h-4' : size === 'lg' ? 'h-8' : size === 'xl' ? 'h-10' : 'h-6';
    
    return (
      <div className={`flex items-center justify-center space-x-1 ${className}`}>
        <div className={`${colors[color].secondary} w-1 ${barHeight} animate-pulse`} style={{ animationDelay: '0s' }}></div>
        <div className={`${colors[color].secondary} w-1 ${barHeight} animate-pulse`} style={{ animationDelay: '0.1s' }}></div>
        <div className={`${colors[color].secondary} w-1 ${barHeight} animate-pulse`} style={{ animationDelay: '0.2s' }}></div>
        <div className={`${colors[color].secondary} w-1 ${barHeight} animate-pulse`} style={{ animationDelay: '0.3s' }}></div>
        {text && <span className={`ml-2 text-gray-600 ${textSizes[size]}`}>{text}</span>}
      </div>
    );
  }
  
  return null;
};

export default Loading;