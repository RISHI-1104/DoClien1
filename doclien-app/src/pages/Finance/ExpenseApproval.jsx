import React, { useState } from 'react';
import { UserCheck, UploadCloud, FileCheck, XCircle, Clock, CheckCircle2, Search, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const MOCK_EXPENSES = [];

const ExpenseApproval = () => {
  const [expenses, setExpenses] = useState(MOCK_EXPENSES);
  const [showModal, setShowModal] = useState(false);
  const [selectedExpense, setSelectedExpense] = useState(null);
  const [actionReason, setActionReason] = useState('');
  const [filter, setFilter] = useState('Pending');

  const [newExp, setNewExp] = useState({ date: '', category: '', amount: '', vendor: '', desc: '' });

  const handleAction = (id, status) => {
    if(!actionReason && status === 'Rejected') {
      return toast.error("Rejection reason is required!");
    }
    setExpenses(expenses.map(e => e.id === id ? { ...e, status, reason: actionReason } : e));
    setSelectedExpense(null);
    setActionReason('');
    toast.success(`Expense ${status}! Notification sent to staff.`);
  };

  const handleSubmitClaim = (e) => {
    e.preventDefault();
    const exp = {
      id: `EXP-${Math.floor(2000 + Math.random() * 8000)}`,
      staff: 'Current User',
      dept: 'My Department',
      status: 'Pending',
      ...newExp,
      amount: Number(newExp.amount)
    };
    setExpenses([exp, ...expenses]);
    setShowModal(false);
    toast.success('Expense claim submitted for approval!');
    setNewExp({ date: '', category: '', amount: '', vendor: '', desc: '' });
  };

  const filteredExpenses = expenses.filter(e => filter === 'All' || e.status === filter);

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><UserCheck className="text-brand-purple" /> Staff Expense Approval</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Review, approve, or reject employee expense claims with workflow routing.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all">
          <UploadCloud size={16} /> Submit New Claim
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass-card p-6 border-l-4 border-l-orange-500">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Pending Review</p>
          <p className="text-3xl font-black text-orange-600">{expenses.filter(e => e.status === 'Pending').length}</p>
        </div>
        <div className="glass-card p-6 border-l-4 border-l-green-500">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Approved This Month</p>
          <p className="text-3xl font-black text-green-600">{expenses.filter(e => e.status === 'Approved').length}</p>
        </div>
        <div className="glass-card p-6 border-l-4 border-l-red-500">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Rejected</p>
          <p className="text-3xl font-black text-red-500">{expenses.filter(e => e.status === 'Rejected').length}</p>
        </div>
        <div className="glass-card p-6 border-l-4 border-l-brand-purple bg-brand-purple/5">
          <p className="text-xs font-bold text-brand-purple uppercase tracking-widest mb-1">Total Payout Pending</p>
          <p className="text-3xl font-black text-brand-navy">
            ₹{expenses.filter(e => e.status === 'Pending').reduce((sum, e) => sum + e.amount, 0).toLocaleString()}
          </p>
        </div>
      </div>

      <div className="glass-panel overflow-hidden shadow-neu-light flex flex-col min-h-[500px]">
        <div className="p-4 border-b border-brand-charcoal/10 bg-white/30 flex justify-between items-center">
          <div className="flex bg-white/50 border border-gray-200 rounded-lg p-1">
            {['Pending', 'Approved', 'Rejected', 'All'].map(f => (
              <button 
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded text-sm font-bold transition-all ${filter === f ? 'bg-white shadow-sm text-brand-purple' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
            <input type="text" placeholder="Search staff or vendor..." className="pl-9 pr-4 py-1.5 bg-white border border-gray-200 rounded text-sm outline-none focus:border-brand-purple"/>
          </div>
        </div>

        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-brand-navy/5 text-xs uppercase tracking-wider text-brand-charcoal/60 border-b border-brand-charcoal/10">
                <th className="px-6 py-4 font-semibold">Staff Details</th>
                <th className="px-6 py-4 font-semibold">Expense Date & Category</th>
                <th className="px-6 py-4 font-semibold">Vendor & Purpose</th>
                <th className="px-6 py-4 font-semibold text-right">Amount</th>
                <th className="px-6 py-4 font-semibold text-center">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-charcoal/10 text-sm">
              {filteredExpenses.map(exp => (
                <tr key={exp.id} className="hover:bg-white/30 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-bold text-brand-navy">{exp.staff}</p>
                    <p className="text-xs text-gray-500 font-semibold mt-0.5">{exp.id} • {exp.dept}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-semibold text-gray-700">{exp.date}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">{exp.category}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-bold text-brand-navy max-w-[200px] truncate" title={exp.vendor}>{exp.vendor}</p>
                    <p className="text-xs text-gray-500 font-semibold mt-0.5 max-w-[200px] truncate" title={exp.desc}>{exp.desc}</p>
                  </td>
                  <td className="px-6 py-4 text-right font-black text-brand-purple text-lg">
                    ₹{exp.amount.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      exp.status === 'Pending' ? 'bg-orange-100 text-orange-700' :
                      exp.status === 'Approved' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {exp.status === 'Pending' ? <Clock size={12}/> : exp.status === 'Approved' ? <CheckCircle2 size={12}/> : <XCircle size={12}/>}
                      {exp.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {exp.status === 'Pending' ? (
                      <button onClick={() => setSelectedExpense(exp)} className="text-xs font-bold bg-brand-purple text-white px-4 py-2 rounded-lg hover:bg-brand-navy transition-colors shadow-sm">
                        Review
                      </button>
                    ) : (
                      <span className="text-xs text-gray-400 font-semibold italic">Processed</span>
                    )}
                  </td>
                </tr>
              ))}
              {filteredExpenses.length === 0 && (
                <tr><td colSpan="6" className="text-center py-10 text-gray-500 font-semibold">No expense claims found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Review & Approve Modal */}
      <AnimatePresence>
        {selectedExpense && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setSelectedExpense(null)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 w-full max-w-xl bg-[#e0e5ec] rounded-2xl shadow-neu-dark overflow-hidden">
              <div className="px-6 py-4 border-b border-brand-charcoal/10 flex justify-between items-center bg-white/40">
                <div>
                  <h3 className="font-black text-brand-navy text-lg">Review Expense Claim</h3>
                  <p className="text-xs font-bold text-gray-500">{selectedExpense.id} • Submitted by {selectedExpense.staff}</p>
                </div>
                <button onClick={() => setSelectedExpense(null)} className="text-gray-500 hover:text-red-500 font-bold text-sm">Close</button>
              </div>
              
              <div className="p-6">
                <div className="flex gap-6 mb-6">
                  {/* Mock Receipt Image */}
                  <div className="w-32 h-40 bg-gray-200 rounded-xl border border-gray-300 flex items-center justify-center flex-col text-gray-400">
                    <FileCheck size={32} className="mb-2"/>
                    <span className="text-[10px] font-bold uppercase">Receipt.jpg</span>
                  </div>
                  
                  <div className="flex-1 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-[10px] font-bold text-gray-500 uppercase">Amount Claimed</p>
                        <p className="text-3xl font-black text-brand-purple">₹{selectedExpense.amount.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-gray-500 uppercase">Date of Expense</p>
                        <p className="font-bold text-brand-navy text-lg">{selectedExpense.date}</p>
                      </div>
                    </div>
                    
                    <div className="bg-white/50 p-3 rounded-lg border border-gray-100">
                      <p className="text-[10px] font-bold text-gray-500 uppercase mb-1">Vendor & Details</p>
                      <p className="font-bold text-brand-navy">{selectedExpense.vendor}</p>
                      <p className="text-sm text-gray-600 italic mt-1">"{selectedExpense.desc}"</p>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-xs font-bold text-gray-500 mb-1">Manager Comments / Rejection Reason</label>
                  <input type="text" value={actionReason} onChange={e => setActionReason(e.target.value)} className="w-full px-4 py-2 border rounded-xl outline-none focus:border-brand-purple bg-white" placeholder="Optional for approval, required for rejection..." />
                </div>

                <div className="flex gap-3">
                  <button onClick={() => handleAction(selectedExpense.id, 'Rejected')} className="flex-1 py-3 rounded-xl font-bold bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 transition-all flex items-center justify-center gap-2">
                    <XCircle size={18}/> Reject Claim
                  </button>
                  <button onClick={() => handleAction(selectedExpense.id, 'Approved')} className="flex-1 py-3 rounded-xl font-bold bg-green-500 text-white shadow-md hover:bg-green-600 transition-all flex items-center justify-center gap-2">
                    <CheckCircle2 size={18}/> Approve Payout
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Submit Claim Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setShowModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 w-full max-w-lg bg-[#e0e5ec] rounded-2xl shadow-neu-dark overflow-hidden">
              <div className="px-6 py-4 border-b border-brand-charcoal/10 flex justify-between items-center bg-white/40">
                <h3 className="font-bold text-brand-navy">Submit Staff Expense</h3>
                <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-red-500 font-bold text-sm">Close</button>
              </div>
              <form onSubmit={handleSubmitClaim} className="p-6 space-y-4">
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Expense Date *</label>
                    <input required type="date" value={newExp.date} onChange={e => setNewExp({...newExp, date: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Amount (₹) *</label>
                    <input required type="number" min="1" value={newExp.amount} onChange={e => setNewExp({...newExp, amount: e.target.value})} className="w-full px-4 py-2 border rounded-xl font-bold" placeholder="0" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Category *</label>
                    <select required value={newExp.category} onChange={e => setNewExp({...newExp, category: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white">
                      <option value="">Select...</option>
                      <option>Travel/Fuel</option>
                      <option>Meals</option>
                      <option>Software Subs</option>
                      <option>Office Supplies</option>
                      <option>Client Entertainment</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Vendor Name *</label>
                    <input required type="text" value={newExp.vendor} onChange={e => setNewExp({...newExp, vendor: e.target.value})} className="w-full px-4 py-2 border rounded-xl" placeholder="e.g. Indigo Airlines" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Business Purpose / Description *</label>
                  <textarea required rows="2" value={newExp.desc} onChange={e => setNewExp({...newExp, desc: e.target.value})} className="w-full p-3 border rounded-xl text-sm outline-none focus:border-brand-purple" placeholder="Why was this expense incurred?"></textarea>
                </div>

                <div className="p-4 border-2 border-dashed border-gray-300 rounded-xl bg-white/50 text-center cursor-pointer hover:border-brand-purple hover:bg-brand-purple/5 transition-colors">
                  <UploadCloud size={24} className="mx-auto text-gray-400 mb-2"/>
                  <p className="text-sm font-bold text-brand-navy">Upload Receipt Image</p>
                  <p className="text-[10px] text-gray-500 mt-1 uppercase tracking-widest">JPG, PNG or PDF up to 5MB</p>
                </div>

                <div className="flex gap-3 pt-4 border-t border-gray-200 mt-4">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 rounded-xl font-bold bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 transition-all">Cancel</button>
                  <button type="submit" className="flex-1 py-3 rounded-xl font-bold bg-brand-navy text-white shadow-md hover:bg-brand-purple transition-all">Submit to Manager</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default ExpenseApproval;
