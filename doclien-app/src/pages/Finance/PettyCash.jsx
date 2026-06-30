import React, { useState } from 'react';
import { Wallet, Plus, Minus, FileText, Download, CheckCircle, Calculator, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const MOCK_TRANSACTIONS = [];

const PettyCash = () => {
  const [transactions, setTransactions] = useState(MOCK_TRANSACTIONS);
  const [openingBalance, setOpeningBalance] = useState(1500); // Carried over from yesterday
  const [showModal, setShowModal] = useState(false);
  const [showReconModal, setShowReconModal] = useState(false);
  const [modalType, setModalType] = useState('OUT'); // IN or OUT
  const [actualCash, setActualCash] = useState('');

  const [newTx, setNewTx] = useState({ category: '', desc: '', amount: '', person: '' });

  // Calculations
  const totalIn = transactions.filter(t => t.type === 'IN').reduce((sum, t) => sum + t.amount, 0);
  const totalOut = transactions.filter(t => t.type === 'OUT').reduce((sum, t) => sum + t.amount, 0);
  const closingBalance = openingBalance + totalIn - totalOut;

  const handleSaveTx = (e) => {
    e.preventDefault();
    if(modalType === 'OUT' && Number(newTx.amount) > closingBalance) {
      return toast.error("Insufficient petty cash balance!");
    }

    const tx = {
      id: `PC-00${transactions.length + 1}`,
      type: modalType,
      date: new Date().toLocaleString(),
      ...newTx,
      amount: Number(newTx.amount),
      person: newTx.person || 'Admin'
    };

    setTransactions([tx, ...transactions]);
    setShowModal(false);
    toast.success(modalType === 'IN' ? 'Cash added successfully' : 'Expense recorded successfully');
    setNewTx({ category: '', desc: '', amount: '', person: '' });
  };

  const handleReconcile = (e) => {
    e.preventDefault();
    const diff = Number(actualCash) - closingBalance;
    if(diff === 0) {
      toast.success('Till is perfectly matched! Closing register.');
    } else {
      const type = diff > 0 ? 'IN' : 'OUT';
      const adjTx = {
        id: `PC-ADJ-${Date.now()}`,
        type,
        date: new Date().toLocaleString(),
        category: 'Reconciliation Adj.',
        desc: `Till discrepancy adjustment. Counted: ₹${actualCash}`,
        amount: Math.abs(diff),
        person: 'System'
      };
      setTransactions([adjTx, ...transactions]);
      toast.error(`Till mismatch! Adjusted by ₹${Math.abs(diff)}.`);
    }
    setShowReconModal(false);
    setActualCash('');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><Wallet className="text-brand-purple" /> Petty Cash Register</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Manage physical cash on hand, record daily expenses, and reconcile till.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => { setModalType('OUT'); setShowModal(true); }} className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 border border-red-200 rounded-lg shadow-sm font-bold hover:bg-red-100 transition-all">
            <Minus size={16} /> Record Expense
          </button>
          <button onClick={() => { setModalType('IN'); setShowModal(true); }} className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-600 border border-green-200 rounded-lg shadow-sm font-bold hover:bg-green-100 transition-all">
            <Plus size={16} /> Add Cash
          </button>
        </div>
      </div>

      {/* Cash Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="glass-card p-4 border-l-4 border-l-gray-400">
          <div className="flex justify-between items-center mb-1">
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Opening Balance</p>
          </div>
          <p className="text-2xl font-black text-brand-navy">₹{openingBalance.toLocaleString()}</p>
        </div>
        <div className="glass-card p-4 border-l-4 border-l-green-500">
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Cash In</p>
          <p className="text-2xl font-black text-green-600">+ ₹{totalIn.toLocaleString()}</p>
        </div>
        <div className="glass-card p-4 border-l-4 border-l-red-500">
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Expenses (Out)</p>
          <p className="text-2xl font-black text-red-600">- ₹{totalOut.toLocaleString()}</p>
        </div>
        <div className="glass-card p-4 border-l-4 border-l-brand-purple bg-brand-purple/5 border border-brand-purple/20">
          <div className="flex justify-between items-center mb-1">
            <p className="text-[10px] font-bold text-brand-purple uppercase tracking-widest">Calculated Closing Balance</p>
            <button onClick={() => setShowReconModal(true)} className="text-xs bg-brand-purple text-white px-2 py-0.5 rounded font-bold hover:bg-brand-navy transition-colors">Reconcile</button>
          </div>
          <p className="text-3xl font-black text-brand-navy">₹{closingBalance.toLocaleString()}</p>
        </div>
      </div>

      {/* Transaction Register */}
      <div className="glass-panel overflow-hidden shadow-neu-light flex flex-col min-h-[400px]">
        <div className="p-4 border-b border-brand-charcoal/10 bg-white/30 flex justify-between items-center">
          <h3 className="font-bold text-brand-navy flex items-center gap-2"><FileText size={18} className="text-brand-purple"/> Today's Transactions</h3>
          <button className="text-xs font-bold text-gray-500 flex items-center gap-1 hover:text-brand-navy"><Download size={14}/> Export CSV</button>
        </div>

        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-brand-navy/5 text-xs uppercase tracking-wider text-brand-charcoal/60 border-b border-brand-charcoal/10">
                <th className="px-6 py-4 font-semibold">Time / ID</th>
                <th className="px-6 py-4 font-semibold">Category & Description</th>
                <th className="px-6 py-4 font-semibold">Given To / Source</th>
                <th className="px-6 py-4 font-semibold text-right">Amount (IN)</th>
                <th className="px-6 py-4 font-semibold text-right">Amount (OUT)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-charcoal/10 text-sm">
              {transactions.map(tx => (
                <tr key={tx.id} className="hover:bg-white/30 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-semibold text-gray-600">{tx.date.split(',')[1]}</p>
                    <p className="text-[10px] text-gray-400 font-mono mt-0.5">{tx.id}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className={`font-bold ${tx.type === 'IN' ? 'text-green-700' : 'text-brand-navy'}`}>{tx.category}</p>
                    <p className="text-xs text-gray-500 font-semibold mt-0.5 max-w-[250px] truncate" title={tx.desc}>{tx.desc}</p>
                  </td>
                  <td className="px-6 py-4 font-semibold text-gray-700">{tx.person}</td>
                  <td className="px-6 py-4 text-right font-black text-green-600 bg-green-50/30">
                    {tx.type === 'IN' ? `+ ₹${tx.amount.toLocaleString()}` : '-'}
                  </td>
                  <td className="px-6 py-4 text-right font-black text-red-600 bg-red-50/30">
                    {tx.type === 'OUT' ? `- ₹${tx.amount.toLocaleString()}` : '-'}
                  </td>
                </tr>
              ))}
              {transactions.length === 0 && (
                <tr><td colSpan="5" className="text-center py-10 text-gray-500 font-semibold">No transactions today.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Transaction Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setShowModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 w-full max-w-md bg-[#e0e5ec] rounded-2xl shadow-neu-dark overflow-hidden">
              <div className={`px-6 py-4 border-b border-brand-charcoal/10 flex justify-between items-center ${modalType === 'IN' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                <h3 className="font-bold flex items-center gap-2">
                  {modalType === 'IN' ? <Plus size={18}/> : <Minus size={18}/>}
                  {modalType === 'IN' ? 'Add Cash to Till' : 'Record Petty Cash Expense'}
                </h3>
              </div>
              <form onSubmit={handleSaveTx} className="p-6 space-y-4">
                
                <div className="flex gap-4 mb-2">
                  <div className="flex-1">
                    <label className="block text-xs font-bold text-gray-500 mb-1">Amount (₹) *</label>
                    <input required type="number" min="1" max={modalType === 'OUT' ? closingBalance : undefined} value={newTx.amount} onChange={e => setNewTx({...newTx, amount: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-xl font-black text-2xl text-brand-navy outline-none focus:border-brand-purple" placeholder="0" autoFocus/>
                    {modalType === 'OUT' && <p className="text-[10px] text-gray-400 mt-1">Max available: ₹{closingBalance}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">{modalType === 'IN' ? 'Source / Category' : 'Expense Category'} *</label>
                  {modalType === 'OUT' ? (
                    <select required value={newTx.category} onChange={e => setNewTx({...newTx, category: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white">
                      <option value="">Select Category...</option>
                      <option>Office Supplies</option>
                      <option>Travel/Fuel</option>
                      <option>Meals/Refreshments</option>
                      <option>Postage/Courier</option>
                      <option>Repairs/Maintenance</option>
                      <option>Other</option>
                    </select>
                  ) : (
                    <input required type="text" value={newTx.category} onChange={e => setNewTx({...newTx, category: e.target.value})} className="w-full px-4 py-2 border rounded-xl" placeholder="e.g. Bank Withdrawal, Admin Refill" />
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">{modalType === 'IN' ? 'Added By' : 'Given To (Person Name)'}</label>
                  <input type="text" value={newTx.person} onChange={e => setNewTx({...newTx, person: e.target.value})} className="w-full px-4 py-2 border rounded-xl" placeholder="Name" />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Description / Purpose *</label>
                  <textarea required rows="2" value={newTx.desc} onChange={e => setNewTx({...newTx, desc: e.target.value})} className="w-full p-3 border rounded-xl text-sm outline-none focus:border-brand-purple" placeholder="Provide details..."></textarea>
                </div>

                <div className="flex gap-3 pt-4 border-t border-gray-200">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 rounded-xl font-bold bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 transition-all">Cancel</button>
                  <button type="submit" className={`flex-1 py-3 rounded-xl font-bold text-white shadow-md transition-all ${modalType === 'IN' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'}`}>
                    Save Record
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Till Reconciliation Modal */}
      <AnimatePresence>
        {showReconModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setShowReconModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 w-full max-w-sm bg-[#e0e5ec] rounded-2xl shadow-neu-dark overflow-hidden">
              <div className="p-6 text-center">
                <Calculator size={48} className="mx-auto text-brand-purple mb-4" />
                <h3 className="font-black text-xl text-brand-navy mb-2">Till Reconciliation</h3>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-6">System Balance: <span className="text-brand-purple">₹{closingBalance}</span></p>
                
                <form onSubmit={handleReconcile}>
                  <div className="bg-white p-4 rounded-xl border border-gray-200 mb-6">
                    <label className="block text-xs font-bold text-gray-500 mb-2">Enter Actual Cash Counted (₹)</label>
                    <input required type="number" min="0" value={actualCash} onChange={e => setActualCash(e.target.value)} className="w-full px-4 py-3 border border-brand-purple rounded-xl font-black text-3xl text-brand-navy text-center outline-none ring-2 ring-brand-purple/20" placeholder="0" autoFocus/>
                    
                    {actualCash && Number(actualCash) !== closingBalance && (
                      <div className="mt-3 p-2 bg-red-50 text-red-600 text-xs font-bold rounded flex items-center justify-center gap-1">
                        <AlertCircle size={14}/> Discrepancy of ₹{Math.abs(Number(actualCash) - closingBalance)} will be adjusted.
                      </div>
                    )}
                  </div>
                  
                  <div className="flex gap-3">
                    <button type="button" onClick={() => setShowReconModal(false)} className="flex-1 py-3 rounded-xl font-bold bg-gray-200 text-gray-600 hover:bg-gray-300 transition-all">Cancel</button>
                    <button type="submit" disabled={!actualCash} className="flex-1 py-3 rounded-xl font-bold bg-brand-navy text-white shadow-md hover:bg-brand-purple transition-all disabled:opacity-50">Confirm</button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default PettyCash;
