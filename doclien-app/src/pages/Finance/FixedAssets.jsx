import React, { useState } from 'react';
import { Briefcase, Plus, TrendingDown, Eye, Calculator, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const MOCK_ASSETS = [];

const FixedAssets = () => {
  const [assets, setAssets] = useState(MOCK_ASSETS);
  const [showModal, setShowModal] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState(null);

  const [newAsset, setNewAsset] = useState({ name: '', category: 'IT Equipment', purchaseDate: '', cost: '', lifeYears: '', method: 'SLM', salvageValue: '' });

  // SLM = (Cost - Salvage) / LifeYears
  // WDV Rate approx = 1 - (Salvage/Cost)^(1/LifeYears)
  const calculateDepreciation = (asset) => {
    const cost = Number(asset.cost);
    const salvage = Number(asset.salvageValue) || 0;
    const life = Number(asset.lifeYears);
    const purchaseYear = new Date(asset.purchaseDate).getFullYear();
    const currentYear = new Date().getFullYear();
    const yearsElapsed = currentYear - purchaseYear;

    let accumDep = 0;
    let netBookValue = cost;
    let annualDep = 0;

    if (asset.method === 'SLM') {
      annualDep = (cost - salvage) / life;
      accumDep = Math.min(annualDep * yearsElapsed, cost - salvage);
      netBookValue = cost - accumDep;
    } else if (asset.method === 'WDV') {
      const rate = 1 - Math.pow((salvage / cost), (1 / life));
      for (let i = 0; i < yearsElapsed; i++) {
        if (netBookValue <= salvage) break;
        let dep = netBookValue * rate;
        accumDep += dep;
        netBookValue -= dep;
      }
      annualDep = netBookValue * rate; // Current year dep
    }

    return { accumDep, netBookValue: Math.max(netBookValue, salvage), annualDep };
  };

  const handleSaveAsset = (e) => {
    e.preventDefault();
    const asset = {
      id: `FA-${Math.floor(200 + Math.random() * 800)}`,
      ...newAsset,
      cost: Number(newAsset.cost),
      lifeYears: Number(newAsset.lifeYears),
      salvageValue: Number(newAsset.salvageValue)
    };
    
    setAssets([asset, ...assets]);
    setShowModal(false);
    toast.success('Fixed Asset Registered!');
    setNewAsset({ name: '', category: 'IT Equipment', purchaseDate: '', cost: '', lifeYears: '', method: 'SLM', salvageValue: '' });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><Briefcase className="text-brand-purple" /> Fixed Assets & Depreciation</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Track long-term assets and auto-calculate depreciation (SLM/WDV).</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all">
          <Plus size={16} /> Register Asset
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 border-l-4 border-l-brand-purple">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Total Fixed Assets</p>
          <p className="text-3xl font-black text-brand-navy">{assets.length}</p>
        </div>
        <div className="glass-card p-6 border-l-4 border-l-blue-500">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Total Asset Value (Cost)</p>
          <p className="text-3xl font-black text-blue-600">₹{assets.reduce((sum, a) => sum + a.cost, 0).toLocaleString()}</p>
        </div>
        <div className="glass-card p-6 border-l-4 border-l-green-500">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Current Net Book Value</p>
          <p className="text-3xl font-black text-green-600">
            ₹{Math.floor(assets.reduce((sum, a) => sum + calculateDepreciation(a).netBookValue, 0)).toLocaleString()}
          </p>
        </div>
      </div>

      <div className="glass-panel overflow-hidden shadow-neu-light flex flex-col min-h-[500px]">
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-brand-navy/5 text-xs uppercase tracking-wider text-brand-charcoal/60 border-b border-brand-charcoal/10">
                <th className="px-6 py-4 font-semibold">Asset Details</th>
                <th className="px-6 py-4 font-semibold">Purchase Value</th>
                <th className="px-6 py-4 font-semibold">Depreciation Rule</th>
                <th className="px-6 py-4 font-semibold text-right">Accumulated Dep.</th>
                <th className="px-6 py-4 font-semibold text-right">Net Book Value</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-charcoal/10 text-sm">
              {assets.map(asset => {
                const dep = calculateDepreciation(asset);
                return (
                  <tr key={asset.id} className="hover:bg-white/30 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-bold text-brand-navy">{asset.name}</p>
                      <p className="text-xs text-gray-500 font-semibold mt-0.5">{asset.id} • {asset.category}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-bold text-gray-700">₹{asset.cost.toLocaleString()}</p>
                      <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-widest mt-0.5">Purchased {asset.purchaseDate}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-xs font-bold ${asset.method === 'SLM' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>
                        {asset.method} ({asset.lifeYears} Yrs)
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right font-semibold text-red-500 flex justify-end items-center gap-1">
                      <TrendingDown size={14}/> ₹{Math.floor(dep.accumDep).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-right font-black text-green-600">
                      ₹{Math.floor(dep.netBookValue).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button onClick={() => setSelectedAsset(asset)} className="text-xs font-bold bg-brand-navy/10 text-brand-navy px-3 py-1.5 rounded hover:bg-brand-purple hover:text-white transition-colors inline-flex items-center gap-1">
                        <Eye size={14}/> Schedule
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Asset Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setShowModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 w-full max-w-lg bg-[#e0e5ec] rounded-2xl shadow-neu-dark overflow-hidden">
              <div className="px-6 py-4 border-b border-brand-charcoal/10 flex justify-between items-center bg-white/40">
                <h3 className="font-bold text-brand-navy">Register Fixed Asset</h3>
                <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-red-500 font-bold text-sm">Close</button>
              </div>
              <form onSubmit={handleSaveAsset} className="p-6 space-y-4">
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-xs font-bold text-gray-500 mb-1">Asset Name / Description *</label>
                    <input required type="text" value={newAsset.name} onChange={e => setNewAsset({...newAsset, name: e.target.value})} className="w-full px-4 py-2 border rounded-xl" placeholder="e.g. Server Rack A" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Category</label>
                    <select required value={newAsset.category} onChange={e => setNewAsset({...newAsset, category: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white">
                      <option>IT Equipment</option>
                      <option>Vehicles</option>
                      <option>Furniture & Fixtures</option>
                      <option>Plant & Machinery</option>
                      <option>Buildings</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Purchase Date *</label>
                    <input required type="date" value={newAsset.purchaseDate} onChange={e => setNewAsset({...newAsset, purchaseDate: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Purchase Cost (₹) *</label>
                    <input required type="number" min="0" value={newAsset.cost} onChange={e => setNewAsset({...newAsset, cost: e.target.value})} className="w-full px-4 py-2 border rounded-xl" placeholder="0" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Expected Salvage Value (₹)</label>
                    <input type="number" min="0" value={newAsset.salvageValue} onChange={e => setNewAsset({...newAsset, salvageValue: e.target.value})} className="w-full px-4 py-2 border rounded-xl" placeholder="0" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 bg-brand-navy/5 p-4 rounded-xl border border-brand-navy/10 mt-2">
                  <div>
                    <label className="block text-xs font-bold text-brand-navy mb-1 flex items-center gap-1"><Calculator size={12}/> Depreciation Method</label>
                    <select required value={newAsset.method} onChange={e => setNewAsset({...newAsset, method: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white font-bold">
                      <option value="SLM">Straight Line (SLM)</option>
                      <option value="WDV">Written Down Value (WDV)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-brand-navy mb-1 flex items-center gap-1"><Calendar size={12}/> Useful Life (Years) *</label>
                    <input required type="number" min="1" max="100" value={newAsset.lifeYears} onChange={e => setNewAsset({...newAsset, lifeYears: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white" placeholder="e.g. 5" />
                  </div>
                </div>

                <div className="flex gap-3 pt-4 border-t border-gray-200 mt-4">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 rounded-xl font-bold bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 transition-all">Cancel</button>
                  <button type="submit" className="flex-1 py-3 rounded-xl font-bold bg-brand-navy text-white shadow-md hover:bg-brand-purple transition-all">Save Asset</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Schedule View Modal */}
      <AnimatePresence>
        {selectedAsset && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setSelectedAsset(null)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 w-full max-w-2xl bg-[#e0e5ec] rounded-2xl shadow-neu-dark overflow-hidden max-h-[80vh] flex flex-col">
              <div className="px-6 py-4 border-b border-brand-charcoal/10 flex justify-between items-center bg-white/40">
                <div>
                  <h3 className="font-black text-brand-navy">{selectedAsset.name}</h3>
                  <p className="text-xs font-bold text-gray-500 uppercase">{selectedAsset.method} Schedule • {selectedAsset.lifeYears} Years</p>
                </div>
                <button onClick={() => setSelectedAsset(null)} className="text-gray-500 hover:text-red-500 font-bold text-sm">Close</button>
              </div>
              <div className="p-6 overflow-y-auto bg-white">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 text-xs font-bold text-gray-500 uppercase border-b border-gray-200">
                      <th className="py-3 px-4">Year</th>
                      <th className="py-3 px-4 text-right">Opening Value</th>
                      <th className="py-3 px-4 text-right text-red-500">Depreciation</th>
                      <th className="py-3 px-4 text-right">Closing Value</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {/* Simulated Schedule generation */}
                    {Array.from({length: selectedAsset.lifeYears}).map((_, i) => {
                      const year = new Date(selectedAsset.purchaseDate).getFullYear() + i;
                      // Simplified mock display logic for the table
                      const isSLM = selectedAsset.method === 'SLM';
                      const cost = selectedAsset.cost;
                      const sal = selectedAsset.salvageValue;
                      const life = selectedAsset.lifeYears;
                      const rate = isSLM ? 0 : 1 - Math.pow((sal / cost), (1 / life));
                      
                      let open = cost;
                      for(let j=0; j<i; j++) {
                        open -= isSLM ? (cost-sal)/life : open*rate;
                      }
                      let dep = isSLM ? (cost-sal)/life : open*rate;
                      let close = open - dep;

                      return (
                        <tr key={i} className="border-b border-gray-100">
                          <td className="py-3 px-4 font-bold text-brand-navy">Year {i+1} ({year})</td>
                          <td className="py-3 px-4 text-right">₹{Math.floor(open).toLocaleString()}</td>
                          <td className="py-3 px-4 text-right text-red-500 font-semibold">- ₹{Math.floor(dep).toLocaleString()}</td>
                          <td className="py-3 px-4 text-right font-black">₹{Math.floor(close).toLocaleString()}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default FixedAssets;
