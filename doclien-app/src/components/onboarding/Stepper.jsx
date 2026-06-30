import React from 'react';
import { motion } from 'framer-motion';

// Glassmorphic 6-step progress stepper
const steps = [
  { label: 'Personal', icon: '👤' },
  { label: 'Business', icon: '🏢' },
  { label: 'GST & Tax', icon: '📋' },
  { label: 'Banking', icon: '🏦' },
  { label: 'Operations', icon: '⚙️' },
  { label: 'Review', icon: '✅' },
];

const Stepper = ({ currentStep }) => {
  return (
    <div className="w-full flex items-center justify-between px-4 mb-10">
      {steps.map((step, index) => {
        const isCompleted = index < currentStep;
        const isActive = index === currentStep;

        return (
          <React.Fragment key={step.label}>
            <div className="flex flex-col items-center gap-2">
              {/* Circle */}
              <motion.div
                animate={{
                  scale: isActive ? 1.15 : 1,
                  backgroundColor: isCompleted
                    ? '#7C3AED'
                    : isActive
                    ? '#1E3A8A'
                    : 'rgba(255,255,255,0.4)',
                }}
                transition={{ duration: 0.3 }}
                className={`
                  w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold
                  border-2 transition-all duration-300 shadow-neu-light
                  ${isCompleted ? 'border-brand-purple text-white' : ''}
                  ${isActive ? 'border-brand-navy text-white' : ''}
                  ${!isCompleted && !isActive ? 'border-white/50 text-brand-charcoal/60' : ''}
                `}
              >
                {isCompleted ? '✓' : index + 1}
              </motion.div>

              {/* Label */}
              <span
                className={`text-xs font-semibold whitespace-nowrap transition-colors duration-300 ${
                  isActive
                    ? 'text-brand-navy'
                    : isCompleted
                    ? 'text-brand-purple'
                    : 'text-brand-charcoal/50'
                }`}
              >
                {step.label}
              </span>
            </div>

            {/* Connector line */}
            {index < steps.length - 1 && (
              <div className="flex-1 h-0.5 mx-2 rounded-full overflow-hidden bg-white/30">
                <motion.div
                  animate={{ width: isCompleted ? '100%' : '0%' }}
                  transition={{ duration: 0.4 }}
                  className="h-full bg-brand-purple rounded-full"
                />
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default Stepper;

