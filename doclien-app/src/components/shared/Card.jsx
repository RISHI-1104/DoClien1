import { forwardRef } from 'react';
import { motion } from 'framer-motion';

const Card = forwardRef(({ 
  children, 
  className = '', 
  variant = 'neumorphic', // neumorphic or glass
  ...props 
}, ref) => {
  const baseStyles = "rounded-xl p-6 transition-all duration-300";
  
  const variants = {
    neumorphic: "bg-[#ECEFF1] shadow-neu-light",
    glass: "glass-md"
  };

  return (
    <motion.div
      ref={ref}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
});

Card.displayName = 'Card';
export default Card;
