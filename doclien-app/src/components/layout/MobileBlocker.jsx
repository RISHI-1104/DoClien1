import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MobileBlocker = ({ children }) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1200);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (!isMobile) {
    return <>{children}</>;
  }

  return (
    <AnimatePresence>
      {isMobile && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[99999] bg-brand-charcoal text-[#ECEFF1] flex flex-col items-center justify-center p-6 text-center"
        >
          <motion.img 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 20 }}
            src="/assets/logo.jpeg" 
            alt="DOCLIEN Logo" 
            className="w-32 h-32 rounded-full mb-8 shadow-neu-dark object-cover"
          />
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-4xl font-bold text-brand-yellow mb-4"
          >
            Desktop Only
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-lg mb-8 max-w-md opacity-80"
          >
            We apologize for the inconvenience. DOCLIEN is an enterprise SaaS optimized exclusively for desktop and monitor viewports.
          </motion.p>
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-sm font-semibold tracking-widest text-brand-purple uppercase"
          >
            Serve The Throne ~ Build Your Own
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileBlocker;
