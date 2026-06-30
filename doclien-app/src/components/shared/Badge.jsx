import { forwardRef } from 'react';
import { motion } from 'framer-motion';

const Badge = forwardRef(({ 
  children, 
  variant = 'purple', 
  className = '', 
  ...props 
}, ref) => {
  const baseStyles = "px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider inline-flex items-center shadow-neu-light";
  
  const variants = {
    purple: "text-brand-purple bg-[#ECEFF1]",
    navy: "text-brand-navy bg-[#ECEFF1]",
    yellow: "text-brand-yellow bg-[#ECEFF1]",
    charcoal: "text-brand-charcoal bg-[#ECEFF1]",
    red: "text-red-500 bg-[#ECEFF1]",
    green: "text-green-500 bg-[#ECEFF1]",
  };

  return (
    <motion.span
      ref={ref}
      whileHover={{ scale: 1.05 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.span>
  );
});

Badge.displayName = 'Badge';
export default Badge;
