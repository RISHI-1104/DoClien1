import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ToggleRight, Plus, Settings2, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

const MOCK_FLAGS = [];

const FeatureFlags = () => {
  const [flags, setFlags] = useState(MOCK_FLAGS);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newFlag, setNewFlag] = useState({ key: '', desc: '' });

  const toggleFlag = (id) => {
    setFlags(prev => prev.map(f => {
      if (f.id === id) {
        const newState = !f.enabled;
        toast.success(`Feature '${f.key}' turned ${newState ? 'ON' : 'OFF'}`);
        return { ...f, enabled: newState, rollout: newState ? 100 : 0 };
      }
      return f;
    }));
  };

  const updateRollout = (id, value) => {
    setFlags(prev => prev.map(f => f.id === id ? { ...f, rollout: Number(value), enabled: Number(value) > 0 } : f));
  };

  const deleteFlag = (id, key) => {
    if(window.confirm(`Are you sure you want to delete flag '${key}'?`)) {
      setFlags(prev => prev.filter(f => f.id !== id));
      toast.success(`Deleted flag '${key}'`);
    }
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newFlag.key.trim()) return;
    const key = newFlag.key.toLowerCase().replace(/\s+/g, '_');
    setFlags([...flags, { id: `flag_${Date.now()}`, key, desc: newFlag.desc, enabled: false, rollout: 0 }]);
    setNewFlag({ key: '', desc: '' });
    setShowAddModal(false);
    toast.success('Feature flag created');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative">
      
      {/* Header */}
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy tracking-tight flex items-center gap-2">
            <ToggleRight size={28} className="text-brand-purple" /> Feature Flags Console
          </h1>
          <p className="text-brand-charcoal/60 text-sm font-medium mt-1">Manage global app features and gradual rollouts.</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 text-sm font-bold bg-brand-purple text-white rounded-lg shadow-md hover:bg-indigo-600 transition-colors"
        >
          <Plus size={16} /> Add Flag
        </button>
      </div>

      {/* Main Table */}
      <div className="glass-panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-brand-navy/5 text-xs uppercase tracking-wider text-brand-charcoal/60 border-b border-brand-charcoal/10">
                <th className="px-6 py-4 font-semibold">Flag Key / Description</th>
                <th className="px-6 py-4 font-semibold text-center w-32">Status</th>
                <th className="px-6 py-4 font-semibold w-64">Rollout %</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-charcoal/10 text-sm">
              {flags.map((flag) => (
                <tr key={flag.id} className="hover:bg-white/40 transition-colors group">
                  <td className="px-6 py-4">
                    <p className="font-bold font-mono text-brand-navy bg-brand-navy/5 inline-block px-2 py-0.5 rounded text-xs mb-1">
                      {flag.key}
                    </p>
                    <p className="text-sm text-brand-charcoal/80">{flag.desc}</p>
                  </td>
                  <td className="px-6 py-4 text-center">
                    {/* iOS Style Toggle */}
                    <button 
                      onClick={() => toggleFlag(flag.id)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 focus:outline-none ${flag.enabled ? 'bg-green-500' : 'bg-gray-300'}`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ${flag.enabled ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <input 
                        type="range" min="0" max="100" step="5"
                        value={flag.rollout}
                        onChange={(e) => updateRollout(flag.id, e.target.value)}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-purple"
                      />
                      <span className="font-mono text-xs font-bold text-brand-navy w-10 text-right">{flag.rollout}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => deleteFlag(flag.id, flag.key)} className="p-2 text-brand-charcoal/40 hover:text-red-500 transition-colors hover:bg-red-50 rounded-lg opacity-0 group-hover:opacity-100">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Modal Overlay */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-brand-navy/40 backdrop-blur-sm" onClick={() => setShowAddModal(false)} />
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="relative z-10 w-full max-w-md bg-[#e0e5ec] rounded-2xl shadow-neu-dark overflow-hidden">
            <div className="px-6 py-4 border-b border-brand-charcoal/10 flex items-center gap-2 bg-white/40">
              <Settings2 size={20} className="text-brand-purple" />
              <h3 className="font-bold text-brand-navy text-lg">Create Feature Flag</h3>
            </div>
            <form onSubmit={handleAdd} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-brand-charcoal uppercase tracking-wide mb-1">Flag Key</label>
                <input 
                  type="text" required autoFocus
                  value={newFlag.key} onChange={e => setNewFlag({ ...newFlag, key: e.target.value })}
                  placeholder="e.g. enable_new_billing"
                  className="w-full px-4 py-2 rounded-xl text-sm bg-white border border-brand-charcoal/10 focus:border-brand-purple focus:ring-1 focus:ring-brand-purple outline-none font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-brand-charcoal uppercase tracking-wide mb-1">Description</label>
                <textarea 
                  required rows="3"
                  value={newFlag.desc} onChange={e => setNewFlag({ ...newFlag, desc: e.target.value })}
                  placeholder="What does this flag control?"
                  className="w-full px-4 py-2 rounded-xl text-sm bg-white border border-brand-charcoal/10 focus:border-brand-purple focus:ring-1 focus:ring-brand-purple outline-none resize-none"
                />
              </div>
              <div className="pt-2 flex gap-3">
                <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 py-2.5 rounded-xl text-sm font-bold bg-white text-brand-charcoal hover:bg-gray-50 border border-brand-charcoal/10">Cancel</button>
                <button type="submit" className="flex-1 py-2.5 rounded-xl text-sm font-bold bg-brand-purple text-white shadow-md hover:bg-indigo-600">Create Flag</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

    </div>
  );
};

export default FeatureFlags;
