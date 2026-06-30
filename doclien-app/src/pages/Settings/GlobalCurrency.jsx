import React, { useState } from 'react';
import { Globe, IndianRupee, DollarSign, Save, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';

const GlobalCurrency = () => {
  const [rates, setRates] = useState({ usd: 83.45, eur: 90.12, gbp: 105.67 });

  const handleSave = () => {
    toast.success('Localization and currency settings updated.');
  };

  const fetchLiveRates = () => {
    toast.success('Live exchange rates fetched successfully!');
    setRates({ usd: 83.50, eur: 90.20, gbp: 105.80 });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><Globe className="text-brand-purple" /> Localization & Currency</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Configure timezone, base currency, and exchange rates.</p>
        </div>
        <button onClick={handleSave} className="flex items-center gap-2 px-6 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all">
          <Save size={16} /> Save Settings
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Localization Settings */}
        <div className="bg-white rounded-2xl shadow-neu-light border border-gray-200 p-8 space-y-6">
          <h2 className="text-xl font-black text-brand-navy border-b border-gray-100 pb-2">Region Settings</h2>
          
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">Timezone</label>
            <select className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none bg-white font-semibold">
              <option>(GMT+05:30) Asia/Kolkata (IST)</option>
              <option>(GMT+00:00) Europe/London</option>
              <option>(GMT-05:00) America/New_York (EST)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">Date Format</label>
            <select className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none bg-white font-semibold">
              <option>DD/MM/YYYY (e.g. 21/06/2026)</option>
              <option>MM/DD/YYYY (e.g. 06/21/2026)</option>
              <option>YYYY-MM-DD (e.g. 2026-06-21)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">Number Formatting (Separators)</label>
            <select className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none bg-white font-semibold">
              <option>Indian System (1,00,000.00)</option>
              <option>International (100,000.00)</option>
              <option>European (100.000,00)</option>
            </select>
          </div>
        </div>

        {/* Currency Settings */}
        <div className="bg-white rounded-2xl shadow-neu-light border border-gray-200 p-8 space-y-6">
          <div className="flex justify-between items-center border-b border-gray-100 pb-2">
            <h2 className="text-xl font-black text-brand-navy">Base Currency</h2>
          </div>
          
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">System Base Currency</label>
            <select className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none bg-white font-semibold mb-2">
              <option>INR - Indian Rupee (₹)</option>
              <option>USD - US Dollar ($)</option>
            </select>
            <p className="text-xs text-gray-400 font-bold">Note: Changing the base currency will not retroactively recalculate old invoices.</p>
          </div>

          <div className="pt-4 border-t border-gray-100">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-brand-navy text-sm uppercase tracking-widest">Exchange Rates</h3>
              <button onClick={fetchLiveRates} className="text-brand-purple hover:bg-brand-purple/10 px-2 py-1 rounded text-xs font-bold flex items-center gap-1 transition-colors">
                <RefreshCw size={12}/> Fetch Live
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-4 bg-gray-50 p-3 rounded-xl border border-gray-100">
                <div className="w-8 h-8 bg-green-100 text-green-600 rounded flex items-center justify-center font-black"><DollarSign size={16}/></div>
                <div className="flex-1">
                  <p className="text-xs font-bold text-gray-500">1 USD =</p>
                  <input type="number" value={rates.usd} onChange={(e)=>setRates({...rates, usd: parseFloat(e.target.value)})} className="bg-transparent font-black text-brand-navy outline-none w-full" />
                </div>
                <div className="text-gray-400 font-bold">INR</div>
              </div>
              <div className="flex items-center gap-4 bg-gray-50 p-3 rounded-xl border border-gray-100">
                <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded flex items-center justify-center font-black">€</div>
                <div className="flex-1">
                  <p className="text-xs font-bold text-gray-500">1 EUR =</p>
                  <input type="number" value={rates.eur} onChange={(e)=>setRates({...rates, eur: parseFloat(e.target.value)})} className="bg-transparent font-black text-brand-navy outline-none w-full" />
                </div>
                <div className="text-gray-400 font-bold">INR</div>
              </div>
              <div className="flex items-center gap-4 bg-gray-50 p-3 rounded-xl border border-gray-100">
                <div className="w-8 h-8 bg-orange-100 text-orange-600 rounded flex items-center justify-center font-black">£</div>
                <div className="flex-1">
                  <p className="text-xs font-bold text-gray-500">1 GBP =</p>
                  <input type="number" value={rates.gbp} onChange={(e)=>setRates({...rates, gbp: parseFloat(e.target.value)})} className="bg-transparent font-black text-brand-navy outline-none w-full" />
                </div>
                <div className="text-gray-400 font-bold">INR</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default GlobalCurrency;
