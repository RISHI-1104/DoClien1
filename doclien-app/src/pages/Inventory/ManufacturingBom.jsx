import React, { useState } from 'react';
import { Settings, Plus, Network, Play, Wrench, Package, Search, ChevronRight, ChevronDown, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSelector } from 'react-redux';
import toast from 'react-hot-toast';

const MOCK_BOMS = [];

const ManufacturingBom = () => {
  const liveProducts = useSelector(state => state.inventory.products);

  const [boms, setBoms] = useState(MOCK_BOMS);
  const [showModal, setShowModal] = useState(false);
  const [expandedId, setExpandedId] = useState(MOCK_BOMS[0].id);

  const [newBom, setNewBom] = useState({ product: '', sku: '', productId: '' });
  const [newComponents, setNewComponents] = useState([{ id: 1, name: '', qty: 1, cost: 0 }]);

  const handleFinishedProductSelect = (e) => {
    const p = liveProducts.find(pr => pr.id === e.target.value);
    if (p) setNewBom(prev => ({ ...prev, productId: p.id, product: p.name, sku: p.sku }));
  };

  const addComponentRow = () => {
    setNewComponents([...newComponents, { id: Date.now(), name: '', qty: 1, cost: 0 }]);
  };

  const updateComponent = (id, field, value) => {
    setNewComponents(newComponents.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  const handleSaveBom = (e) => {
    e.preventDefault();
    const totalCost = newComponents.reduce((sum, c) => sum + (c.qty * c.cost), 0);
    const bom = {
      id: `BOM-00${boms.length + 1}`,
      ...newBom,
      cost: totalCost,
      components: newComponents.map(c => ({ id: `c_${Math.random()}`, name: c.name, qty: c.qty, cost: c.cost }))
    };
    
    setBoms([bom, ...boms]);
    setShowModal(false);
    toast.success('BOM created successfully!');
    setNewBom({ product: '', sku: '' });
    setNewComponents([{ id: 1, name: '', qty: 1, cost: 0 }]);
  };

  const handleProduce = (bomName) => {
    const qty = window.prompt(`How many units of ${bomName} do you want to produce?`);
    if(qty && !isNaN(qty)) {
      toast.success(`Production started for ${qty}x ${bomName}. Raw materials consumed.`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><Settings className="text-brand-purple" /> Bill of Materials (BOM)</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Manage product recipes, component trees, and execute manufacturing orders.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all">
          <Plus size={16} /> Create BOM
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* BOM List */}
        <div className="lg:col-span-1 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input type="text" placeholder="Search products or BOMs..." className="w-full pl-10 pr-4 py-2.5 bg-white/60 border border-gray-200 rounded-xl outline-none focus:border-brand-purple text-sm font-semibold" />
          </div>

          <div className="space-y-3">
            {boms.map(bom => (
              <div 
                key={bom.id}
                onClick={() => setExpandedId(bom.id)}
                className={`p-4 rounded-xl cursor-pointer transition-all border-l-4 ${expandedId === bom.id ? 'bg-white shadow-neu-light border-l-brand-purple' : 'bg-white/40 hover:bg-white/60 border-l-transparent border border-gray-100'}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-brand-navy leading-tight">{bom.product}</h3>
                  <span className="text-[10px] font-bold text-brand-purple bg-brand-purple/10 px-1.5 py-0.5 rounded">{bom.id}</span>
                </div>
                <div className="flex justify-between items-center text-xs text-gray-500 font-semibold">
                  <span>{bom.components.length} Components</span>
                  <span>Est. Cost: ₹{bom.cost.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tree View & Action Panel */}
        <div className="lg:col-span-2 glass-panel p-6 shadow-neu-light min-h-[600px] flex flex-col">
          <AnimatePresence mode="wait">
            {boms.map(bom => bom.id === expandedId && (
              <motion.div key={bom.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex-1 flex flex-col">
                
                <div className="flex justify-between items-start mb-8 pb-6 border-b border-gray-200">
                  <div>
                    <h2 className="text-3xl font-black text-brand-navy mb-1">{bom.product}</h2>
                    <p className="text-sm font-semibold text-gray-500 font-mono">{bom.sku}</p>
                  </div>
                  <button onClick={() => handleProduce(bom.product)} className="flex items-center gap-2 px-6 py-3 bg-green-500 text-white rounded-xl shadow-md font-bold hover:bg-green-600 transition-all">
                    <Play size={18} fill="currentColor"/> Produce Now
                  </button>
                </div>

                <h3 className="font-bold text-brand-navy flex items-center gap-2 mb-6"><Network size={18} className="text-brand-purple"/> Component Tree</h3>
                
                <div className="flex-1 bg-white/40 rounded-xl p-6 border border-gray-100">
                  {/* Root Node */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-brand-navy text-white p-2 rounded-lg"><Package size={20}/></div>
                    <div>
                      <p className="font-bold text-brand-navy">{bom.product}</p>
                      <p className="text-xs text-gray-500 font-semibold">Finished Good (1 Unit)</p>
                    </div>
                  </div>

                  {/* Branches */}
                  <div className="ml-5 border-l-2 border-gray-200 pl-6 space-y-4 relative">
                    {bom.components.map((comp, idx) => (
                      <div key={comp.id} className="relative flex items-center justify-between group">
                        {/* Connecting Line */}
                        <div className="absolute -left-6 top-1/2 w-6 border-t-2 border-gray-200"></div>
                        
                        <div className="flex items-center gap-3">
                          <div className="bg-gray-100 text-gray-600 p-1.5 rounded"><Wrench size={14}/></div>
                          <div>
                            <p className="font-bold text-gray-700 text-sm group-hover:text-brand-purple transition-colors">{comp.name}</p>
                            <p className="text-xs text-gray-400 font-semibold">Qty Needed: {comp.qty}</p>
                          </div>
                        </div>
                        <span className="text-sm font-bold text-gray-500">₹{(comp.qty * comp.cost).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 bg-brand-navy/5 p-4 rounded-xl flex justify-between items-center border border-brand-navy/10">
                  <span className="font-bold text-gray-600 uppercase tracking-widest text-xs">Total Assembly Cost</span>
                  <span className="text-2xl font-black text-brand-navy">₹{bom.cost.toLocaleString()}</span>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* Add BOM Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setShowModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 w-full max-w-2xl bg-[#e0e5ec] rounded-2xl shadow-neu-dark overflow-hidden">
              <div className="px-6 py-4 border-b border-brand-charcoal/10 flex justify-between items-center bg-white/40">
                <h3 className="font-bold text-brand-navy">Create Bill of Materials</h3>
                <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-red-500 font-bold text-sm">Close</button>
              </div>
              <form onSubmit={handleSaveBom} className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
                
                <div className="bg-white p-4 rounded-xl border border-gray-200">
                  <label className="block text-xs font-bold text-gray-500 mb-1">Finished Product *</label>
                  <select required onChange={handleFinishedProductSelect} defaultValue="" className="w-full px-4 py-2 border rounded-lg bg-gray-50 font-semibold text-brand-navy">
                    <option value="" disabled>Select a product from inventory...</option>
                    {liveProducts.map(p => (
                      <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>
                    ))}
                  </select>
                  {newBom.sku && (
                    <p className="text-xs text-gray-400 mt-1 font-mono">SKU: {newBom.sku}</p>
                  )}
                </div>

                <div>
                  <h4 className="font-bold text-brand-navy mb-3 text-sm">Raw Materials / Components</h4>
                  <div className="space-y-3">
                    <div className="grid grid-cols-12 gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-wider px-1">
                      <div className="col-span-6">Component Name</div>
                      <div className="col-span-3 text-center">Quantity</div>
                      <div className="col-span-3 text-right">Est. Unit Cost</div>
                    </div>
                    
                    {newComponents.map(comp => (
                      <div key={comp.id} className="grid grid-cols-12 gap-2 items-center">
                        <div className="col-span-6">
                          <input required type="text" value={comp.name} onChange={e => updateComponent(comp.id, 'name', e.target.value)} placeholder="Search component..." className="w-full px-3 py-2 border rounded-lg text-sm" />
                        </div>
                        <div className="col-span-3">
                          <input required type="number" min="0.01" step="0.01" value={comp.qty} onChange={e => updateComponent(comp.id, 'qty', Number(e.target.value))} className="w-full px-3 py-2 border rounded-lg text-sm text-center" />
                        </div>
                        <div className="col-span-3">
                          <input required type="number" min="0" value={comp.cost} onChange={e => updateComponent(comp.id, 'cost', Number(e.target.value))} className="w-full px-3 py-2 border rounded-lg text-sm text-right" />
                        </div>
                      </div>
                    ))}
                  </div>
                  <button type="button" onClick={addComponentRow} className="mt-3 text-sm font-bold text-brand-purple flex items-center gap-1 hover:underline">
                    <Plus size={14} /> Add Component
                  </button>
                </div>

                <div className="flex gap-3 pt-4 border-t border-gray-200">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 rounded-xl font-bold bg-white/50 text-brand-charcoal hover:bg-white transition-all">Cancel</button>
                  <button type="submit" className="flex-1 py-3 rounded-xl font-bold bg-brand-navy text-white shadow-neu-dark hover:bg-brand-purple transition-all flex items-center justify-center gap-2">
                    <CheckCircle size={16}/> Save BOM Recipe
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

export default ManufacturingBom;
