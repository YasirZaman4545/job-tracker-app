import React from 'react';

const Card = ({
  children,
  className = '',
  hover = false,
  padding = 'default',
  onClick,
}) => {
  const paddingClasses = {
    none: '',
    sm: 'p-4',
    default: 'p-6',
    lg: 'p-8',
  };
  
  const cardClasses = `
    bg-white rounded-xl border border-slate-200
    ${hover ? 'transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer' : 'shadow-sm'}
    ${paddingClasses[padding]}
    ${className}
  `;
  
  return (
    <div className={cardClasses} onClick={onClick}>
      {children}
    </div>
  );
};

export default Card;
