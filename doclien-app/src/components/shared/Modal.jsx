import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Modal = ({ isOpen, onClose, title, children, className = '' }) => {
  
  // Prevent scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 glass-lg"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 20, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className={`bg-[#ECEFF1] shadow-neu-dark rounded-2xl w-full max-w-lg overflow-hidden border border-white/50 relative ${className}`}
          >
            {title && (
              <div className="px-6 py-4 border-b border-brand-charcoal/10 flex justify-between items-center bg-white/30 backdrop-blur-md">
                <h3 className="text-xl font-bold text-brand-navy">{title}</h3>
                <button 
                  onClick={onClose}
                  className="w-8 h-8 rounded-full flex items-center justify-center shadow-neu-light text-brand-charcoal hover:shadow-neu-inset hover:text-red-500 transition-all"
                >
                  ✕
                </button>
              </div>
            )}
            <div className="p-6">
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
