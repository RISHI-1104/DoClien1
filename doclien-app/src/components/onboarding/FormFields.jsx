import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

// Shared neumorphic form field components used in the onboarding wizard

export const OnboardingInput = ({
  label, value, onChange, placeholder, error, type = 'text',
  maxLength, hint, required, readOnly, autoComplete
}) => {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-semibold text-brand-charcoal flex items-center gap-1">
          {label}
          {required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        maxLength={maxLength}
        readOnly={readOnly}
        autoComplete={autoComplete}
        className={`
          w-full px-4 py-3 rounded-xl text-sm font-medium bg-[#e0e5ec]
          outline-none transition-all duration-300
          text-brand-charcoal placeholder-brand-charcoal/40
          focus:shadow-neu-inset focus:ring-2 focus:ring-brand-purple/30
          hover:shadow-neu-inset shadow-neu-light
          ${readOnly ? 'opacity-70 cursor-not-allowed' : ''}
          ${error ? 'ring-2 ring-red-400' : ''}
        `}
      />
      {hint && !error && <p className="text-xs text-brand-charcoal/50 ml-1">{hint}</p>}
      {error && <p className="text-xs text-red-500 ml-1 font-medium">⚠ {error}</p>}
    </div>
  );
};

export const OnboardingSelect = ({ label, value, onChange, options, error, required, hint }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedLabel = options.find(opt => (opt.value ?? opt) === value)?.label 
                        ?? options.find(opt => opt === value) 
                        ?? '— Select —';

  return (
    <div className="flex flex-col gap-1.5 relative" ref={dropdownRef}>
      {label && (
        <label className="text-sm font-semibold text-brand-charcoal flex items-center gap-1">
          {label}
          {required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
      )}
      
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className={`
          w-full px-4 py-3 rounded-xl text-sm font-medium bg-[#e0e5ec]
          outline-none transition-all duration-300 flex items-center justify-between
          text-brand-charcoal cursor-pointer select-none
          hover:shadow-neu-inset shadow-neu-light
          ${isOpen ? 'shadow-neu-inset ring-2 ring-brand-purple/30' : ''}
          ${error ? 'ring-2 ring-red-400' : ''}
        `}
      >
        <span className={!value ? 'text-brand-charcoal/50' : ''}>{selectedLabel}</span>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown size={16} className="text-brand-charcoal/50" />
        </motion.div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
            className="absolute top-[100%] left-0 right-0 mt-2 z-50 bg-[#e0e5ec] rounded-xl shadow-neu-dark border border-white/50 overflow-hidden max-h-56 overflow-y-auto custom-scrollbar"
          >
            {options.map((opt, i) => {
              const optVal = opt.value ?? opt;
              const optLabel = opt.label ?? opt;
              const isSelected = optVal === value;
              return (
                <div
                  key={i}
                  onClick={() => { onChange({ target: { value: optVal } }); setIsOpen(false); }}
                  className={`
                    px-4 py-2.5 text-sm cursor-pointer transition-colors
                    ${isSelected ? 'bg-brand-purple/10 text-brand-purple font-bold' : 'text-brand-charcoal hover:bg-white/50'}
                  `}
                >
                  {optLabel}
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {hint && !error && <p className="text-xs text-brand-charcoal/50 ml-1">{hint}</p>}
      {error && <p className="text-xs text-red-500 ml-1 font-medium">⚠ {error}</p>}
    </div>
  );
};

export const OnboardingToggle = ({ label, value, onChange, hint }) => {
  return (
    <div className="flex items-center justify-between px-4 py-3 bg-[#e0e5ec] rounded-xl shadow-neu-light">
      <div>
        <p className="text-sm font-semibold text-brand-charcoal">{label}</p>
        {hint && <p className="text-xs text-brand-charcoal/50">{hint}</p>}
      </div>
      <button
        type="button"
        onClick={() => onChange(!value)}
        className={`relative w-12 h-6 rounded-full transition-all duration-300 ${
          value ? 'bg-brand-purple' : 'bg-brand-charcoal/30'
        }`}
      >
        <motion.div
          animate={{ x: value ? 24 : 2 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-md"
        />
      </button>
    </div>
  );
};

export const FormCard = ({ title, subtitle, children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.35 }}
    >
      {(title || subtitle) && (
        <div className="mb-6">
          {title && <h2 className="text-2xl font-bold text-brand-navy">{title}</h2>}
          {subtitle && <p className="text-sm text-brand-charcoal/60 mt-1">{subtitle}</p>}
        </div>
      )}
      <div className="grid grid-cols-2 gap-5">
        {children}
      </div>
    </motion.div>
  );
};

export const FullWidthWrapper = ({ children }) => (
  <div className="col-span-2">{children}</div>
);
