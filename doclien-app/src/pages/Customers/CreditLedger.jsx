import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, History, CheckCircle2, AlertCircle, Banknote, Calendar, ChevronRight } from 'lucide-react';

const CreditLedger = () => {
  const [customers, setCustomers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showSettleModal, setShowSettleModal] = useState(false);
  const [settleAmount, setSettleAmount] = useState('');

  useEffect(() => {
    // Mock Data
    const mockCustomers = [
      { 
        id: '1', name: 'Priya Patel', phone: '+91 9123456789', outstanding: 15000, daysOverdue: 45,
        history: [
          { id: 'h1', date: '2026-05-01', type: 'Credit Given', amount: 20000, desc: 'Invoice #INV-2041' },
          { id: 'h2', date: '2026-05-15', type: 'Payment Received', amount: 5000, desc: 'UPI Payment via PhonePe' }
        ]
      },
      { 
        id: '2', name: 'Neha Gupta', phone: '+91 9876512345', outstanding: 4500, daysOverdue: 12,
        history: [
          { id: 'h3', date: '2026-06-05', type: 'Credit Given', amount: 4500, desc: 'Invoice #INV-2105' }
        ]
      },
      { 
        id: '3', name: 'Vikram Verma', phone: '+91 9001122334', outstanding: 45000, daysOverdue: 90,
        history: [
          { id: 'h4', date: '2026-03-15', type: 'Credit Given', amount: 50000, desc: 'Invoice #INV-1890' },
          { id: 'h5', date: '2026-04-10', type: 'Payment Received', amount: 5000, desc: 'Cash' }
        ]
      }
    ];
    setCustomers(mockCustomers);
    if (mockCustomers.length > 0) setSelectedCustomer(mockCustomers[0]);
  }, []);

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.phone.includes(searchQuery)
  );

  const handleSettle = (e) => {
    e.preventDefault();
    if (!settleAmount || isNaN(settleAmount) || settleAmount <= 0) return;
    
    // Optimistic update
    const updatedHistory = [
      { id: Date.now().toString(), date: new Date().toISOString().split('T')[0], type: 'Payment Received', amount: Number(settleAmount), desc: 'Manual Settlement' },
      ...selectedCustomer.history
    ];
    
    const newOutstanding = Math.max(0, selectedCustomer.outstanding - Number(settleAmount));
    
    const updatedCustomer = { ...selectedCustomer, outstanding: newOutstanding, history: updatedHistory };
    
    setCustomers(customers.map(c => c.id === updatedCustomer.id ? updatedCustomer : c));
    setSelectedCustomer(updatedCustomer);
    setShowSettleModal(false);
    setSettleAmount('');
  };

  return (
    <div className="h-full flex flex-col gap-6 relative">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-black text-brand-navy tracking-tight">Credit Ledger</h1>
          <p className="text-brand-charcoal/60 text-sm font-medium">Track outstanding balances and record debt settlements.</p>
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-6 min-h-0">
        {/* LEFT PANE: Customer List */}
        <div className="w-full lg:w-[350px] flex flex-col gap-4 flex-shrink-0">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-charcoal/50" size={20} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search debtors..."
              className="w-full pl-12 pr-4 py-3 rounded-xl glass-input text-brand-navy font-semibold outline-none focus:ring-2 focus:ring-brand-purple/40 shadow-neu-light"
            />
          </div>

          <div className="glass-panel flex-1 overflow-y-auto shadow-neu-light p-2">
            {filteredCustomers.length === 0 ? (
              <div className="p-8 text-center text-brand-charcoal/50">
                <CheckCircle2 size={40} className="mx-auto mb-3 text-green-500 opacity-50" />
                <p className="font-semibold">No outstanding dues found.</p>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {filteredCustomers.map(c => (
                  <div 
                    key={c.id}
                    onClick={() => setSelectedCustomer(c)}
                    className={`p-4 rounded-xl cursor-pointer transition-all border-l-4 ${selectedCustomer?.id === c.id ? 'bg-white shadow-neu-light border-brand-purple' : 'bg-transparent hover:bg-white/50 border-transparent'}`}
                  >
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-bold text-brand-navy truncate">{c.name}</h4>
                      <span className="text-sm font-black text-orange-600">₹{c.outstanding.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-brand-charcoal/60">{c.phone}</span>
                      <span className={`font-semibold flex items-center gap-1 ${c.daysOverdue > 30 ? 'text-red-500' : 'text-brand-charcoal/50'}`}>
                        {c.daysOverdue > 30 && <AlertCircle size={12} />}
                        {c.daysOverdue} days overdue
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT PANE: Selected Customer Ledger */}
        <div className="flex-1 glass-panel shadow-neu-light flex flex-col overflow-hidden">
          {selectedCustomer ? (
            <>
              {/* Header */}
              <div className="p-6 border-b border-brand-charcoal/10 bg-white/30 flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold text-brand-navy">{selectedCustomer.name}</h2>
                  <p className="text-sm text-brand-charcoal/60">{selectedCustomer.phone}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-brand-charcoal/50 uppercase tracking-wider mb-1">Current Outstanding</p>
                  <p className="text-3xl font-black text-orange-600">₹{selectedCustomer.outstanding.toLocaleString()}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="p-4 border-b border-brand-charcoal/10 flex gap-3 bg-white/10">
                <button 
                  onClick={() => setShowSettleModal(true)}
                  disabled={selectedCustomer.outstanding === 0}
                  className="px-6 py-2.5 rounded-xl font-bold bg-brand-navy text-white shadow-neu-dark hover:bg-brand-purple transition-all flex items-center gap-2 disabled:opacity-50"
                >
                  <Banknote size={18} /> Settle Debt
                </button>
                <button className="px-6 py-2.5 rounded-xl font-bold bg-white/50 border border-white text-brand-navy hover:bg-white transition-all flex items-center gap-2">
                  <Calendar size={18} /> Send Reminder
                </button>
              </div>

              {/* Timeline */}
              <div className="flex-1 overflow-y-auto p-6 bg-white/20">
                <h3 className="font-bold text-brand-navy mb-6 flex items-center gap-2">
                  <History size={18} className="text-brand-purple" /> Transaction History
                </h3>
                
                <div className="relative border-l-2 border-brand-charcoal/10 ml-3 space-y-8">
                  {selectedCustomer.history.map(tx => (
                    <div key={tx.id} className="relative pl-6">
                      <div className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 border-white shadow-sm ${tx.type === 'Credit Given' ? 'bg-orange-500' : 'bg-green-500'}`} />
                      <div className="bg-white/60 p-4 rounded-xl border border-white shadow-sm">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${tx.type === 'Credit Given' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'}`}>
                              {tx.type}
                            </span>
                            <h4 className="font-semibold text-brand-navy mt-2">{tx.desc}</h4>
                          </div>
                          <div className="text-right">
                            <span className="text-sm text-brand-charcoal/60 block mb-1">{tx.date}</span>
                            <span className={`font-black ${tx.type === 'Credit Given' ? 'text-orange-600' : 'text-green-600'}`}>
                              {tx.type === 'Credit Given' ? '+' : '-'}₹{tx.amount.toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-brand-charcoal/40">
              <History size={64} className="mb-4 opacity-20" />
              <p className="font-semibold text-lg">Select a customer to view their ledger</p>
            </div>
          )}
        </div>
      </div>

      {/* Settlement Modal */}
      <AnimatePresence>
        {showSettleModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowSettleModal(false)}
              className="absolute inset-0 bg-brand-navy/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="relative z-10 glass-modal bg-[#e0e5ec] w-full max-w-md p-6 overflow-hidden"
            >
              <h2 className="text-2xl font-bold text-brand-navy mb-2">Settle Debt</h2>
              <p className="text-sm text-brand-charcoal/70 mb-6">Record a payment received from {selectedCustomer?.name}.</p>
              
              <div className="bg-orange-50 border border-orange-200 p-4 rounded-xl mb-6">
                <p className="text-xs font-bold text-orange-600 uppercase mb-1">Total Outstanding</p>
                <p className="text-2xl font-black text-orange-700">₹{selectedCustomer?.outstanding.toLocaleString()}</p>
              </div>

              <form onSubmit={handleSettle}>
                <div className="mb-6">
                  <label className="text-sm font-semibold text-brand-charcoal block mb-2">Amount Received (₹)</label>
                  <input 
                    type="number" 
                    value={settleAmount}
                    onChange={e => setSettleAmount(e.target.value)}
                    max={selectedCustomer?.outstanding}
                    placeholder="Enter amount..."
                    className="w-full px-4 py-3 rounded-xl bg-white text-brand-navy font-bold text-lg outline-none focus:ring-2 focus:ring-brand-purple/40 border border-brand-charcoal/10"
                    required
                  />
                  <button type="button" onClick={() => setSettleAmount(selectedCustomer?.outstanding)} className="text-xs font-bold text-brand-purple mt-2 hover:underline">
                    Settle Full Amount
                  </button>
                </div>

                <div className="flex gap-3">
                  <button type="button" onClick={() => setShowSettleModal(false)} className="flex-1 py-3 rounded-xl font-bold bg-white/50 text-brand-charcoal hover:bg-white transition-all">
                    Cancel
                  </button>
                  <button type="submit" className="flex-1 py-3 rounded-xl font-bold bg-brand-purple text-white shadow-neu-dark hover:bg-purple-600 transition-all">
                    Record Payment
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

export default CreditLedger;
