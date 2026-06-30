import React, { useState } from 'react';
import { Monitor, Plus, Laptop, User, Calendar, Settings, ShieldAlert, CheckCircle, ArrowRightLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const MOCK_ASSETS = [];

const AssetTracking = () => {
  const [assets, setAssets] = useState(MOCK_ASSETS);
  const [showModal, setShowModal] = useState(false);
  const [newAsset, setNewAsset] = useState({ name: '', serial: '', type: 'Laptop', cost: '', purchaseDate: '', assignedTo: 'Unassigned', nextService: '' });

  const handleSaveAsset = (e) => {
    e.preventDefault();
    const asset = {
      id: `AST-${Math.floor(100 + Math.random() * 900)}`,
      ...newAsset,
      cost: Number(newAsset.cost),
      status: 'Active'
    };
    setAssets([asset, ...assets]);
    setShowModal(false);
    toast.success('Asset added successfully!');
    setNewAsset({ name: '', serial: '', type: 'Laptop', cost: '', purchaseDate: '', assignedTo: 'Unassigned', nextService: '' });
  };

  const isServiceDue = (dateStr) => {
    if(!dateStr || dateStr === '-') return false;
    const diff = new Date(dateStr) - new Date();
    return diff < 1000 * 60 * 60 * 24 * 30 && diff > 0; // Less than 30 days
  };

  const handleAssign = (id) => {
    const person = window.prompt('Enter name of staff member or location to assign:');
    if(person) {
      setAssets(assets.map(a => a.id === id ? { ...a, assignedTo: person } : a));
      toast.success(`Asset assigned to ${person}`);
    }
  };

  const handleReturn = (id) => {
    if(window.confirm('Mark this asset as returned/unassigned?')) {
      setAssets(assets.map(a => a.id === id ? { ...a, assignedTo: 'Unassigned' } : a));
      toast.success('Asset returned to pool.');
    }
  };

  const handleRetire = (id) => {
    if(window.confirm('Are you sure you want to retire this asset?')) {
      setAssets(assets.map(a => a.id === id ? { ...a, status: 'Retired', assignedTo: 'Unassigned' } : a));
      toast.error('Asset marked as retired.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><Monitor className="text-brand-purple" /> Asset Register</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Track company equipment, assignments, and maintenance schedules.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all">
          <Plus size={16} /> Add Asset
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass-card p-4 border-l-4 border-l-brand-purple">
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Total Assets</p>
          <p className="text-2xl font-black text-brand-navy">{assets.length}</p>
        </div>
        <div className="glass-card p-4 border-l-4 border-l-green-500">
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Active & Assigned</p>
          <p className="text-2xl font-black text-green-600">{assets.filter(a => a.status === 'Active' && a.assignedTo !== 'Unassigned').length}</p>
        </div>
        <div className="glass-card p-4 border-l-4 border-l-blue-500">
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">In Stock (Unassigned)</p>
          <p className="text-2xl font-black text-blue-600">{assets.filter(a => a.status === 'Active' && a.assignedTo === 'Unassigned').length}</p>
        </div>
        <div className="glass-card p-4 border-l-4 border-l-orange-500">
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Service Due Soon</p>
          <p className="text-2xl font-black text-orange-600">{assets.filter(a => isServiceDue(a.nextService)).length}</p>
        </div>
      </div>

      <div className="glass-panel overflow-hidden shadow-neu-light flex flex-col min-h-[500px]">
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-brand-navy/5 text-xs uppercase tracking-wider text-brand-charcoal/60 border-b border-brand-charcoal/10">
                <th className="px-6 py-4 font-semibold">Asset Details</th>
                <th className="px-6 py-4 font-semibold">Value</th>
                <th className="px-6 py-4 font-semibold">Assignment</th>
                <th className="px-6 py-4 font-semibold text-center">Status</th>
                <th className="px-6 py-4 font-semibold text-center">Maintenance</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-charcoal/10 text-sm">
              {assets.map(asset => (
                <tr key={asset.id} className={`hover:bg-white/30 transition-colors ${asset.status === 'Retired' ? 'opacity-60 bg-gray-50' : ''}`}>
                  <td className="px-6 py-4">
                    <p className="font-bold text-brand-navy flex items-center gap-2">
                      <Laptop size={14} className={asset.status === 'Retired' ? 'text-gray-400' : 'text-brand-purple'}/> 
                      {asset.name}
                    </p>
                    <p className="text-xs text-gray-500 font-semibold mt-1">ID: {asset.id} • SN: <span className="font-mono text-gray-400">{asset.serial}</span></p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-bold text-gray-700">₹{asset.cost.toLocaleString()}</p>
                    <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-widest mt-0.5">Purchased {new Date(asset.purchaseDate).getFullYear()}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold flex items-center gap-1 w-max ${asset.assignedTo === 'Unassigned' ? 'bg-gray-100 text-gray-500' : 'bg-blue-50 text-blue-700'}`}>
                      <User size={12}/> {asset.assignedTo}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                      asset.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {asset.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    {isServiceDue(asset.nextService) ? (
                      <span className="flex justify-center items-center gap-1 text-orange-600 font-bold text-xs bg-orange-50 px-2 py-1 rounded"><ShieldAlert size={14}/> {asset.nextService}</span>
                    ) : (
                      <span className="flex justify-center items-center gap-1 text-gray-500 font-semibold text-xs"><Calendar size={14}/> {asset.nextService}</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    {asset.status === 'Active' && (
                      <>
                        {asset.assignedTo === 'Unassigned' ? (
                          <button onClick={() => handleAssign(asset.id)} className="text-xs font-bold text-brand-purple hover:underline">Assign</button>
                        ) : (
                          <button onClick={() => handleReturn(asset.id)} className="text-xs font-bold text-orange-600 hover:underline">Return</button>
                        )}
                        <span className="text-gray-300">|</span>
                        <button onClick={() => handleRetire(asset.id)} className="text-xs font-bold text-red-500 hover:underline">Retire</button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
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
                <h3 className="font-bold text-brand-navy">Add Company Asset</h3>
                <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-red-500 font-bold text-sm">Close</button>
              </div>
              <form onSubmit={handleSaveAsset} className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-xs font-bold text-gray-500 mb-1">Asset Name / Model</label>
                    <input required type="text" value={newAsset.name} onChange={e => setNewAsset({...newAsset, name: e.target.value})} className="w-full px-4 py-2 border rounded-xl" placeholder="e.g. Dell Latitude 5520" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Serial / VIN Number</label>
                    <input required type="text" value={newAsset.serial} onChange={e => setNewAsset({...newAsset, serial: e.target.value.toUpperCase()})} className="w-full px-4 py-2 border rounded-xl font-mono uppercase text-sm" placeholder="SN-1234..." />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Asset Type</label>
                    <select value={newAsset.type} onChange={e => setNewAsset({...newAsset, type: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white">
                      <option>Laptop</option>
                      <option>Mobile Device</option>
                      <option>Machinery</option>
                      <option>Vehicle</option>
                      <option>Furniture</option>
                      <option>Electronics</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Purchase Date</label>
                    <input required type="date" value={newAsset.purchaseDate} onChange={e => setNewAsset({...newAsset, purchaseDate: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Cost / Value (₹)</label>
                    <input required type="number" min="0" value={newAsset.cost} onChange={e => setNewAsset({...newAsset, cost: e.target.value})} className="w-full px-4 py-2 border rounded-xl" placeholder="50000" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 bg-brand-navy/5 p-4 rounded-xl border border-brand-navy/10 mt-2">
                  <div>
                    <label className="block text-xs font-bold text-brand-navy mb-1 flex items-center gap-1"><User size={12}/> Assign To (Optional)</label>
                    <input type="text" value={newAsset.assignedTo === 'Unassigned' ? '' : newAsset.assignedTo} onChange={e => setNewAsset({...newAsset, assignedTo: e.target.value || 'Unassigned'})} className="w-full px-4 py-2 border rounded-xl bg-white" placeholder="Employee Name" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-brand-navy mb-1 flex items-center gap-1"><Settings size={12}/> Next Service Due</label>
                    <input type="date" value={newAsset.nextService} onChange={e => setNewAsset({...newAsset, nextService: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white" />
                  </div>
                </div>

                <div className="flex gap-3 pt-4 border-t border-gray-200 mt-4">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 rounded-xl font-bold bg-white/50 text-brand-charcoal hover:bg-white transition-all">Cancel</button>
                  <button type="submit" className="flex-1 py-3 rounded-xl font-bold bg-brand-navy text-white shadow-neu-dark hover:bg-brand-purple transition-all flex items-center justify-center gap-2">
                    <CheckCircle size={16}/> Register Asset
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default AssetTracking;
