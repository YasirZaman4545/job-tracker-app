import React, { useEffect } from 'react';

const Toast = ({ message, type = 'success', onClose, duration = 3000 }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    
    return () => clearTimeout(timer);
  }, [duration, onClose]);
  
  const types = {
    success: {
      bg: 'bg-success-500',
      icon: '✓',
    },
    error: {
      bg: 'bg-danger-500',
      icon: '✕',
    },
    warning: {
      bg: 'bg-warning-500',
      icon: '⚠',
    },
    info: {
      bg: 'bg-info-500',
      icon: 'ℹ',
    },
  };
  
  const config = types[type] || types.success;
  
  return (
    <div className="fixed bottom-6 right-6 z-50 animate-slide-in-right">
      <div className={`${config.bg} text-white px-6 py-4 rounded-lg shadow-lg flex items-center space-x-3 min-w-[300px]`}>
        <span className="text-xl font-bold">{config.icon}</span>
        <p className="font-medium">{message}</p>
        <button
          onClick={onClose}
          className="ml-auto hover:bg-white hover:bg-opacity-20 rounded p-1 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Toast;
