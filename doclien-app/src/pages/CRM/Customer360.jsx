import React, { useState } from 'react';
import { User, Phone, Mail, MapPin, Building2, Calendar, CreditCard, Clock, FileText, IndianRupee, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MOCK_CUSTOMER = {
  id: 'C-10042',
  name: 'Rahul Sharma',
  company: 'TechNova Solutions',
  phone: '+91 98765 43210',
  email: 'rahul.s@technova.in',
  address: 'Level 4, Innovator Bldg, Cyber City, Gurugram',
  status: 'Active',
  joined: 'March 15, 2024',
  ltv: 450000,
  outstanding: 15000,
  tier: 'Gold',
};

const Customer360 = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'transactions', label: 'Transactions', icon: FileText },
    { id: 'credit', label: 'Credit & Payments', icon: IndianRupee },
    { id: 'notes', label: 'Notes', icon: MessageSquare },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Profile Header */}
      <div className="glass-panel p-6 shadow-neu-light flex flex-col md:flex-row gap-6 items-center md:items-start relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-5 w-64 h-64 bg-brand-purple rounded-full blur-3xl mix-blend-multiply pointer-events-none"></div>
        
        <div className="w-24 h-24 rounded-3xl bg-brand-purple/10 text-brand-purple flex items-center justify-center text-4xl font-black shadow-inner border-4 border-white flex-shrink-0 z-10">
          {MOCK_CUSTOMER.name.charAt(0)}
        </div>

        <div className="flex-1 text-center md:text-left z-10">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
            <div>
              <h1 className="text-3xl font-black text-brand-navy leading-tight">{MOCK_CUSTOMER.name}</h1>
              <p className="text-brand-charcoal/60 font-semibold flex items-center justify-center md:justify-start gap-1"><Building2 size={16}/> {MOCK_CUSTOMER.company}</p>
            </div>
            <div className="flex gap-2 mt-4 md:mt-0 justify-center">
              <span className="px-3 py-1 bg-green-100 text-green-700 font-bold text-xs rounded-full uppercase tracking-wider">{MOCK_CUSTOMER.status}</span>
              <span className="px-3 py-1 bg-yellow-100 text-yellow-700 font-bold text-xs rounded-full uppercase tracking-wider">{MOCK_CUSTOMER.tier} Tier</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-brand-charcoal/80 font-medium">
            <span className="flex items-center gap-2"><Phone size={14} className="text-brand-purple" /> {MOCK_CUSTOMER.phone}</span>
            <span className="flex items-center gap-2"><Mail size={14} className="text-brand-purple" /> {MOCK_CUSTOMER.email}</span>
            <span className="flex items-center gap-2"><MapPin size={14} className="text-brand-purple" /> {MOCK_CUSTOMER.address}</span>
          </div>
        </div>
      </div>

      {/* KPI Ribbon */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-5 border-l-4 border-brand-purple">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Lifetime Value (LTV)</p>
          <p className="text-2xl font-black text-brand-navy">₹{MOCK_CUSTOMER.ltv.toLocaleString()}</p>
        </div>
        <div className="glass-card p-5 border-l-4 border-orange-500">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Outstanding Credit</p>
          <p className="text-2xl font-black text-orange-600">₹{MOCK_CUSTOMER.outstanding.toLocaleString()}</p>
        </div>
        <div className="glass-card p-5 border-l-4 border-blue-500">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Customer Since</p>
          <p className="text-lg font-black text-brand-navy mt-1 flex items-center gap-1"><Calendar size={18} className="text-blue-500"/> {MOCK_CUSTOMER.joined}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="glass-panel overflow-hidden">
        <div className="flex overflow-x-auto border-b border-brand-charcoal/10 bg-white/40">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-4 font-bold text-sm transition-colors whitespace-nowrap ${activeTab === tab.id ? 'text-brand-purple border-b-2 border-brand-purple bg-white/50' : 'text-gray-500 hover:text-brand-navy hover:bg-white/30'}`}
            >
              <tab.icon size={16} /> {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6 bg-white/20 min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'overview' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-bold text-brand-navy mb-4 border-b border-gray-200 pb-2">Recent Activity</h3>
                    <div className="space-y-6">
                      <div className="flex gap-4">
                        <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0"><FileText size={18}/></div>
                        <div><p className="font-bold text-brand-navy">Invoice INV-1045 Generated</p><p className="text-sm text-gray-500">Value: ₹45,000</p><p className="text-xs text-gray-400 mt-1">Today, 10:30 AM</p></div>
                      </div>
                      <div className="flex gap-4">
                        <div className="w-10 h-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center flex-shrink-0"><IndianRupee size={18}/></div>
                        <div><p className="font-bold text-brand-navy">Payment Received</p><p className="text-sm text-gray-500">₹10,000 via UPI</p><p className="text-xs text-gray-400 mt-1">Yesterday, 02:15 PM</p></div>
                      </div>
                      <div className="flex gap-4">
                        <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center flex-shrink-0"><Phone size={18}/></div>
                        <div><p className="font-bold text-brand-navy">Support Call</p><p className="text-sm text-gray-500">Discussed upcoming renewal</p><p className="text-xs text-gray-400 mt-1">Oct 12, 11:00 AM</p></div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-brand-navy mb-4 border-b border-gray-200 pb-2">At a Glance</h3>
                    <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm space-y-4">
                      <div className="flex justify-between"><span className="text-gray-500">Total Orders</span><span className="font-bold">42</span></div>
                      <div className="flex justify-between"><span className="text-gray-500">Average Order Value</span><span className="font-bold">₹10,714</span></div>
                      <div className="flex justify-between"><span className="text-gray-500">Last Order Date</span><span className="font-bold">Today</span></div>
                      <div className="flex justify-between"><span className="text-gray-500">Primary Sales Rep</span><span className="font-bold text-brand-purple">Vikram Joshi</span></div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'transactions' && (
                <div>
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-gray-200 text-gray-500 uppercase tracking-wider text-xs">
                        <th className="pb-3 px-4">Date</th>
                        <th className="pb-3 px-4">Invoice #</th>
                        <th className="pb-3 px-4">Amount</th>
                        <th className="pb-3 px-4">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      <tr className="hover:bg-white/50">
                        <td className="py-3 px-4">Oct 24, 2026</td>
                        <td className="py-3 px-4 font-bold text-brand-purple cursor-pointer">INV-1045</td>
                        <td className="py-3 px-4 font-semibold">₹45,000</td>
                        <td className="py-3 px-4"><span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-bold">Unpaid</span></td>
                      </tr>
                      <tr className="hover:bg-white/50">
                        <td className="py-3 px-4">Sep 15, 2026</td>
                        <td className="py-3 px-4 font-bold text-brand-purple cursor-pointer">INV-0982</td>
                        <td className="py-3 px-4 font-semibold">₹12,500</td>
                        <td className="py-3 px-4"><span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-bold">Paid</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'credit' && (
                <div className="text-center py-10">
                  <CreditCard size={48} className="mx-auto text-gray-300 mb-4" />
                  <h3 className="font-bold text-xl text-brand-navy">Credit Management</h3>
                  <p className="text-gray-500 mb-6">Current Outstanding: ₹15,000</p>
                  <button className="px-6 py-2 bg-brand-navy text-white font-bold rounded-lg hover:bg-brand-purple">Record Payment</button>
                </div>
              )}

              {activeTab === 'notes' && (
                <div>
                  <textarea rows="4" className="w-full p-4 rounded-xl border border-gray-200 outline-none focus:border-brand-purple mb-4" placeholder="Add a note about this customer..."></textarea>
                  <button className="px-6 py-2 bg-brand-purple text-white font-bold rounded-lg mb-8">Save Note</button>
                  
                  <div className="space-y-4">
                    <div className="p-4 bg-yellow-50 border border-yellow-100 rounded-xl">
                      <p className="text-sm font-semibold text-brand-navy mb-2">Prefers to be contacted via WhatsApp for delivery updates.</p>
                      <p className="text-xs text-gray-500">Added by Vikram Joshi - Sep 10, 2026</p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

    </div>
  );
};

export default Customer360;
