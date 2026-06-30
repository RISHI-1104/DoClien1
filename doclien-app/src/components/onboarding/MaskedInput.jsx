import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

// MaskedInput: Shows last 4 chars, masks the rest visually
const MaskedInput = ({
  label,
  value,
  onChange,
  placeholder,
  error,
  maxLength,
  type = 'text',
  hint,
  required,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showRaw, setShowRaw] = useState(false);

  const displayValue = () => {
    if (showRaw || isFocused) return value;
    if (!value) return '';
    const clean = value.replace(/\s/g, '');
    if (clean.length <= 4) return clean;
    return '•'.repeat(clean.length - 4) + clean.slice(-4);
  };

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-semibold text-brand-charcoal flex items-center gap-1">
          {label}
          {required && <span className="text-red-500">*</span>}
        </label>
      )}

      <div className="relative">
        <input
          type={type}
          value={isFocused || showRaw ? value : displayValue()}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          maxLength={maxLength}
          className={`
            w-full px-4 py-3 pr-12 rounded-xl text-sm font-medium bg-[#e0e5ec]
            outline-none transition-all duration-300
            text-brand-charcoal placeholder-brand-charcoal/40
            ${isFocused
              ? 'shadow-neu-inset ring-2 ring-brand-purple/30'
              : 'shadow-neu-light hover:shadow-neu-inset'
            }
            ${error ? 'ring-2 ring-red-400' : ''}
          `}
        />
        <button
          type="button"
          onClick={() => setShowRaw(!showRaw)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-charcoal/50 hover:text-brand-charcoal transition-colors"
        >
          {showRaw ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>

      {hint && !error && (
        <p className="text-xs text-brand-charcoal/50 ml-1">{hint}</p>
      )}
      {error && (
        <p className="text-xs text-red-500 ml-1 font-medium">⚠ {error}</p>
      )}
    </div>
  );
};

export default MaskedInput;
