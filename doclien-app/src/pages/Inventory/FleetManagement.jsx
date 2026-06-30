import React, { useState } from 'react';
import { Truck, Fuel, Settings, ShieldAlert, Plus, CarFront, FileText, CheckCircle2, ShieldCheck, Wrench } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const MOCK_FLEET = [];

const FleetManagement = () => {
  const [activeTab, setActiveTab] = useState('vehicles'); // vehicles, fuel, maintenance
  const [fleet, setFleet] = useState(MOCK_FLEET);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('vehicle'); // vehicle, fuel, service
  
  // Forms
  const [newVehicle, setNewVehicle] = useState({ regNo: '', model: '', capacity: '', fuel: 'Diesel', insuranceExp: '', odometer: '' });

  const isInsuranceDue = (dateStr) => {
    const diff = new Date(dateStr) - new Date();
    return diff < 1000 * 60 * 60 * 24 * 30 && diff > 0; // Less than 30 days
  };

  const handleSaveVehicle = (e) => {
    e.preventDefault();
    const v = {
      id: `v_${Date.now()}`,
      ...newVehicle,
      regNo: newVehicle.regNo.toUpperCase(),
      odometer: Number(newVehicle.odometer),
      status: 'Active'
    };
    setFleet([v, ...fleet]);
    setShowModal(false);
    toast.success('Vehicle added to fleet!');
    setNewVehicle({ regNo: '', model: '', capacity: '', fuel: 'Diesel', insuranceExp: '', odometer: '' });
  };

  const openModal = (type) => {
    setModalType(type);
    setShowModal(true);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><Truck className="text-brand-purple" /> Fleet Management</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Manage company vehicles, track fuel usage, and monitor maintenance/insurance schedules.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => openModal('fuel')} className="px-4 py-2 bg-orange-50 text-orange-600 border border-orange-200 rounded-lg font-bold hover:bg-orange-100 transition-all flex items-center gap-2">
            <Fuel size={16}/> Log Fuel
          </button>
          <button onClick={() => openModal('service')} className="px-4 py-2 bg-blue-50 text-blue-600 border border-blue-200 rounded-lg font-bold hover:bg-blue-100 transition-all flex items-center gap-2">
            <Wrench size={16}/> Log Service
          </button>
          <button onClick={() => openModal('vehicle')} className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all ml-2">
            <Plus size={16} /> Add Vehicle
          </button>
        </div>
      </div>

      <div className="flex border-b border-brand-charcoal/10 bg-white/40 rounded-t-2xl overflow-hidden glass-panel">
        <button onClick={() => setActiveTab('vehicles')} className={`flex-1 py-4 font-bold text-sm flex justify-center items-center gap-2 ${activeTab === 'vehicles' ? 'text-brand-purple border-b-2 border-brand-purple bg-white/50' : 'text-gray-500 hover:bg-white/30'}`}>
          <CarFront size={16}/> Vehicle Roster
        </button>
        <button onClick={() => setActiveTab('fuel')} className={`flex-1 py-4 font-bold text-sm flex justify-center items-center gap-2 ${activeTab === 'fuel' ? 'text-brand-purple border-b-2 border-brand-purple bg-white/50' : 'text-gray-500 hover:bg-white/30'}`}>
          <Fuel size={16}/> Fuel Logs
        </button>
        <button onClick={() => setActiveTab('maintenance')} className={`flex-1 py-4 font-bold text-sm flex justify-center items-center gap-2 ${activeTab === 'maintenance' ? 'text-brand-purple border-b-2 border-brand-purple bg-white/50' : 'text-gray-500 hover:bg-white/30'}`}>
          <Settings size={16}/> Maintenance Logs
        </button>
      </div>

      <div className="glass-panel p-6 shadow-neu-light min-h-[500px]">
        
        {activeTab === 'vehicles' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-brand-navy/5 p-4 rounded-xl border border-brand-navy/10 flex justify-between items-center">
                <div>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Total Fleet</p>
                  <p className="text-2xl font-black text-brand-navy">{fleet.length}</p>
                </div>
                <Truck size={32} className="text-brand-purple opacity-20"/>
              </div>
              <div className="bg-green-50 p-4 rounded-xl border border-green-100 flex justify-between items-center">
                <div>
                  <p className="text-xs font-bold text-green-700 uppercase tracking-widest">Active / On Road</p>
                  <p className="text-2xl font-black text-green-600">{fleet.filter(f => f.status === 'Active').length}</p>
                </div>
                <CheckCircle2 size={32} className="text-green-500 opacity-20"/>
              </div>
              <div className="bg-orange-50 p-4 rounded-xl border border-orange-100 flex justify-between items-center">
                <div>
                  <p className="text-xs font-bold text-orange-700 uppercase tracking-widest">Insurance Due &lt;30d</p>
                  <p className="text-2xl font-black text-orange-600">{fleet.filter(f => isInsuranceDue(f.insuranceExp)).length}</p>
                </div>
                <ShieldAlert size={32} className="text-orange-500 opacity-20"/>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {fleet.map(v => (
                <div key={v.id} className="bg-white/60 border border-white rounded-xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row gap-4 justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="bg-yellow-400 text-black font-mono font-black px-3 py-1 rounded border-2 border-black tracking-widest">{v.regNo}</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${v.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {v.status}
                      </span>
                    </div>
                    <h3 className="font-bold text-brand-navy text-lg">{v.model}</h3>
                    <p className="text-xs font-semibold text-gray-500 mb-4">Capacity: {v.capacity} • {v.fuel}</p>
                    
                    <div className="flex items-center gap-6">
                      <div>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Odometer</p>
                        <p className="font-mono font-bold text-brand-charcoal">{v.odometer.toLocaleString()} km</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Insurance Validity</p>
                        {isInsuranceDue(v.insuranceExp) ? (
                          <p className="font-bold text-orange-600 flex items-center gap-1"><ShieldAlert size={14}/> {v.insuranceExp}</p>
                        ) : (
                          <p className="font-bold text-green-600 flex items-center gap-1"><ShieldCheck size={14}/> {v.insuranceExp}</p>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-row md:flex-col gap-2 justify-center">
                    <button className="flex-1 px-4 py-2 bg-gray-50 text-gray-600 border border-gray-200 rounded-lg text-xs font-bold hover:bg-white transition-all">Edit Info</button>
                    <button className="flex-1 px-4 py-2 bg-gray-50 text-gray-600 border border-gray-200 rounded-lg text-xs font-bold hover:bg-white transition-all">View History</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {(activeTab === 'fuel' || activeTab === 'maintenance') && (
          <div className="text-center py-16">
            {activeTab === 'fuel' ? <Fuel size={48} className="mx-auto text-gray-300 mb-4" /> : <Wrench size={48} className="mx-auto text-gray-300 mb-4" />}
            <h3 className="text-xl font-bold text-brand-navy mb-2">{activeTab === 'fuel' ? 'Fuel Consumption Logs' : 'Maintenance & Repair Logs'}</h3>
            <p className="text-gray-500 max-w-md mx-auto mb-6">Track expenses, analyze efficiency, and keep a digital record of all vehicle-related costs.</p>
            <button onClick={() => openModal(activeTab === 'fuel' ? 'fuel' : 'service')} className="px-6 py-2 bg-brand-navy text-white font-bold rounded-lg hover:bg-brand-purple transition-all">Log New Entry</button>
          </div>
        )}

      </div>

      {/* Dynamic Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setShowModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 w-full max-w-md bg-[#e0e5ec] rounded-2xl shadow-neu-dark overflow-hidden">
              <div className="px-6 py-4 border-b border-brand-charcoal/10 flex justify-between items-center bg-white/40">
                <h3 className="font-bold text-brand-navy">
                  {modalType === 'vehicle' ? 'Register New Vehicle' : modalType === 'fuel' ? 'Log Fuel Refill' : 'Log Maintenance Service'}
                </h3>
              </div>
              
              {modalType === 'vehicle' && (
                <form onSubmit={handleSaveVehicle} className="p-6 space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Registration Number *</label>
                    <input required type="text" value={newVehicle.regNo} onChange={e => setNewVehicle({...newVehicle, regNo: e.target.value.toUpperCase()})} className="w-full px-4 py-2 border rounded-xl uppercase font-mono" placeholder="KA-01-AB-1234" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Make & Model *</label>
                    <input required type="text" value={newVehicle.model} onChange={e => setNewVehicle({...newVehicle, model: e.target.value})} className="w-full px-4 py-2 border rounded-xl" placeholder="e.g. Tata Ace Gold" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 mb-1">Load Capacity</label>
                      <input type="text" value={newVehicle.capacity} onChange={e => setNewVehicle({...newVehicle, capacity: e.target.value})} className="w-full px-4 py-2 border rounded-xl" placeholder="e.g. 750 Kg" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 mb-1">Fuel Type</label>
                      <select value={newVehicle.fuel} onChange={e => setNewVehicle({...newVehicle, fuel: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white">
                        <option>Diesel</option><option>Petrol</option><option>CNG</option><option>EV</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 mb-1">Current Odometer (km)</label>
                      <input required type="number" value={newVehicle.odometer} onChange={e => setNewVehicle({...newVehicle, odometer: e.target.value})} className="w-full px-4 py-2 border rounded-xl font-mono" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 mb-1">Insurance Expiry Date</label>
                      <input required type="date" value={newVehicle.insuranceExp} onChange={e => setNewVehicle({...newVehicle, insuranceExp: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white" />
                    </div>
                  </div>
                  <div className="flex gap-3 pt-4 border-t border-gray-200 mt-4">
                    <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 rounded-xl font-bold bg-white/50 text-brand-charcoal">Cancel</button>
                    <button type="submit" className="flex-1 py-3 rounded-xl font-bold bg-brand-navy text-white shadow-neu-dark">Save Vehicle</button>
                  </div>
                </form>
              )}

              {modalType !== 'vehicle' && (
                <div className="p-6 text-center text-gray-500">
                  <p>Form fields for {modalType} entry will go here.</p>
                  <button onClick={() => setShowModal(false)} className="mt-4 px-6 py-2 bg-brand-navy text-white rounded-lg font-bold">Close</button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default FleetManagement;
