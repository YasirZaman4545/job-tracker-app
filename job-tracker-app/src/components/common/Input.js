import React from 'react';

const Input = ({
  label,
  type = 'text',
  value,
  onChange,
  placeholder = '',
  required = false,
  error = '',
  disabled = false,
  fullWidth = true,
  icon,
  className = '',
  ...props
}) => {
  const inputClasses = `
    block w-full px-4 py-2.5 text-slate-700 bg-white border rounded-lg
    focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-opacity-20
    disabled:bg-slate-100 disabled:cursor-not-allowed
    transition-all duration-200
    ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-slate-300'}
    ${icon ? 'pl-11' : ''}
    ${className}
  `;
  
  return (
    <div className={`${fullWidth ? 'w-full' : ''}`}>
      {label && (
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <div className="relative">
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            {icon}
          </div>
        )}
        
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          className={inputClasses}
          {...props}
        />
      </div>
      
      {error && (
        <p className="mt-1.5 text-sm text-red-600 animate-fade-in">
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;
