import React, { useState } from 'react';
import { Award, Settings, Gift, Clock, Shield, Search } from 'lucide-react';

const MOCK_CUSTOMERS = [];

const MOCK_HISTORY = [];

const LoyaltyProgram = () => {
  const [pointsPerRupee, setPointsPerRupee] = useState(1);
  const [tiers, setTiers] = useState({
    bronze: { minSpent: 0, multiplier: 1 },
    silver: { minSpent: 50000, multiplier: 1.5 },
    gold: { minSpent: 200000, multiplier: 2 },
  });
  const [activeTab, setActiveTab] = useState('customers');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCustomers = MOCK_CUSTOMERS.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><Award className="text-brand-purple" /> Loyalty & Rewards</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Manage customer points, reward tiers, and redemption history.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Settings Panel */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-panel p-6 shadow-neu-light">
            <h3 className="font-bold text-brand-navy mb-4 flex items-center gap-2 border-b border-gray-200 pb-2">
              <Settings size={18} className="text-brand-purple" /> Program Setup
            </h3>
            
            <div className="mb-6">
              <label className="block text-xs font-bold text-gray-500 mb-1">Points per ₹100 Spent</label>
              <input type="number" value={pointsPerRupee} onChange={e => setPointsPerRupee(e.target.value)} className="w-full px-4 py-2 border rounded-xl" />
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-sm text-gray-600">Tier Requirements</h4>
              
              <div className="p-3 bg-[#cd7f32]/10 border border-[#cd7f32]/30 rounded-xl">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-bold text-[#cd7f32] flex items-center gap-1"><Shield size={14}/> Bronze</span>
                  <span className="text-xs font-bold bg-white px-2 py-0.5 rounded">{tiers.bronze.multiplier}x Multiplier</span>
                </div>
                <label className="text-xs text-gray-500">Min. Spends (₹)</label>
                <input type="number" value={tiers.bronze.minSpent} onChange={e => setTiers({...tiers, bronze: {...tiers.bronze, minSpent: e.target.value}})} className="w-full px-2 py-1 mt-1 border rounded text-sm bg-white" />
              </div>

              <div className="p-3 bg-gray-200/50 border border-gray-300 rounded-xl">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-bold text-gray-600 flex items-center gap-1"><Shield size={14}/> Silver</span>
                  <span className="text-xs font-bold bg-white px-2 py-0.5 rounded">{tiers.silver.multiplier}x Multiplier</span>
                </div>
                <label className="text-xs text-gray-500">Min. Spends (₹)</label>
                <input type="number" value={tiers.silver.minSpent} onChange={e => setTiers({...tiers, silver: {...tiers.silver, minSpent: e.target.value}})} className="w-full px-2 py-1 mt-1 border rounded text-sm bg-white" />
              </div>

              <div className="p-3 bg-yellow-100 border border-yellow-300 rounded-xl">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-bold text-yellow-700 flex items-center gap-1"><Shield size={14}/> Gold</span>
                  <span className="text-xs font-bold bg-white px-2 py-0.5 rounded">{tiers.gold.multiplier}x Multiplier</span>
                </div>
                <label className="text-xs text-gray-500">Min. Spends (₹)</label>
                <input type="number" value={tiers.gold.minSpent} onChange={e => setTiers({...tiers, gold: {...tiers.gold, minSpent: e.target.value}})} className="w-full px-2 py-1 mt-1 border rounded text-sm bg-white" />
              </div>
            </div>

            <button className="w-full mt-6 py-3 bg-brand-navy text-white font-bold rounded-xl hover:bg-brand-purple transition-all">Save Settings</button>
          </div>
        </div>

        {/* Data Panel */}
        <div className="lg:col-span-2 glass-panel overflow-hidden shadow-neu-light flex flex-col">
          <div className="flex border-b border-brand-charcoal/10 bg-white/40">
            <button onClick={() => setActiveTab('customers')} className={`flex-1 py-4 font-bold text-sm flex justify-center items-center gap-2 ${activeTab === 'customers' ? 'text-brand-purple border-b-2 border-brand-purple bg-white/50' : 'text-gray-500 hover:bg-white/30'}`}>
              <Award size={16}/> Customer Balances
            </button>
            <button onClick={() => setActiveTab('history')} className={`flex-1 py-4 font-bold text-sm flex justify-center items-center gap-2 ${activeTab === 'history' ? 'text-brand-purple border-b-2 border-brand-purple bg-white/50' : 'text-gray-500 hover:bg-white/30'}`}>
              <Clock size={16}/> Redemption History
            </button>
          </div>

          <div className="p-4 flex-1 overflow-y-auto">
            {activeTab === 'customers' && (
              <div>
                <div className="relative mb-4">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search customers..." className="w-full pl-10 pr-4 py-2 border rounded-xl" />
                </div>
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b text-gray-500 uppercase tracking-wider text-xs">
                      <th className="pb-3 px-4">Customer Name</th>
                      <th className="pb-3 px-4 text-center">Tier</th>
                      <th className="pb-3 px-4 text-right">Points Balance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {filteredCustomers.map(c => (
                      <tr key={c.id} className="hover:bg-white/50">
                        <td className="py-3 px-4 font-bold text-brand-navy">{c.name}</td>
                        <td className="py-3 px-4 text-center">
                          <span className={`px-2 py-1 rounded text-xs font-bold ${
                            c.tier === 'Gold' ? 'bg-yellow-100 text-yellow-700' :
                            c.tier === 'Silver' ? 'bg-gray-200 text-gray-700' :
                            'bg-[#cd7f32]/20 text-[#cd7f32]'
                          }`}>{c.tier}</span>
                        </td>
                        <td className="py-3 px-4 text-right font-black text-brand-purple">{c.points.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'history' && (
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b text-gray-500 uppercase tracking-wider text-xs">
                    <th className="pb-3 px-4">Date</th>
                    <th className="pb-3 px-4">Customer</th>
                    <th className="pb-3 px-4">Reward Claimed</th>
                    <th className="pb-3 px-4 text-right">Points Used</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {MOCK_HISTORY.map(h => (
                    <tr key={h.id} className="hover:bg-white/50">
                      <td className="py-3 px-4 text-gray-500">{h.date}</td>
                      <td className="py-3 px-4 font-bold text-brand-navy">{h.customer}</td>
                      <td className="py-3 px-4 font-semibold flex items-center gap-1"><Gift size={14} className="text-green-500"/> {h.reward}</td>
                      <td className="py-3 px-4 text-right font-black text-red-500">-{h.pointsUsed}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoyaltyProgram;
