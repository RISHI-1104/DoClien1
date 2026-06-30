import React, { useState } from 'react';
import { Building2, Plus, MapPin, User, Package, Grid3X3, ArrowRight, Settings, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { addWarehouse } from '../../store/inventorySlice';
import toast from 'react-hot-toast';

const Warehouse = () => {
  const dispatch = useDispatch();
  const warehouses = useSelector(state => state.inventory.warehouses);

  const [showModal, setShowModal] = useState(false);
  const [newWh, setNewWh] = useState({ name: '', location: '', manager: '', capacity: '' });

  const handleSave = (e) => {
    e.preventDefault();
    dispatch(addWarehouse({
      id: `wh_${Date.now()}`,
      name: newWh.name,
      location: newWh.location,
      manager: newWh.manager,
      totalStock: 0,
      capacity: Number(newWh.capacity) || 10000,
      zones: 1,
      bins: 10,
    }));
    setShowModal(false);
    toast.success('Warehouse created successfully!');
    setNewWh({ name: '', location: '', manager: '', capacity: '' });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><Building2 className="text-brand-purple" /> Warehouse Management</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Manage physical locations, track capacity, and configure bin/shelf layouts.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all">
          <Plus size={16} /> Add Warehouse
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {warehouses.map(wh => {
          const utilPct = (wh.totalStock / wh.capacity) * 100;
          return (
            <motion.div key={wh.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-panel p-6 shadow-neu-light flex flex-col justify-between hover:-translate-y-1 transition-all">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-brand-purple/10 p-3 rounded-2xl">
                    <Building2 size={24} className="text-brand-purple" />
                  </div>
                  <button className="text-gray-400 hover:text-brand-navy p-1 transition-colors"><Settings size={18} /></button>
                </div>

                <h3 className="font-black text-xl text-brand-navy mb-1">{wh.name}</h3>
                <div className="space-y-1.5 mb-6">
                  <p className="text-sm font-semibold text-gray-500 flex items-center gap-2"><MapPin size={14} /> {wh.location}</p>
                  <p className="text-sm font-semibold text-gray-500 flex items-center gap-2"><User size={14} /> Mgr: {wh.manager || 'Unassigned'}</p>
                </div>

                {/* Capacity Bar */}
                <div className="mb-6 bg-white/50 border border-gray-100 p-4 rounded-xl">
                  <div className="flex justify-between text-xs font-bold mb-2">
                    <span className="text-gray-500 uppercase tracking-widest">Capacity Used</span>
                    <span className={utilPct > 90 ? 'text-red-500' : 'text-brand-purple'}>{utilPct.toFixed(1)}%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden mb-2">
                    <div className={`h-full rounded-full transition-all ${utilPct > 90 ? 'bg-red-500' : 'bg-brand-purple'}`} style={{ width: `${Math.min(utilPct, 100)}%` }} />
                  </div>
                  <p className="text-xs font-semibold text-gray-400 text-center">{wh.totalStock.toLocaleString()} / {wh.capacity.toLocaleString()} items</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/40 p-3 rounded-lg border border-gray-100 text-center">
                    <Grid3X3 size={16} className="mx-auto text-gray-400 mb-1" />
                    <p className="text-xl font-black text-brand-navy">{wh.zones}</p>
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Zones</p>
                  </div>
                  <div className="bg-white/40 p-3 rounded-lg border border-gray-100 text-center">
                    <Package size={16} className="mx-auto text-gray-400 mb-1" />
                    <p className="text-xl font-black text-brand-navy">{wh.bins}</p>
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Active Bins</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-200 flex justify-between items-center">
                <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">Active & Operational</span>
                <button className="text-sm font-bold text-brand-purple flex items-center gap-1 hover:underline">
                  Manage Layout <ArrowRight size={14} />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Add Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setShowModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 w-full max-w-md bg-[#e0e5ec] rounded-2xl shadow-neu-dark overflow-hidden">
              <div className="px-6 py-4 border-b border-brand-charcoal/10 flex justify-between items-center bg-white/40">
                <h3 className="font-bold text-brand-navy">Add New Warehouse</h3>
                <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-red-500"><X size={20} /></button>
              </div>
              <form onSubmit={handleSave} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Warehouse Name *</label>
                  <input required type="text" value={newWh.name} onChange={e => setNewWh({ ...newWh, name: e.target.value })} className="w-full px-4 py-2 border rounded-xl bg-white" placeholder="e.g. Sub-Distributor Hub 2" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Location / Address *</label>
                  <input required type="text" value={newWh.location} onChange={e => setNewWh({ ...newWh, location: e.target.value })} className="w-full px-4 py-2 border rounded-xl bg-white" placeholder="Full address" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Manager</label>
                    <input type="text" value={newWh.manager} onChange={e => setNewWh({ ...newWh, manager: e.target.value })} className="w-full px-4 py-2 border rounded-xl bg-white" placeholder="Manager Name" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Max Capacity (Items)</label>
                    <input type="number" min="1000" value={newWh.capacity} onChange={e => setNewWh({ ...newWh, capacity: e.target.value })} className="w-full px-4 py-2 border rounded-xl bg-white" placeholder="10000" />
                  </div>
                </div>
                <div className="flex gap-3 pt-4 border-t border-gray-200">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 rounded-xl font-bold bg-white/50 text-brand-charcoal hover:bg-white transition-all">Cancel</button>
                  <button type="submit" className="flex-1 py-3 rounded-xl font-bold bg-brand-navy text-white shadow-neu-dark hover:bg-brand-purple transition-all">Create Facility</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Warehouse;
