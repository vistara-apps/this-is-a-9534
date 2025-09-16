import React from 'react';

const Card = ({ children, className = '', variant = 'default' }) => {
  const baseClasses = 'bg-surface rounded-lg border border-surface shadow-card';
  const variantClasses = {
    default: '',
    gradient: 'gradient-card'
  };

  return (
    <div className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {children}
    </div>
  );
};

export default Card;