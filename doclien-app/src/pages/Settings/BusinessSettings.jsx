import React, { useState } from 'react';
import { Settings, Upload, Save, Building2, Receipt, Palette } from 'lucide-react';
import toast from 'react-hot-toast';

const BusinessSettings = () => {
  const [activeTab, setActiveTab] = useState('General');
  const [general, setGeneral] = useState({
    name: 'DoClien Innovations', cin: 'U72900KA2026PTC123456',
    address: '123, Cyber Hub, MG Road\nGurugram, Haryana - 122002\nIndia',
    email: 'hello@doclien.com', phone: '+91 98765 43210',
  });
  const [tax, setTax] = useState({ gstin: '07AABCF0000A1Z5', rate: 18, prefix: 'INV-2026-', terms: '1. Payment is due within 15 days.\n2. Late payments are subject to 1.5% interest per month.\n3. All disputes subject to Gurugram jurisdiction.' });

  const handleSave = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    toast.success(`Settings saved for "${general.name}"`);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><Settings className="text-brand-purple" /> Business Settings</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Manage global configuration, branding, and tax defaults.</p>
        </div>
        <button onClick={handleSave} className="flex items-center gap-2 px-6 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all">
          <Save size={16} /> Save Settings
        </button>
      </div>

      <div className="flex gap-8">
        {/* Sidebar Nav */}
        <div className="w-64 shrink-0 space-y-2">
          {['General', 'Branding', 'Tax & Invoicing', 'Integrations'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`w-full text-left p-4 font-bold rounded-xl transition-all ${
                activeTab === tab ? 'bg-brand-purple text-white shadow-md' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              {tab === 'General' && <Building2 size={16} className="inline mr-2"/>}
              {tab === 'Branding' && <Palette size={16} className="inline mr-2"/>}
              {tab === 'Tax & Invoicing' && <Receipt size={16} className="inline mr-2"/>}
              {tab === 'Integrations' && <Settings size={16} className="inline mr-2"/>}
              {tab}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-white rounded-2xl shadow-neu-light border border-gray-200 p-8">
          
          {activeTab === 'General' && (
            <form className="space-y-6" onSubmit={handleSave}>
              <h2 className="text-xl font-black text-brand-navy mb-6 border-b border-gray-100 pb-2">Company Profile</h2>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Company Name</label>
                  <input type="text" value={general.name} onChange={e => setGeneral(g => ({ ...g, name: e.target.value }))} className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-brand-purple font-semibold" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Registration Number (CIN/LLPIN)</label>
                  <input type="text" value={general.cin} onChange={e => setGeneral(g => ({ ...g, cin: e.target.value }))} className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-brand-purple font-semibold" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Registered Address</label>
                <textarea rows="3" value={general.address} onChange={e => setGeneral(g => ({ ...g, address: e.target.value }))} className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-brand-purple font-semibold resize-none" />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Primary Email</label>
                  <input type="email" value={general.email} onChange={e => setGeneral(g => ({ ...g, email: e.target.value }))} className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-brand-purple font-semibold" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Phone Number</label>
                  <input type="text" value={general.phone} onChange={e => setGeneral(g => ({ ...g, phone: e.target.value }))} className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-brand-purple font-semibold" />
                </div>
              </div>
            </form>
          )}

          {activeTab === 'Branding' && (
            <div className="space-y-6">
              <h2 className="text-xl font-black text-brand-navy mb-6 border-b border-gray-100 pb-2">Logos & Colors</h2>
              
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-2">Company Logo (Used on Invoices & Portals)</label>
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 bg-brand-purple/10 border-2 border-brand-purple rounded-2xl flex items-center justify-center text-brand-purple font-black text-2xl">
                    DC
                  </div>
                  <button type="button" onClick={() => toast('Logo upload coming soon!', { icon: '📁' })} className="px-4 py-2 border border-gray-300 rounded-lg font-bold text-gray-600 hover:bg-gray-50 flex items-center gap-2">
                    <Upload size={16}/> Upload New Logo
                  </button>
                </div>
              </div>

              <div className="pt-6 border-t border-gray-100">
                <label className="block text-xs font-bold text-gray-500 mb-2">Primary Brand Color</label>
                <div className="flex items-center gap-4">
                  <input type="color" defaultValue="#6f42c1" className="w-12 h-12 rounded cursor-pointer" />
                  <span className="font-mono text-sm font-bold text-gray-600">#6F42C1 (Imperial Purple)</span>
                </div>
                <p className="text-xs text-gray-400 mt-2">This color will be used for buttons, links, and accents across customer-facing portals.</p>
              </div>
            </div>
          )}

          {activeTab === 'Tax & Invoicing' && (
            <div className="space-y-6">
              <h2 className="text-xl font-black text-brand-navy mb-6 border-b border-gray-100 pb-2">Tax Defaults</h2>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Tax ID / GSTIN</label>
                  <input type="text" value={tax.gstin} onChange={e => setTax(t => ({ ...t, gstin: e.target.value }))} className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-brand-purple font-semibold" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Default Tax Rate (%)</label>
                  <input type="number" value={tax.rate} onChange={e => setTax(t => ({ ...t, rate: e.target.value }))} className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-brand-purple font-semibold" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Invoice Prefix</label>
                <input type="text" value={tax.prefix} onChange={e => setTax(t => ({ ...t, prefix: e.target.value }))} className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-brand-purple font-semibold" />
              </div>
              
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Invoice Terms & Conditions (Default)</label>
                <textarea rows="4" value={tax.terms} onChange={e => setTax(t => ({ ...t, terms: e.target.value }))} className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-brand-purple font-semibold resize-none" />
              </div>
            </div>
          )}

          {activeTab === 'Integrations' && (

            <div className="space-y-4">
              <h2 className="text-xl font-black text-brand-navy mb-6 border-b border-gray-100 pb-2">API & Webhooks</h2>
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-brand-navy">Stripe Payment Gateway</h3>
                  <p className="text-xs text-gray-500">Accept credit cards on invoices.</p>
                </div>
                <button className="px-4 py-1.5 bg-green-100 text-green-700 font-bold rounded shadow-sm text-sm">Connected</button>
              </div>
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-brand-navy">Twilio SMS</h3>
                  <p className="text-xs text-gray-500">Send SMS campaigns and notifications.</p>
                </div>
                <button className="px-4 py-1.5 bg-brand-navy text-white font-bold rounded shadow-sm text-sm">Connect</button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default BusinessSettings;
