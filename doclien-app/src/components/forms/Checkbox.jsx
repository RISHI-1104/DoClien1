import { forwardRef } from 'react';
import { motion } from 'framer-motion';

const Checkbox = forwardRef(({ 
  label, 
  error, 
  className = '', 
  containerClassName = '', 
  ...props 
}, ref) => {
  return (
    <div className={`flex items-center gap-3 ${containerClassName}`}>
      <div className="relative flex items-center justify-center">
        <input
          type="checkbox"
          ref={ref}
          className={`peer appearance-none w-6 h-6 bg-[#ECEFF1] rounded shadow-neu-inset outline-none cursor-pointer transition-all checked:bg-brand-purple checked:shadow-neu-light ${
            error ? 'border-red-500 border' : 'border-transparent border'
          } ${className}`}
          {...props}
        />
        <motion.svg 
          initial={false}
          animate={{ scale: props.checked ? 1 : 0, opacity: props.checked ? 1 : 0 }}
          className="absolute w-4 h-4 text-white pointer-events-none" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="3" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <polyline points="20 6 9 17 4 12"></polyline>
        </motion.svg>
      </div>
      {label && (
        <label className="text-sm font-medium text-brand-charcoal cursor-pointer select-none">
          {label}
        </label>
      )}
    </div>
  );
});

Checkbox.displayName = 'Checkbox';
export default Checkbox;
