import React, { useState } from 'react';
import { Users, Filter, Plus, Send, Trash2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const MOCK_CUSTOMERS = [];

const CustomerSegments = () => {
  const [segments, setSegments] = useState([
    { id: 'seg_1', name: 'High Value Customers', rules: [{ field: 'Total Spent', operator: '>', value: '100000' }], matchCount: 2 }
  ]);
  const [activeSegment, setActiveSegment] = useState(null);
  const [showBuilder, setShowBuilder] = useState(false);
  const [newSegment, setNewSegment] = useState({ name: '', rules: [{ field: 'Total Spent', operator: '>', value: '' }] });

  const handleAddRule = () => {
    setNewSegment({ ...newSegment, rules: [...newSegment.rules, { field: 'Total Spent', operator: '>', value: '' }] });
  };

  const updateRule = (index, key, val) => {
    const rules = [...newSegment.rules];
    rules[index][key] = val;
    setNewSegment({ ...newSegment, rules });
  };

  const removeRule = (index) => {
    const rules = newSegment.rules.filter((_, i) => i !== index);
    setNewSegment({ ...newSegment, rules });
  };

  const handleSaveSegment = (e) => {
    e.preventDefault();
    if (!newSegment.name) return toast.error('Name required');
    
    // Mock calculating match count
    const matchCount = Math.floor(Math.random() * MOCK_CUSTOMERS.length) + 1;
    
    const newSeg = { id: `seg_${Date.now()}`, name: newSegment.name, rules: newSegment.rules, matchCount };
    setSegments([...segments, newSeg]);
    setShowBuilder(false);
    setActiveSegment(newSeg);
    setNewSegment({ name: '', rules: [{ field: 'Total Spent', operator: '>', value: '' }] });
    toast.success('Segment created!');
  };

  const handleSendCampaign = () => {
    toast.success(`Campaign drafted for ${activeSegment.name} (${activeSegment.matchCount} users)`);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><Users className="text-brand-purple" /> Customer Segments</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Build dynamic audiences based on purchase behavior for targeted campaigns.</p>
        </div>
        <button onClick={() => setShowBuilder(true)} className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all">
          <Filter size={16} /> Create Segment
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Segments List */}
        <div className="w-full lg:w-[300px] flex flex-col gap-3">
          {segments.map(seg => (
            <div 
              key={seg.id}
              onClick={() => setActiveSegment(seg)}
              className={`p-4 rounded-xl cursor-pointer transition-all border-l-4 ${activeSegment?.id === seg.id ? 'bg-white shadow-neu-light border-brand-purple' : 'bg-white/40 border-transparent hover:bg-white/60'}`}
            >
              <h4 className="font-bold text-brand-navy mb-1">{seg.name}</h4>
              <span className="text-xs font-semibold text-brand-charcoal/60 bg-white px-2 py-0.5 rounded shadow-sm">
                {seg.matchCount} Customers
              </span>
            </div>
          ))}
        </div>

        {/* Segment Details & Matches */}
        <div className="flex-1 glass-panel shadow-neu-light flex flex-col overflow-hidden min-h-[400px]">
          {activeSegment ? (
            <>
              <div className="p-6 border-b border-brand-charcoal/10 bg-white/30 flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-brand-navy text-lg">{activeSegment.name}</h3>
                  <div className="flex gap-2 mt-2">
                    {activeSegment.rules.map((r, i) => (
                      <span key={i} className="text-xs font-bold text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {r.field} {r.operator} {r.value}
                      </span>
                    ))}
                  </div>
                </div>
                <button onClick={handleSendCampaign} className="px-6 py-2 bg-brand-purple text-white font-bold rounded-lg shadow-md hover:bg-purple-600 flex items-center gap-2">
                  <Send size={16} /> Send Campaign
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b text-gray-500 uppercase tracking-wider text-xs">
                      <th className="pb-3 px-4">Customer Name</th>
                      <th className="pb-3 px-4">Email</th>
                      <th className="pb-3 px-4 text-right">Total Spent</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {MOCK_CUSTOMERS.slice(0, activeSegment.matchCount).map(c => (
                      <tr key={c.id} className="hover:bg-white/50">
                        <td className="py-3 px-4 font-bold text-brand-navy">{c.name}</td>
                        <td className="py-3 px-4 text-gray-500">{c.email}</td>
                        <td className="py-3 px-4 text-right font-semibold text-brand-purple">₹{c.totalSpent.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-brand-charcoal/40">
              <Filter size={64} className="mb-4 opacity-20" />
              <p className="font-semibold text-lg">Select a segment to view details</p>
            </div>
          )}
        </div>
      </div>

      {/* Builder Modal */}
      <AnimatePresence>
        {showBuilder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setShowBuilder(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 w-full max-w-2xl bg-[#e0e5ec] rounded-2xl shadow-neu-dark overflow-hidden">
              <div className="px-6 py-4 border-b border-brand-charcoal/10 flex justify-between items-center bg-white/40">
                <h3 className="font-bold text-brand-navy">Build Segment</h3>
                <button onClick={() => setShowBuilder(false)}><X size={20}/></button>
              </div>
              <form onSubmit={handleSaveSegment} className="p-6 space-y-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Segment Name</label>
                  <input required type="text" value={newSegment.name} onChange={e => setNewSegment({...newSegment, name: e.target.value})} className="w-full px-4 py-2 border rounded-xl font-bold" placeholder="e.g. VIP Spenders" />
                </div>
                
                <div className="space-y-3">
                  <label className="block text-xs font-bold text-gray-500">Conditions (AND)</label>
                  {newSegment.rules.map((rule, idx) => (
                    <div key={idx} className="flex gap-3 items-center p-3 bg-white/50 rounded-xl border border-gray-200">
                      <select value={rule.field} onChange={e => updateRule(idx, 'field', e.target.value)} className="flex-1 px-3 py-2 border rounded-lg bg-white">
                        <option>Total Spent</option>
                        <option>Order Count</option>
                        <option>Days Since Last Order</option>
                      </select>
                      <select value={rule.operator} onChange={e => updateRule(idx, 'operator', e.target.value)} className="w-24 px-3 py-2 border rounded-lg bg-white">
                        <option value=">">{'>'}</option>
                        <option value="<">{'<'}</option>
                        <option value="=">{'='}</option>
                      </select>
                      <input required type="number" value={rule.value} onChange={e => updateRule(idx, 'value', e.target.value)} className="flex-1 px-3 py-2 border rounded-lg bg-white" placeholder="Value..." />
                      {idx > 0 && (
                        <button type="button" onClick={() => removeRule(idx)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={16}/></button>
                      )}
                    </div>
                  ))}
                  <button type="button" onClick={handleAddRule} className="text-sm font-bold text-brand-purple flex items-center gap-1 hover:underline">
                    <Plus size={14} /> Add Condition
                  </button>
                </div>

                <div className="flex gap-3 pt-4 border-t border-brand-charcoal/10">
                  <button type="button" onClick={() => setShowBuilder(false)} className="flex-1 py-3 rounded-xl font-bold bg-white/50 text-brand-charcoal hover:bg-white transition-all">Cancel</button>
                  <button type="submit" className="flex-1 py-3 rounded-xl font-bold bg-brand-navy text-white shadow-neu-dark hover:bg-brand-purple transition-all">Save Segment</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CustomerSegments;
