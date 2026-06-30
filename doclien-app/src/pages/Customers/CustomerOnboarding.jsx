import React, { useState } from 'react';
import { UserPlus, User, Building2, CreditCard, CheckCircle, ChevronRight, ChevronLeft, Save } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const STEPS = [
  { id: 1, title: 'Personal Info', icon: User },
  { id: 2, title: 'Business Profile', icon: Building2 },
  { id: 3, title: 'Financial Setup', icon: CreditCard },
];

const CustomerOnboarding = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', gender: 'Male',
    companyName: '', gstin: '', businessType: 'Retail', street: '', city: '', state: '', pincode: '',
    creditLimit: '0', paymentTerms: 'Cash', tags: []
  });

  const updateForm = (field, value) => setFormData(prev => ({ ...prev, [field]: value }));

  const handleNext = () => {
    if (currentStep === 1 && (!formData.name || !formData.phone)) return toast.error('Name and Phone are required.');
    if (currentStep === 2 && !formData.companyName) return toast.error('Company Name is required for B2B.');
    
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleComplete = () => {
    toast.success('Customer Onboarded Successfully!');
    // Redirect logic would go here.
  };

  const toggleTag = (tag) => {
    const tags = formData.tags;
    if(tags.includes(tag)) updateForm('tags', tags.filter(t => t !== tag));
    else updateForm('tags', [...tags, tag]);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><UserPlus className="text-brand-purple" /> New Customer Wizard</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Guided step-by-step process for onboarding B2B clients.</p>
        </div>
      </div>

      <div className="glass-panel p-8 shadow-neu-light">
        
        {/* Stepper Header */}
        <div className="flex justify-between items-center mb-10 relative">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -z-10 -translate-y-1/2 rounded-full"></div>
          <div className="absolute top-1/2 left-0 h-1 bg-brand-purple -z-10 -translate-y-1/2 rounded-full transition-all duration-500" style={{ width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%` }}></div>
          
          {STEPS.map(step => (
            <div key={step.id} className="flex flex-col items-center">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center font-black transition-all duration-300 ${
                currentStep >= step.id ? 'bg-brand-purple text-white shadow-md scale-110' : 'bg-gray-200 text-gray-500'
              }`}>
                {currentStep > step.id ? <CheckCircle size={24} /> : <step.icon size={20} />}
              </div>
              <span className={`mt-2 text-xs font-bold ${currentStep >= step.id ? 'text-brand-purple' : 'text-gray-400'}`}>{step.title}</span>
            </div>
          ))}
        </div>

        {/* Wizard Content */}
        <div className="bg-white/60 rounded-2xl p-6 border border-gray-100 min-h-[350px]">
          <AnimatePresence mode="wait">
            
            {currentStep === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <h3 className="font-bold text-xl text-brand-navy border-b border-gray-200 pb-2">Primary Contact Info</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Full Name *</label>
                    <input required type="text" value={formData.name} onChange={e => updateForm('name', e.target.value)} className="w-full px-4 py-3 border rounded-xl focus:border-brand-purple outline-none" placeholder="Contact Person Name" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Phone Number *</label>
                    <input required type="tel" value={formData.phone} onChange={e => updateForm('phone', e.target.value)} className="w-full px-4 py-3 border rounded-xl focus:border-brand-purple outline-none" placeholder="+91..." />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Email Address</label>
                    <input type="email" value={formData.email} onChange={e => updateForm('email', e.target.value)} className="w-full px-4 py-3 border rounded-xl focus:border-brand-purple outline-none" placeholder="name@company.com" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Gender</label>
                    <select value={formData.gender} onChange={e => updateForm('gender', e.target.value)} className="w-full px-4 py-3 border rounded-xl bg-white focus:border-brand-purple outline-none">
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
              </motion.div>
            )}

            {currentStep === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <h3 className="font-bold text-xl text-brand-navy border-b border-gray-200 pb-2">Business Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Company / Legal Name *</label>
                    <input required type="text" value={formData.companyName} onChange={e => updateForm('companyName', e.target.value)} className="w-full px-4 py-3 border rounded-xl focus:border-brand-purple outline-none" placeholder="e.g. Acme Corp" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">GSTIN Number</label>
                    <input type="text" value={formData.gstin} onChange={e => updateForm('gstin', e.target.value.toUpperCase())} className="w-full px-4 py-3 border rounded-xl uppercase font-mono text-sm focus:border-brand-purple outline-none" placeholder="29XXXXX0000X1Z5" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Business Type</label>
                  <select value={formData.businessType} onChange={e => updateForm('businessType', e.target.value)} className="w-full px-4 py-3 border rounded-xl bg-white focus:border-brand-purple outline-none">
                    <option>Retail</option>
                    <option>Wholesale</option>
                    <option>Distributor</option>
                    <option>Corporate</option>
                  </select>
                </div>
                <div className="space-y-4">
                  <label className="block text-xs font-bold text-gray-500">Billing Address</label>
                  <input type="text" value={formData.street} onChange={e => updateForm('street', e.target.value)} className="w-full px-4 py-3 border rounded-xl focus:border-brand-purple outline-none" placeholder="Street Address" />
                  <div className="grid grid-cols-3 gap-4">
                    <input type="text" value={formData.city} onChange={e => updateForm('city', e.target.value)} className="w-full px-4 py-3 border rounded-xl focus:border-brand-purple outline-none" placeholder="City" />
                    <input type="text" value={formData.state} onChange={e => updateForm('state', e.target.value)} className="w-full px-4 py-3 border rounded-xl focus:border-brand-purple outline-none" placeholder="State" />
                    <input type="text" value={formData.pincode} onChange={e => updateForm('pincode', e.target.value)} className="w-full px-4 py-3 border rounded-xl focus:border-brand-purple outline-none" placeholder="PIN Code" />
                  </div>
                </div>
              </motion.div>
            )}

            {currentStep === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <h3 className="font-bold text-xl text-brand-navy border-b border-gray-200 pb-2">Financial Settings</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-brand-purple mb-1">Approved Credit Limit (₹)</label>
                    <input type="number" min="0" value={formData.creditLimit} onChange={e => updateForm('creditLimit', e.target.value)} className="w-full px-4 py-3 border-2 border-brand-purple/30 focus:border-brand-purple rounded-xl font-black text-lg outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Payment Terms</label>
                    <select value={formData.paymentTerms} onChange={e => updateForm('paymentTerms', e.target.value)} className="w-full px-4 py-3 border rounded-xl bg-white focus:border-brand-purple outline-none">
                      <option value="Cash">Cash / Immediate</option>
                      <option value="Net-7">Net-7 (7 Days)</option>
                      <option value="Net-15">Net-15 (15 Days)</option>
                      <option value="Net-30">Net-30 (30 Days)</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-3">Customer Tags / Segmentation</label>
                  <div className="flex flex-wrap gap-2">
                    {['VIP', 'Wholesale', 'Retail', 'New', 'Key Account'].map(tag => (
                      <button 
                        key={tag}
                        onClick={() => toggleTag(tag)}
                        className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                          formData.tags.includes(tag) ? 'bg-brand-purple text-white shadow-md' : 'bg-white border border-gray-200 text-gray-500 hover:bg-gray-50'
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl flex gap-3 text-blue-800 text-sm mt-4">
                  <CheckCircle size={20} className="flex-shrink-0 text-blue-500" />
                  <p>Upon completion, the customer will be added to the database and will be available for invoicing immediately.</p>
                </div>
              </motion.div>
            )}
            
          </AnimatePresence>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
          <button 
            onClick={handlePrev} 
            disabled={currentStep === 1}
            className={`px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all ${currentStep === 1 ? 'opacity-0 cursor-default' : 'bg-white border border-gray-200 text-brand-charcoal hover:bg-gray-50'}`}
          >
            <ChevronLeft size={18} /> Previous
          </button>

          {currentStep < 3 ? (
            <button onClick={handleNext} className="px-6 py-3 bg-brand-navy text-white rounded-xl font-bold flex items-center gap-2 shadow-neu-dark hover:bg-brand-purple transition-all">
              Next Step <ChevronRight size={18} />
            </button>
          ) : (
            <button onClick={handleComplete} className="px-8 py-3 bg-green-500 text-white rounded-xl font-black text-lg flex items-center gap-2 shadow-neu-dark hover:bg-green-600 transition-all">
              <Save size={20} /> Complete Onboarding
            </button>
          )}
        </div>

      </div>
    </div>
  );
};

export default CustomerOnboarding;
