import React, { useState } from 'react';
import { SplitSquareHorizontal, Play, BarChart2, Users, MousePointerClick, Eye, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const MOCK_RESULTS = [];

const AbTesting = () => {
  const [showModal, setShowModal] = useState(false);
  const [testConfig, setTestConfig] = useState({ name: '', type: 'Subject', variantA: '', variantB: '', audience: 'All Leads' });

  const handleStartTest = (e) => {
    e.preventDefault();
    toast.success('A/B Test Launched Successfully!');
    setShowModal(false);
    setTestConfig({ name: '', type: 'Subject', variantA: '', variantB: '', audience: 'All Leads' });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative">
      {/* Header */}
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><SplitSquareHorizontal className="text-brand-purple" /> A/B Testing</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Optimize campaigns by testing different subjects or body copy.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all">
          <Play size={16} fill="currentColor" /> New A/B Test
        </button>
      </div>

      {/* Results List */}
      <div className="space-y-6">
        {MOCK_RESULTS.map(test => {
          const totalSentA = test.sent / 2;
          const totalSentB = test.sent / 2;

          const openRateA = ((test.variantA.opens / totalSentA) * 100).toFixed(1);
          const clickRateA = ((test.variantA.clicks / test.variantA.opens) * 100).toFixed(1);
          
          const openRateB = ((test.variantB.opens / totalSentB) * 100).toFixed(1);
          const clickRateB = ((test.variantB.clicks / test.variantB.opens) * 100).toFixed(1);

          return (
            <div key={test.id} className="glass-panel p-6 shadow-neu-light relative overflow-hidden">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl font-black text-brand-navy mb-1">{test.name}</h3>
                  <div className="flex gap-3 text-xs font-bold text-gray-500 uppercase tracking-wider">
                    <span className="flex items-center gap-1"><BarChart2 size={14}/> {test.type} Test</span>
                    <span className="flex items-center gap-1"><Users size={14}/> {test.sent} Recipients</span>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-bold ${test.status === 'Running' ? 'bg-blue-100 text-blue-700 animate-pulse' : 'bg-green-100 text-green-700'}`}>
                  {test.status}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Variant A */}
                <div className={`p-4 rounded-xl border-2 ${test.winner === 'Variant A' ? 'border-brand-purple bg-brand-purple/5' : 'border-gray-100 bg-white/50'}`}>
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="font-bold text-brand-navy">{test.variantA.name}</h4>
                    {test.winner === 'Variant A' && <span className="text-xs font-black bg-brand-purple text-white px-2 py-0.5 rounded">WINNER</span>}
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div><p className="text-xl font-black text-brand-navy">{openRateA}%</p><p className="text-[10px] font-bold text-gray-500 uppercase flex justify-center items-center gap-1"><Eye size={12}/> Open Rate</p></div>
                    <div><p className="text-xl font-black text-brand-navy">{clickRateA}%</p><p className="text-[10px] font-bold text-gray-500 uppercase flex justify-center items-center gap-1"><MousePointerClick size={12}/> CTR</p></div>
                    <div><p className="text-xl font-black text-brand-purple">{test.variantA.conversions}</p><p className="text-[10px] font-bold text-gray-500 uppercase">Conversions</p></div>
                  </div>
                </div>

                {/* Variant B */}
                <div className={`p-4 rounded-xl border-2 ${test.winner === 'Variant B' ? 'border-brand-purple bg-brand-purple/5' : 'border-gray-100 bg-white/50'}`}>
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="font-bold text-brand-navy">{test.variantB.name}</h4>
                    {test.winner === 'Variant B' && <span className="text-xs font-black bg-brand-purple text-white px-2 py-0.5 rounded">WINNER</span>}
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div><p className="text-xl font-black text-brand-navy">{openRateB}%</p><p className="text-[10px] font-bold text-gray-500 uppercase flex justify-center items-center gap-1"><Eye size={12}/> Open Rate</p></div>
                    <div><p className="text-xl font-black text-brand-navy">{clickRateB}%</p><p className="text-[10px] font-bold text-gray-500 uppercase flex justify-center items-center gap-1"><MousePointerClick size={12}/> CTR</p></div>
                    <div><p className="text-xl font-black text-brand-purple">{test.variantB.conversions}</p><p className="text-[10px] font-bold text-gray-500 uppercase">Conversions</p></div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Setup Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setShowModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 w-full max-w-lg bg-[#e0e5ec] rounded-2xl shadow-neu-dark overflow-hidden">
              <div className="px-6 py-4 border-b border-brand-charcoal/10 flex justify-between items-center bg-white/40">
                <h3 className="font-bold text-brand-navy">Configure A/B Test</h3>
                <button onClick={() => setShowModal(false)}><X size={20}/></button>
              </div>
              <form onSubmit={handleStartTest} className="p-6 space-y-5">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Test Name</label>
                  <input required type="text" value={testConfig.name} onChange={e => setTestConfig({...testConfig, name: e.target.value})} className="w-full px-4 py-2 border rounded-xl" placeholder="e.g. Black Friday Subject Line" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Test Variable</label>
                    <select value={testConfig.type} onChange={e => setTestConfig({...testConfig, type: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white">
                      <option>Subject</option>
                      <option>Body Copy</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Target Audience</label>
                    <select value={testConfig.audience} onChange={e => setTestConfig({...testConfig, audience: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white">
                      <option>All Leads</option>
                      <option>Inactive Customers</option>
                      <option>High-Value Clients</option>
                    </select>
                  </div>
                </div>

                <div className="p-4 bg-white/50 border border-brand-charcoal/10 rounded-xl space-y-4">
                  <div>
                    <label className="block text-xs font-black text-brand-purple mb-1">Variant A</label>
                    {testConfig.type === 'Subject' ? 
                      <input required type="text" value={testConfig.variantA} onChange={e => setTestConfig({...testConfig, variantA: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white" placeholder="Enter subject line A..." />
                      : <textarea required rows="3" value={testConfig.variantA} onChange={e => setTestConfig({...testConfig, variantA: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white text-sm" placeholder="Enter body copy A..." />
                    }
                  </div>
                  <div className="relative text-center">
                    <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-dashed border-gray-300"></div></div>
                    <span className="relative bg-[#e0e5ec] px-2 text-xs font-bold text-gray-400">VS</span>
                  </div>
                  <div>
                    <label className="block text-xs font-black text-brand-navy mb-1">Variant B</label>
                    {testConfig.type === 'Subject' ? 
                      <input required type="text" value={testConfig.variantB} onChange={e => setTestConfig({...testConfig, variantB: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white" placeholder="Enter subject line B..." />
                      : <textarea required rows="3" value={testConfig.variantB} onChange={e => setTestConfig({...testConfig, variantB: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white text-sm" placeholder="Enter body copy B..." />
                    }
                  </div>
                </div>

                <button type="submit" className="w-full py-3.5 bg-brand-navy text-white rounded-xl font-bold hover:bg-brand-purple transition-all flex justify-center items-center gap-2">
                  <Play size={18} fill="currentColor" /> Launch A/B Test
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AbTesting;
