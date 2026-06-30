import { forwardRef } from 'react';
import { motion } from 'framer-motion';

const Button = forwardRef(({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}, ref) => {
  const baseStyles = "px-6 py-3 rounded-md font-semibold transition-all duration-300 flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-[#ECEFF1] text-brand-purple shadow-neu-light hover:shadow-neu-inset active:shadow-neu-inset",
    secondary: "bg-[#ECEFF1] text-brand-navy shadow-neu-light hover:shadow-neu-inset active:shadow-neu-inset",
    danger: "bg-[#ECEFF1] text-red-500 shadow-neu-light hover:shadow-neu-inset active:shadow-neu-inset",
    glass: "glass-sm text-brand-charcoal hover:glass-md"
  };

  return (
    <motion.button
      ref={ref}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
});

Button.displayName = 'Button';
export default Button;
