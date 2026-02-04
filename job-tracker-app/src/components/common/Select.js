import React from "react";

const Select = ({
  label,
  name,
  value,
  onChange,
  options = [],
  required = false,
  error = "",
  disabled = false,
  fullWidth = true,
  placeholder = "Select an option",
  className = "",
}) => {
  return (
    <div className={fullWidth ? "w-full" : ""}>
      {label && (
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <select
        name={name}   // ✅ FIX
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        className={`block w-full px-4 py-2.5 border rounded-lg ${
          error ? "border-red-500" : "border-slate-300"
        } ${className}`}
      >
        <option value="">{placeholder}</option>

        {options.map((option, index) => (
          <option key={index} value={option.value || option}>
            {option.label || option}
          </option>
        ))}
      </select>

      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
};

export default Select;
