import React, { useState } from 'react';
import { Repeat, Plus, Play, Pause, XCircle, CreditCard, Users, TrendingUp, Search } from 'lucide-react';
import toast from 'react-hot-toast';

const MOCK_SUBS = [];

const MOCK_PLANS = [];

const SubscriptionManager = () => {
  const [subs, setSubs] = useState(MOCK_SUBS);
  const [showAssign, setShowAssign] = useState(false);

  const toggleStatus = (id, currentStatus) => {
    if (currentStatus === 'Cancelled') return;
    const newStatus = currentStatus === 'Active' ? 'Paused' : 'Active';
    setSubs(subs.map(s => s.id === id ? { ...s, status: newStatus } : s));
    toast.success(`Subscription ${newStatus.toLowerCase()}!`);
  };

  const cancelSub = (id) => {
    if (confirm('Are you sure you want to cancel this subscription? This cannot be undone.')) {
      setSubs(subs.map(s => s.id === id ? { ...s, status: 'Cancelled' } : s));
      toast.success('Subscription cancelled.');
    }
  };

  const generateInvoices = () => {
    toast.success('Cron job triggered: 2 pending invoices generated successfully!');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><Repeat className="text-brand-purple" /> Recurring Billing</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Manage subscriptions, plans, and auto-generated invoices.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={generateInvoices} className="px-4 py-2 bg-white text-brand-navy border border-brand-navy rounded-lg shadow-sm font-bold hover:bg-gray-50 transition-all flex items-center gap-2">
            <Play size={16} /> Run Billing Now
          </button>
          <button onClick={() => setShowAssign(true)} className="px-4 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all flex items-center gap-2">
            <Plus size={16} /> Assign Subscription
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="glass-card p-6 border-l-4 border-l-brand-purple">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1 flex items-center gap-1"><TrendingUp size={12}/> MRR</p>
          <p className="text-3xl font-black text-brand-navy">₹20,000</p>
        </div>
        <div className="glass-card p-6 border-l-4 border-l-blue-500">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1 flex items-center gap-1"><TrendingUp size={12}/> ARR</p>
          <p className="text-3xl font-black text-brand-navy">₹3,60,000</p>
        </div>
        <div className="glass-card p-6 border-l-4 border-l-green-500">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1 flex items-center gap-1"><Users size={12}/> Active Subscribers</p>
          <p className="text-3xl font-black text-brand-navy">{subs.filter(s => s.status === 'Active').length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Subscriptions Table */}
        <div className="lg:col-span-2 glass-panel shadow-neu-light overflow-hidden">
          <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-white/50">
            <h3 className="font-bold text-brand-navy">Active Subscriptions</h3>
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
              <input type="text" placeholder="Search customer..." className="pl-8 pr-3 py-1.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-brand-purple" />
            </div>
          </div>
          
          <table className="w-full text-left bg-white">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100 text-[10px] uppercase tracking-widest text-gray-500 font-bold">
                <th className="p-4 pl-6">Customer</th>
                <th className="p-4">Plan / Amount</th>
                <th className="p-4">Next Billing</th>
                <th className="p-4">Status</th>
                <th className="p-4 pr-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {subs.map(sub => (
                <tr key={sub.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="p-4 pl-6 font-bold text-brand-navy">{sub.customer}</td>
                  <td className="p-4">
                    <p className="font-semibold text-gray-800">{sub.plan}</p>
                    <p className="text-xs text-brand-purple font-black">₹{sub.amount.toLocaleString()}</p>
                  </td>
                  <td className="p-4 font-semibold text-gray-600">{sub.nextBilling}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                      sub.status === 'Active' ? 'bg-green-100 text-green-700' :
                      sub.status === 'Paused' ? 'bg-orange-100 text-orange-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {sub.status}
                    </span>
                  </td>
                  <td className="p-4 pr-6 text-right">
                    {sub.status !== 'Cancelled' && (
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => toggleStatus(sub.id, sub.status)}
                          className={`p-1.5 rounded transition-colors ${sub.status === 'Active' ? 'text-orange-500 hover:bg-orange-50' : 'text-green-500 hover:bg-green-50'}`}
                          title={sub.status === 'Active' ? 'Pause' : 'Resume'}
                        >
                          {sub.status === 'Active' ? <Pause size={16}/> : <Play size={16}/>}
                        </button>
                        <button onClick={() => cancelSub(sub.id)} className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors" title="Cancel Subscription">
                          <XCircle size={16}/>
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Plans List */}
        <div className="glass-panel p-6 shadow-neu-light h-fit bg-gradient-to-b from-white to-gray-50/50">
          <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-4">
            <h3 className="font-bold text-brand-navy flex items-center gap-2"><CreditCard size={18} className="text-brand-purple"/> Available Plans</h3>
            <button className="text-brand-purple hover:bg-brand-purple/10 p-1 rounded transition-colors"><Plus size={16}/></button>
          </div>
          <div className="space-y-3">
            {MOCK_PLANS.map((plan, i) => (
              <div key={i} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:border-brand-purple/40 transition-colors">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold text-brand-navy">{plan.name}</h4>
                  <span className="text-[10px] font-bold bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded uppercase">{plan.cycle}</span>
                </div>
                <p className="text-xl font-black text-brand-purple">₹{plan.amount.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Assign Modal */}
      {showAssign && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-brand-navy/60 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-neu-dark overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h2 className="text-xl font-black text-brand-navy">Assign Subscription</h2>
              <button onClick={() => setShowAssign(false)} className="text-gray-400 hover:text-red-500 font-bold">Close</button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Select Customer *</label>
                <select className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none bg-white font-semibold">
                  <option>Select...</option>
                  <option>Global Tech</option>
                  <option>Retail Hub</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Select Plan *</label>
                <select className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none bg-white font-semibold">
                  <option>Select...</option>
                  {MOCK_PLANS.map(p => <option key={p.name}>{p.name} - ₹{p.amount}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Start Date</label>
                  <input type="date" className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none font-semibold"/>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">End Date (Optional)</label>
                  <input type="date" className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none font-semibold"/>
                </div>
              </div>
              <button onClick={() => setShowAssign(false)} className="w-full py-3 bg-brand-purple text-white rounded-xl shadow-md font-black hover:bg-brand-navy transition-all mt-4">
                Start Subscription
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default SubscriptionManager;
