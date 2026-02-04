import React from 'react';

const Select = ({
  label,
  value,
  onChange,
  options = [],
  required = false,
  error = '',
  disabled = false,
  fullWidth = true,
  placeholder = 'Select an option',
  className = '',
}) => {
  const selectClasses = `
    block w-full px-4 py-2.5 text-slate-700 bg-white border rounded-lg
    focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-opacity-20
    disabled:bg-slate-100 disabled:cursor-not-allowed
    transition-all duration-200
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
      
      <select
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        className={selectClasses}
      >
        <option value="">{placeholder}</option>
        {options.map((option, index) => (
          <option key={index} value={option.value || option}>
            {option.label || option}
          </option>
        ))}
      </select>
      
      {error && (
        <p className="mt-1.5 text-sm text-red-600 animate-fade-in">
          {error}
        </p>
      )}
    </div>
  );
};

export default Select;
