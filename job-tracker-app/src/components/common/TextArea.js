import React from 'react';

const TextArea = ({
  label,
  value,
  onChange,
  placeholder = '',
  required = false,
  error = '',
  disabled = false,
  fullWidth = true,
  rows = 4,
  className = '',
  ...props
}) => {
  const textAreaClasses = `
    block w-full px-4 py-2.5 text-slate-700 bg-white border rounded-lg
    focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-opacity-20
    disabled:bg-slate-100 disabled:cursor-not-allowed
    transition-all duration-200 resize-none
    ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-slate-300'}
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
      
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        rows={rows}
        className={textAreaClasses}
        {...props}
      />
      
      {error && (
        <p className="mt-1.5 text-sm text-red-600 animate-fade-in">
          {error}
        </p>
      )}
    </div>
  );
};

export default TextArea;
