import { forwardRef } from 'react';
import { motion } from 'framer-motion';

const Input = forwardRef(({ 
  label, 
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
        <input
          ref={ref}
          className={`w-full bg-[#ECEFF1] rounded-md px-4 py-3 text-brand-charcoal shadow-neu-inset outline-none transition-all duration-300 focus:glass-sm focus:shadow-neu-light ${
            error ? 'border-red-500 border' : 'border-transparent border'
          } ${className}`}
          {...props}
        />
      </motion.div>
      {error && (
        <span className="text-xs text-red-500 font-medium ml-1">
          {error}
        </span>
      )}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;
