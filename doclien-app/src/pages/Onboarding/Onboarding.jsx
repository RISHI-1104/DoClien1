import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { doc, setDoc, updateDoc } from 'firebase/firestore';
import { db, auth } from '../../utils/firebase';
import { Check, Upload, X, ImagePlus } from 'lucide-react';
import toast from 'react-hot-toast';

const STEPS = [
  { id: 1, title: 'Business Identity' },
  { id: 2, title: 'Financial Settings' },
  { id: 3, title: 'Localization' },
  { id: 4, title: 'Initial Inventory' }
];

const Onboarding = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const logoInputRef = useRef(null);
  const navigate = useNavigate();

  // Restore from sessionStorage if exists
  const [formData, setFormData] = useState(() => {
    const saved = sessionStorage.getItem('onboardingData');
    return saved ? JSON.parse(saved) : {
      businessName: '',
      businessType: 'Retail Shop',
      currency: 'INR',
      gstRate: '18',
      fyStart: 'April',
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata',
      dateFormat: 'DD/MM/YYYY',
      productCount: 50,
      manageStock: true,
      sellCredit: true
    };
  });

  useEffect(() => {
    sessionStorage.setItem('onboardingData', JSON.stringify(formData));
  }, [formData]);

  const updateForm = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleLogoFile = (file) => {
    if (!file) return;
    const validTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp', 'image/svg+xml'];
    if (!validTypes.includes(file.type)) {
      toast.error('Please upload a PNG, JPG, WEBP, or SVG file.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      toast.error('Logo must be under 2MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      updateForm('logoBase64', e.target.result);
      toast.success('Logo uploaded!');
    };
    reader.readAsDataURL(file);
  };

  const handleNext = () => {
    if (currentStep === 1 && formData.businessName.length < 2) {
      toast.error('Business Name must be at least 2 characters');
      return;
    }
    setCurrentStep(p => Math.min(p + 1, 4));
  };

  const handleBack = () => {
    setCurrentStep(p => Math.max(p - 1, 1));
  };

  const handleSkip = () => {
    if (currentStep === 1 && formData.businessName.length < 2) {
      toast.error('Business Name is required before skipping');
      return;
    }
    finishSetup();
  };

  const finishSetup = async () => {
    setLoading(true);
    const uid = sessionStorage.getItem('onboardingUid') || auth.currentUser?.uid;
    
    if (!uid) {
      toast.error('Session expired. Please log in again.');
      navigate('/auth/login');
      return;
    }

    try {
      // 1. Create Tenant Document
      await setDoc(doc(db, 'tenants', uid), {
        ...formData,
        createdAt: new Date().toISOString(),
        ownerId: uid
      });

      // 2. Update User Document
      await updateDoc(doc(db, 'users', uid), {
        onboardingComplete: true,
        tenantId: uid,
        updatedAt: new Date().toISOString()
      });

      // Also create a businessProfile subcollection for backward compatibility with Auth logic
      await setDoc(doc(db, 'users', uid, 'businessProfile', 'data'), {
        status: 'completed'
      });

      setSuccess(true);
      sessionStorage.removeItem('onboardingData');
      
      setTimeout(() => {
        navigate('/app/dashboard');
      }, 2000);
      
    } catch (error) {
      toast.error('Failed to save settings: ' + error.message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white/30 backdrop-blur-md flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-brand-purple/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-brand-yellow/10 rounded-full blur-[120px]" />

      <div className="w-full max-w-2xl z-10">
        
        {/* Header & Progress */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-black text-brand-navy mb-6 tracking-tight">Set up your workspace</h1>
          
          <div className="flex justify-between items-center relative max-w-md mx-auto">
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-brand-charcoal/10 -translate-y-1/2 rounded-full z-0" />
            <motion.div 
              className="absolute top-1/2 left-0 h-1 bg-brand-purple -translate-y-1/2 rounded-full z-0 transition-all duration-500"
              style={{ width: `${((currentStep - 1) / 3) * 100}%` }}
            />
            
            {STEPS.map((step) => (
              <div key={step.id} className="relative z-10 flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors duration-300 ${currentStep >= step.id ? 'bg-brand-purple text-white shadow-[0_0_15px_rgba(124,58,237,0.4)]' : 'bg-[#e0e5ec] text-brand-charcoal/50 border-2 border-[#d1d9e6] shadow-neu-light'}`}>
                  {currentStep > step.id ? <Check size={16} /> : step.id}
                </div>
                <span className={`absolute -bottom-6 text-[10px] uppercase font-bold whitespace-nowrap transition-colors ${currentStep >= step.id ? 'text-brand-purple' : 'text-brand-charcoal/40'}`}>
                  {step.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Wizard Card */}
        <div className="glass-panel p-8 mt-12 min-h-[400px] flex flex-col">
          {success ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              className="flex-1 flex flex-col items-center justify-center text-center"
            >
              <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-white mb-6 shadow-[0_0_30px_rgba(34,197,94,0.4)]">
                <Check size={40} strokeWidth={3} />
              </div>
              <h2 className="text-3xl font-bold text-brand-navy mb-2">You're All Set!</h2>
              <p className="text-brand-charcoal/70">Redirecting to your new dashboard...</p>
            </motion.div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="flex-1"
              >
                
                {/* STEP 1: BUSINESS IDENTITY */}
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-brand-navy">Business Identity</h2>
                    
                    <div>
                      <label className="text-sm font-semibold text-brand-charcoal mb-1.5 block">Business Name *</label>
                      <input 
                        type="text" value={formData.businessName} onChange={e => updateForm('businessName', e.target.value)}
                        placeholder="e.g. Sharma Textiles"
                        className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white focus:ring-2 focus:ring-brand-purple/30 outline-none transition-all shadow-sm"
                      />
                    </div>
                    
                    <div>
                      <label className="text-sm font-semibold text-brand-charcoal mb-1.5 block">Business Type</label>
                      <select 
                        value={formData.businessType} onChange={e => updateForm('businessType', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white focus:ring-2 focus:ring-brand-purple/30 outline-none transition-all shadow-sm appearance-none"
                      >
                        <option value="Retail Shop">Retail Shop</option>
                        <option value="Wholesale">Wholesale</option>
                        <option value="Service">Service</option>
                        <option value="Manufacturing">Manufacturing</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-sm font-semibold text-brand-charcoal mb-1.5 block">Business Logo <span className="text-brand-charcoal/40 font-normal">(Optional)</span></label>

                      {/* Hidden file input */}
                      <input
                        ref={logoInputRef}
                        type="file"
                        accept="image/png,image/jpeg,image/jpg,image/webp,image/svg+xml"
                        className="hidden"
                        onChange={e => handleLogoFile(e.target.files[0])}
                      />

                      {formData.logoBase64 ? (
                        /* Preview */
                        <div className="relative flex items-center gap-4 p-4 rounded-xl bg-white/50 border border-white shadow-sm">
                          <img src={formData.logoBase64} alt="Logo preview" className="w-20 h-20 object-contain rounded-lg border border-gray-200 bg-white p-1" />
                          <div className="flex-1">
                            <p className="font-bold text-brand-navy text-sm">Logo uploaded ✓</p>
                            <p className="text-xs text-brand-charcoal/50 mt-1">Will appear on invoices and portals</p>
                            <button
                              type="button"
                              onClick={() => logoInputRef.current.click()}
                              className="mt-2 text-xs font-bold text-brand-purple hover:underline flex items-center gap-1"
                            >
                              <Upload size={12} /> Change logo
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => updateForm('logoBase64', '')}
                            className="absolute top-2 right-2 p-1 rounded-full bg-gray-100 hover:bg-red-100 text-gray-400 hover:text-red-500 transition-colors"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      ) : (
                        /* Drop zone */
                        <div
                          onClick={() => logoInputRef.current.click()}
                          onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                          onDragLeave={() => setDragOver(false)}
                          onDrop={e => { e.preventDefault(); setDragOver(false); handleLogoFile(e.dataTransfer.files[0]); }}
                          className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all select-none ${
                            dragOver
                              ? 'border-brand-purple bg-brand-purple/10 scale-[1.01]'
                              : 'border-brand-charcoal/20 hover:border-brand-purple/50 hover:bg-white/30'
                          }`}
                        >
                          <ImagePlus size={32} className={`mx-auto mb-3 transition-colors ${dragOver ? 'text-brand-purple' : 'text-brand-charcoal/30'}`} />
                          <p className="text-sm font-semibold text-brand-purple mb-1">Click to upload or drag & drop</p>
                          <p className="text-xs text-brand-charcoal/50">PNG, JPG, WEBP, SVG · max 2 MB</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* STEP 2: FINANCIAL SETTINGS */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-brand-navy">Financial Settings</h2>
                    
                    <div>
                      <label className="text-sm font-semibold text-brand-charcoal mb-1.5 block">Primary Currency</label>
                      <select 
                        value={formData.currency} onChange={e => updateForm('currency', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white focus:ring-2 focus:ring-brand-purple/30 outline-none transition-all shadow-sm appearance-none"
                      >
                        <option value="INR">₹ Indian Rupee (INR)</option>
                        <option value="USD">$ US Dollar (USD)</option>
                        <option value="EUR">€ Euro (EUR)</option>
                        <option value="GBP">£ British Pound (GBP)</option>
                        <option value="AED">د.إ UAE Dirham (AED)</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-sm font-semibold text-brand-charcoal mb-1.5 block flex justify-between items-center">
                        <span>Default GST Rate (%)</span>
                        <div className="flex gap-1.5">
                          {['0', '5', '12', '18', '28'].map(rate => (
                            <button 
                              key={rate} type="button" onClick={() => updateForm('gstRate', rate)}
                              className={`px-2 py-0.5 rounded text-xs font-bold ${formData.gstRate === rate ? 'bg-brand-purple text-white' : 'bg-white text-brand-charcoal/60 hover:bg-brand-purple/10'}`}
                            >
                              {rate}%
                            </button>
                          ))}
                        </div>
                      </label>
                      <input 
                        type="number" value={formData.gstRate} onChange={e => updateForm('gstRate', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white focus:ring-2 focus:ring-brand-purple/30 outline-none transition-all shadow-sm"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-semibold text-brand-charcoal mb-1.5 block">Financial Year Start</label>
                      <select 
                        value={formData.fyStart} onChange={e => updateForm('fyStart', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white focus:ring-2 focus:ring-brand-purple/30 outline-none transition-all shadow-sm appearance-none"
                      >
                        <option value="April">April 1st (India Standard)</option>
                        <option value="January">January 1st (Global Standard)</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* STEP 3: LOCALIZATION */}
                {currentStep === 3 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-brand-navy">Localization</h2>
                    
                    <div>
                      <label className="text-sm font-semibold text-brand-charcoal mb-1.5 block">Timezone</label>
                      <input 
                        type="text" value={formData.timezone} readOnly
                        className="w-full px-4 py-3 rounded-xl bg-white/30 border border-white/50 text-brand-charcoal/70 outline-none shadow-sm cursor-not-allowed"
                      />
                      <p className="text-xs text-brand-charcoal/50 mt-1">Auto-detected from your browser</p>
                    </div>

                    <div>
                      <label className="text-sm font-semibold text-brand-charcoal mb-3 block">Date Format</label>
                      <div className="grid grid-cols-3 gap-3">
                        {['DD/MM/YYYY', 'MM/DD/YYYY', 'YYYY-MM-DD'].map(fmt => (
                          <div 
                            key={fmt}
                            onClick={() => updateForm('dateFormat', fmt)}
                            className={`p-3 rounded-xl border text-center cursor-pointer transition-all text-sm font-bold ${formData.dateFormat === fmt ? 'border-brand-purple bg-brand-purple/10 text-brand-purple' : 'border-transparent bg-white/50 text-brand-charcoal hover:bg-white/80'}`}
                          >
                            {fmt}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-semibold text-brand-charcoal mb-1.5 block">System Language</label>
                      <select disabled className="w-full px-4 py-3 rounded-xl bg-white/30 border border-white/50 text-brand-charcoal/70 outline-none shadow-sm appearance-none cursor-not-allowed">
                        <option>English (More languages coming soon)</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* STEP 4: INITIAL INVENTORY */}
                {currentStep === 4 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-brand-navy">Final Details</h2>
                    
                    <div>
                      <label className="text-sm font-semibold text-brand-charcoal mb-1.5 block flex justify-between">
                        <span>Approximate Product Count</span>
                        <span className="text-brand-purple font-bold">{formData.productCount}{formData.productCount >= 500 ? '+' : ''} items</span>
                      </label>
                      <input 
                        type="range" min="0" max="500" step="10" 
                        value={formData.productCount} onChange={e => updateForm('productCount', parseInt(e.target.value))}
                        className="w-full accent-brand-purple mt-2"
                      />
                    </div>

                    <div className="p-4 rounded-xl bg-white/50 border border-white flex items-center justify-between shadow-sm">
                      <div>
                        <p className="font-bold text-brand-navy text-sm">Manage Stock Levels?</p>
                        <p className="text-xs text-brand-charcoal/60 mt-0.5">Track inventory and receive reorder alerts</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" checked={formData.manageStock} onChange={e => updateForm('manageStock', e.target.checked)} />
                        <div className="w-11 h-6 bg-brand-charcoal/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-purple"></div>
                      </label>
                    </div>

                    <div className="p-4 rounded-xl bg-white/50 border border-white flex items-center justify-between shadow-sm">
                      <div>
                        <p className="font-bold text-brand-navy text-sm">Sell on Credit?</p>
                        <p className="text-xs text-brand-charcoal/60 mt-0.5">Enable the credit ledger and outstanding management</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" checked={formData.sellCredit} onChange={e => updateForm('sellCredit', e.target.checked)} />
                        <div className="w-11 h-6 bg-brand-charcoal/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-purple"></div>
                      </label>
                    </div>

                    {/* Summary Box */}
                    <div className="p-4 rounded-xl bg-brand-purple/5 border border-brand-purple/20 mt-4">
                      <h4 className="text-xs font-bold text-brand-purple uppercase tracking-wider mb-2">Configuration Summary</h4>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div className="text-brand-charcoal/70">Name:</div><div className="font-semibold text-brand-navy truncate">{formData.businessName || 'Not Set'}</div>
                        <div className="text-brand-charcoal/70">Type:</div><div className="font-semibold text-brand-navy truncate">{formData.businessType}</div>
                        <div className="text-brand-charcoal/70">Currency/Tax:</div><div className="font-semibold text-brand-navy truncate">{formData.currency} / {formData.gstRate}%</div>
                      </div>
                    </div>

                  </div>
                )}

              </motion.div>
            </AnimatePresence>
          )}

          {/* Footer Controls */}
          {!success && (
            <div className="mt-auto pt-8 flex items-center justify-between border-t border-brand-charcoal/10">
              {currentStep > 1 ? (
                <button 
                  onClick={handleBack} disabled={loading}
                  className="px-6 py-2.5 rounded-xl font-bold text-brand-charcoal border-2 border-brand-charcoal/20 hover:bg-brand-charcoal/5 transition-all"
                >
                  Back
                </button>
              ) : (
                <button 
                  onClick={handleSkip} disabled={loading}
                  className="px-4 py-2.5 text-sm font-semibold text-brand-charcoal/60 hover:text-brand-purple transition-colors"
                >
                  Skip for now
                </button>
              )}

              {currentStep < 4 ? (
                <button 
                  onClick={handleNext} disabled={loading}
                  className="px-8 py-2.5 rounded-xl font-bold bg-brand-navy text-white shadow-neu-dark hover:bg-brand-purple transition-all"
                >
                  Next
                </button>
              ) : (
                <button 
                  onClick={finishSetup} disabled={loading}
                  className="px-8 py-2.5 rounded-xl font-bold bg-gradient-to-r from-brand-purple to-indigo-600 text-white shadow-[0_4px_15px_rgba(124,58,237,0.3)] hover:shadow-[0_4px_25px_rgba(124,58,237,0.5)] hover:scale-105 transition-all flex items-center gap-2"
                >
                  {loading ? 'Saving...' : 'Finish Setup'}
                </button>
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Onboarding;
