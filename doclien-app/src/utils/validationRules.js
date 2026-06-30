// DOCLIEN Validation Rules - Indian Format Validators

export const validators = {
  phone: (val) => {
    if (!val) return 'Phone number is required';
    if (!/^[6-9]\d{9}$/.test(val)) return 'Enter a valid 10-digit Indian mobile number (starting with 6-9)';
    return null;
  },
  aadhaar: (val) => {
    if (!val) return 'Aadhaar number is required';
    const clean = val.replace(/\s/g, '');
    if (!/^\d{12}$/.test(clean)) return 'Aadhaar must be exactly 12 digits';
    return null;
  },
  pan: (val) => {
    if (!val) return 'PAN number is required';
    if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(val.toUpperCase())) return 'Invalid PAN format (e.g. ABCDE1234F)';
    return null;
  },
  gstin: (val) => {
    if (!val) return 'GSTIN is required';
    if (!/^\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}Z[A-Z\d]{1}$/.test(val.toUpperCase())) {
      return 'Invalid GSTIN format (15 characters, e.g. 29ABCDE1234F1Z5)';
    }
    return null;
  },
  ifsc: (val) => {
    if (!val) return 'IFSC code is required';
    if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(val.toUpperCase())) return 'Invalid IFSC code (e.g. SBIN0001234)';
    return null;
  },
  upi: (val) => {
    if (!val) return null; // UPI is optional
    if (!/^[\w.\-_]{2,256}@[a-zA-Z]{2,64}$/.test(val)) return 'Invalid UPI ID format (e.g. name@upi)';
    return null;
  },
  pincode: (val) => {
    if (!val) return 'Pincode is required';
    if (!/^\d{6}$/.test(val)) return 'Pincode must be exactly 6 digits';
    return null;
  },
  email: (val) => {
    if (!val) return 'Email is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return 'Enter a valid email address';
    return null;
  },
  required: (val, label = 'This field') => {
    if (!val || String(val).trim() === '') return `${label} is required`;
    return null;
  },
  accountNumber: (val) => {
    if (!val) return 'Account number is required';
    const clean = val.replace(/\s/g, '');
    if (!/^\d{9,18}$/.test(clean)) return 'Account number must be 9-18 digits';
    return null;
  },
};

// Mask helpers for display
export const maskAadhaar = (val) => {
  if (!val) return '';
  const clean = val.replace(/\D/g, '').slice(0, 12);
  if (clean.length <= 4) return clean;
  if (clean.length <= 8) return '•'.repeat(clean.length - 4) + ' ' + clean.slice(-4);
  return '•••• •••• ' + clean.slice(-4);
};

export const maskAccountNumber = (val) => {
  if (!val) return '';
  const clean = val.replace(/\D/g, '');
  if (clean.length <= 4) return clean;
  return '•'.repeat(clean.length - 4) + clean.slice(-4);
};

export const formatGSTIN = (val) => val.toUpperCase().slice(0, 15);
export const formatPAN = (val) => val.toUpperCase().slice(0, 10);
export const formatIFSC = (val) => val.toUpperCase().slice(0, 11);
