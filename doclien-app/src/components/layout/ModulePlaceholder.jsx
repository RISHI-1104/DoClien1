import React from 'react';
import { motion } from 'framer-motion';

const ModulePlaceholder = ({ moduleName }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-7xl mx-auto"
    >
      <div className="flex justify-between items-end mb-8 px-4">
        <div>
          <h1 className="text-4xl font-bold text-brand-navy drop-shadow-sm">{moduleName}</h1>
          <p className="text-brand-charcoal mt-2 font-medium text-lg">Configure your {moduleName.toLowerCase()} settings and views.</p>
        </div>
      </div>
      
      <div className="glass-card glass-shimmer p-12 text-center relative overflow-hidden">
        <h2 className="text-3xl font-semibold text-brand-navy mb-4 relative z-10">Awaiting {moduleName} Specifications</h2>
        <p className="text-brand-charcoal/90 max-w-lg mx-auto relative z-10 font-medium text-lg">
          This module is ready to be built. Please provide the specific features and data requirements for this page.
        </p>
      </div>
    </motion.div>
  );
};

export default ModulePlaceholder;
