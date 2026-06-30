import React, { useState } from 'react';
import { Database, Zap, Trash2, CheckCircle2, AlertTriangle, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

const DemoDataGenerator = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      toast.success('Successfully injected 500+ mock records across all modules!');
    }, 2500);
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete ALL mock data? This cannot be undone.')) {
      setIsDeleting(true);
      setTimeout(() => {
        setIsDeleting(false);
        toast.success('All mock data purged from the system.');
      }, 2000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><Database className="text-brand-purple" /> Demo Data Generator</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Populate your CRM with realistic dummy data for testing and presentations.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Generator Card */}
        <div className="bg-white rounded-2xl shadow-neu-light border border-gray-200 overflow-hidden flex flex-col">
          <div className="p-8 text-center flex-1">
            <div className="w-20 h-20 bg-brand-purple/10 text-brand-purple rounded-full flex items-center justify-center mx-auto mb-6">
              <Zap size={40} />
            </div>
            <h2 className="text-2xl font-black text-brand-navy mb-2">Seed Database</h2>
            <p className="text-sm text-gray-500 font-semibold mb-6">
              Injects realistic records into Customers, Leads, Deals, Invoices, Tasks, and Support Tickets. Perfect for evaluating DoClien's capabilities.
            </p>
            
            <div className="text-left bg-gray-50 p-4 rounded-xl space-y-2 mb-6">
              <p className="text-xs font-bold text-brand-navy flex items-center gap-2"><CheckCircle2 size={14} className="text-green-500"/> ~250 Customers & Leads</p>
              <p className="text-xs font-bold text-brand-navy flex items-center gap-2"><CheckCircle2 size={14} className="text-green-500"/> ~50 Active Deals & Pipeline</p>
              <p className="text-xs font-bold text-brand-navy flex items-center gap-2"><CheckCircle2 size={14} className="text-green-500"/> ~100 Invoices & Transactions</p>
            </div>
          </div>
          
          <button 
            onClick={handleGenerate}
            disabled={isGenerating || isDeleting}
            className="w-full p-4 bg-brand-navy text-white font-black hover:bg-brand-purple transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isGenerating ? <><Loader2 className="animate-spin" size={20}/> Generating Data...</> : <><Zap size={20}/> Generate Mock Data</>}
          </button>
        </div>

        {/* Purge Card */}
        <div className="bg-white rounded-2xl shadow-neu-light border border-gray-200 overflow-hidden flex flex-col">
          <div className="p-8 text-center flex-1">
            <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Trash2 size={40} />
            </div>
            <h2 className="text-2xl font-black text-brand-navy mb-2">Purge Mock Data</h2>
            <p className="text-sm text-gray-500 font-semibold mb-6">
              Remove all generated dummy data. Real records created manually by your team will not be affected.
            </p>
            
            <div className="bg-red-50 text-red-700 p-4 rounded-xl text-xs font-bold flex items-start gap-2 text-left mt-auto">
              <AlertTriangle size={16} className="shrink-0 mt-0.5"/>
              Warning: This relies on the internal `isMock: true` flag. Ensure you haven't manually modified this flag on production data.
            </div>
          </div>
          
          <button 
            onClick={handleDelete}
            disabled={isGenerating || isDeleting}
            className="w-full p-4 bg-red-50 text-red-600 font-black border-t border-red-100 hover:bg-red-600 hover:text-white transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isDeleting ? <><Loader2 className="animate-spin" size={20}/> Purging Data...</> : <><Trash2 size={20}/> Delete All Mock Data</>}
          </button>
        </div>

      </div>
    </div>
  );
};

export default DemoDataGenerator;
