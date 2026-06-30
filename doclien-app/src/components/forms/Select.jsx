import { forwardRef } from 'react';
import { motion } from 'framer-motion';

const Select = forwardRef(({ 
  label, 
  options = [], 
  error, 
  className = '', 
  containerClassName = '', 
  ...props 
}, ref) => {
  return (
    <div className={`flex flex-col gap-2 ${containerClassName}`}>
      {label && (
        <label className="text-sm font-semibold text-brand-charcoal opacity-80">
          {label}
        </label>
      )}
      <motion.div
        whileFocus={{ scale: 1.01 }}
        className="relative"
      >
        <select
          ref={ref}
          className={`w-full bg-[#ECEFF1] rounded-md px-4 py-3 pr-10 text-brand-charcoal shadow-neu-inset outline-none transition-all duration-300 focus:glass-sm focus:shadow-neu-light appearance-none cursor-pointer ${
            error ? 'border-red-500 border' : 'border-transparent border'
          } ${className}`}
          {...props}
        >
          <option value="" disabled hidden>Select an option</option>
          {options.map((opt, idx) => (
            <option key={idx} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        
        {/* Custom Chevron for select */}
        <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-brand-charcoal opacity-50">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
          </svg>
        </div>
      </motion.div>
      {error && (
        <span className="text-xs text-red-500 font-medium ml-1">
          {error}
        </span>
      )}
    </div>
  );
});

Select.displayName = 'Select';
export default Select;
