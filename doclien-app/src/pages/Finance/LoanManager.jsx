import React, { useState } from 'react';
import { Landmark, Plus, ArrowDownToLine, Calendar, Banknote, ListCollapse, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const MOCK_LOANS = [];

const LoanManager = () => {
  const [loans, setLoans] = useState(MOCK_LOANS);
  const [showModal, setShowModal] = useState(false);
  const [selectedLoan, setSelectedLoan] = useState(null);

  const [newLoan, setNewLoan] = useState({ lender: '', purpose: '', principal: '', rate: '', tenure: '', startDate: '' });

  // Calculate EMI: P * R * (1+R)^N / ((1+R)^N - 1)
  const calculateEMI = (p, r_annual, n_months) => {
    const r_monthly = (r_annual / 12) / 100;
    if (r_monthly === 0) return p / n_months;
    return (p * r_monthly * Math.pow(1 + r_monthly, n_months)) / (Math.pow(1 + r_monthly, n_months) - 1);
  };

  const getLoanDetails = (loan) => {
    const emi = calculateEMI(loan.principal, loan.rate, loan.tenure);
    const totalPayment = emi * loan.tenure;
    const totalInterest = totalPayment - loan.principal;
    
    // Simplistic amortized balance calculation for paid EMIs
    const r_monthly = (loan.rate / 12) / 100;
    let balance = loan.principal;
    for(let i=0; i<loan.paidEMIs; i++){
      let interest = balance * r_monthly;
      let principal = emi - interest;
      balance -= principal;
    }

    return { emi, totalPayment, totalInterest, balance: Math.max(0, balance) };
  };

  const handleSaveLoan = (e) => {
    e.preventDefault();
    const loan = {
      id: `LN-${Math.floor(2000 + Math.random() * 8000)}`,
      ...newLoan,
      principal: Number(newLoan.principal),
      rate: Number(newLoan.rate),
      tenure: Number(newLoan.tenure),
      paidEMIs: 0
    };
    
    setLoans([loan, ...loans]);
    setShowModal(false);
    toast.success('Loan account added successfully!');
    setNewLoan({ lender: '', purpose: '', principal: '', rate: '', tenure: '', startDate: '' });
  };

  const recordPayment = (id) => {
    if(window.confirm('Record payment for this month\'s EMI?')) {
      setLoans(loans.map(l => l.id === id ? { ...l, paidEMIs: Math.min(l.paidEMIs + 1, l.tenure) } : l));
      toast.success('EMI Payment Recorded!');
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><Landmark className="text-brand-purple" /> Loan & EMI Tracker</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Manage business loans, auto-calculate EMIs, and track amortization schedules.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all">
          <Plus size={16} /> Add Loan Account
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card p-4 border-l-4 border-l-brand-purple">
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Active Loans</p>
          <p className="text-2xl font-black text-brand-navy">{loans.length}</p>
        </div>
        <div className="glass-card p-4 border-l-4 border-l-blue-500">
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Total Principal Sanctioned</p>
          <p className="text-2xl font-black text-blue-600">₹{loans.reduce((sum, l) => sum + l.principal, 0).toLocaleString()}</p>
        </div>
        <div className="glass-card p-4 border-l-4 border-l-red-500">
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Total Outstanding Principal</p>
          <p className="text-2xl font-black text-red-600">
            ₹{Math.floor(loans.reduce((sum, l) => sum + getLoanDetails(l).balance, 0)).toLocaleString()}
          </p>
        </div>
        <div className="glass-card p-4 border-l-4 border-l-green-500">
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Total Monthly EMI Burden</p>
          <p className="text-2xl font-black text-green-600">
            ₹{Math.floor(loans.reduce((sum, l) => sum + getLoanDetails(l).emi, 0)).toLocaleString()}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {loans.map(loan => {
          const details = getLoanDetails(loan);
          const progress = (loan.paidEMIs / loan.tenure) * 100;
          return (
            <motion.div key={loan.id} className="glass-panel p-6 shadow-neu-light hover:-translate-y-1 transition-transform border-t-4 border-brand-purple">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-black text-brand-navy">{loan.lender}</h3>
                  <p className="text-xs font-bold text-gray-500">{loan.purpose} • {loan.id}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Monthly EMI</p>
                  <p className="text-xl font-black text-red-500">₹{Math.floor(details.emi).toLocaleString()}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6 bg-white/40 p-4 rounded-xl border border-gray-100">
                <div>
                  <p className="text-[10px] font-bold text-gray-500 uppercase">Principal</p>
                  <p className="font-bold text-brand-navy">₹{loan.principal.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-500 uppercase">Int. Rate</p>
                  <p className="font-bold text-brand-navy">{loan.rate}% p.a.</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-500 uppercase">Tenure</p>
                  <p className="font-bold text-brand-navy">{loan.tenure} Mos</p>
                </div>
              </div>

              {/* Progress */}
              <div className="mb-6">
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span className="text-gray-500 uppercase">Repayment Progress</span>
                  <span className="text-brand-purple">{loan.paidEMIs} / {loan.tenure} EMIs Paid</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden mb-2">
                  <div className="h-full bg-brand-purple rounded-full" style={{ width: `${progress}%` }}></div>
                </div>
                <p className="text-xs font-semibold text-gray-400 text-center">Remaining Balance: <span className="font-bold text-red-500">₹{Math.floor(details.balance).toLocaleString()}</span></p>
              </div>

              <div className="flex gap-2">
                <button onClick={() => recordPayment(loan.id)} disabled={loan.paidEMIs >= loan.tenure} className="flex-1 py-2 bg-green-500 text-white rounded-lg font-bold hover:bg-green-600 transition-colors flex items-center justify-center gap-2 disabled:opacity-50">
                  <ArrowDownToLine size={16}/> Record EMI Payment
                </button>
                <button onClick={() => setSelectedLoan(loan)} className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg font-bold hover:bg-gray-200 transition-colors flex items-center justify-center">
                  <ListCollapse size={18}/>
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Add Loan Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setShowModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 w-full max-w-lg bg-[#e0e5ec] rounded-2xl shadow-neu-dark overflow-hidden">
              <div className="px-6 py-4 border-b border-brand-charcoal/10 flex justify-between items-center bg-white/40">
                <h3 className="font-bold text-brand-navy">Add Loan Account</h3>
                <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-red-500 font-bold text-sm">Close</button>
              </div>
              <form onSubmit={handleSaveLoan} className="p-6 space-y-4">
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-xs font-bold text-gray-500 mb-1">Lender / Bank Name *</label>
                    <input required type="text" value={newLoan.lender} onChange={e => setNewLoan({...newLoan, lender: e.target.value})} className="w-full px-4 py-2 border rounded-xl" placeholder="e.g. HDFC Bank" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-bold text-gray-500 mb-1">Purpose of Loan</label>
                    <input required type="text" value={newLoan.purpose} onChange={e => setNewLoan({...newLoan, purpose: e.target.value})} className="w-full px-4 py-2 border rounded-xl" placeholder="e.g. Working Capital" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Principal Amount (₹) *</label>
                    <input required type="number" min="0" value={newLoan.principal} onChange={e => setNewLoan({...newLoan, principal: e.target.value})} className="w-full px-4 py-2 border rounded-xl font-bold" placeholder="0" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Interest Rate (% p.a) *</label>
                    <input required type="number" step="0.1" min="0" value={newLoan.rate} onChange={e => setNewLoan({...newLoan, rate: e.target.value})} className="w-full px-4 py-2 border rounded-xl" placeholder="10.5" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 bg-brand-navy/5 p-4 rounded-xl border border-brand-navy/10 mt-2">
                  <div>
                    <label className="block text-xs font-bold text-brand-navy mb-1 flex items-center gap-1"><Calendar size={12}/> Tenure (Months) *</label>
                    <input required type="number" min="1" value={newLoan.tenure} onChange={e => setNewLoan({...newLoan, tenure: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white" placeholder="e.g. 60" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-brand-navy mb-1 flex items-center gap-1"><Calendar size={12}/> Disbursal Date *</label>
                    <input required type="date" value={newLoan.startDate} onChange={e => setNewLoan({...newLoan, startDate: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white" />
                  </div>
                </div>

                <div className="flex gap-3 pt-4 border-t border-gray-200 mt-4">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 rounded-xl font-bold bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 transition-all">Cancel</button>
                  <button type="submit" className="flex-1 py-3 rounded-xl font-bold bg-brand-navy text-white shadow-md hover:bg-brand-purple transition-all flex items-center justify-center gap-2">
                    <CheckCircle size={16}/> Save Loan Details
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Amortization Schedule View Modal */}
      <AnimatePresence>
        {selectedLoan && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setSelectedLoan(null)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 w-full max-w-3xl bg-[#e0e5ec] rounded-2xl shadow-neu-dark overflow-hidden max-h-[85vh] flex flex-col">
              <div className="px-6 py-4 border-b border-brand-charcoal/10 flex justify-between items-center bg-white/40">
                <div>
                  <h3 className="font-black text-brand-navy">Amortization Schedule</h3>
                  <p className="text-xs font-bold text-gray-500">{selectedLoan.lender} • EMI: ₹{Math.floor(getLoanDetails(selectedLoan).emi).toLocaleString()}</p>
                </div>
                <button onClick={() => setSelectedLoan(null)} className="text-gray-500 hover:text-red-500 font-bold text-sm">Close</button>
              </div>
              <div className="p-6 overflow-y-auto bg-white">
                <table className="w-full text-left border-collapse whitespace-nowrap">
                  <thead>
                    <tr className="bg-gray-50 text-xs font-bold text-gray-500 uppercase border-b border-gray-200">
                      <th className="py-3 px-4">Month</th>
                      <th className="py-3 px-4 text-right">EMI Total</th>
                      <th className="py-3 px-4 text-right text-red-500">Interest Portion</th>
                      <th className="py-3 px-4 text-right text-green-600">Principal Portion</th>
                      <th className="py-3 px-4 text-right">Remaining Balance</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {/* Simulated Schedule generation */}
                    {Array.from({length: Math.min(selectedLoan.tenure, 36) /* Cap at 36 for UI performance demo */}).map((_, i) => {
                      const r_monthly = (selectedLoan.rate / 12) / 100;
                      const emi = getLoanDetails(selectedLoan).emi;
                      
                      let balance = selectedLoan.principal;
                      for(let j=0; j<i; j++) {
                        let interest = balance * r_monthly;
                        balance -= (emi - interest);
                      }
                      
                      let currentInterest = balance * r_monthly;
                      let currentPrincipal = emi - currentInterest;
                      let close = balance - currentPrincipal;

                      return (
                        <tr key={i} className={`border-b border-gray-100 ${i < selectedLoan.paidEMIs ? 'bg-green-50/50 opacity-60' : ''}`}>
                          <td className="py-3 px-4 font-bold text-brand-navy flex items-center gap-2">
                            {i < selectedLoan.paidEMIs && <CheckCircle size={14} className="text-green-500"/>} Month {i+1}
                          </td>
                          <td className="py-3 px-4 text-right font-bold">₹{Math.floor(emi).toLocaleString()}</td>
                          <td className="py-3 px-4 text-right text-red-500">₹{Math.floor(currentInterest).toLocaleString()}</td>
                          <td className="py-3 px-4 text-right text-green-600">₹{Math.floor(currentPrincipal).toLocaleString()}</td>
                          <td className="py-3 px-4 text-right font-black">₹{Math.max(0, Math.floor(close)).toLocaleString()}</td>
                        </tr>
                      );
                    })}
                    {selectedLoan.tenure > 36 && (
                      <tr><td colSpan="5" className="text-center py-4 text-gray-400 text-xs italic">... remaining months truncated for preview ...</td></tr>
                    )}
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

export default LoanManager;
