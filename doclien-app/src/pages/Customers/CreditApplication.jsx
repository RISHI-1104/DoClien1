import React, { useState } from 'react';
import { IndianRupee, FileText, CheckCircle, XCircle, Clock, Building2, User, Phone, Mail, FileDigit, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const MOCK_APPS = [];

const CreditApplication = () => {
  const [activeTab, setActiveTab] = useState('admin');
  const [applications, setApplications] = useState(MOCK_APPS);
  const [newApp, setNewApp] = useState({ name: '', business: '', phone: '', email: '', gstin: '', requested: '', reason: '' });

  const handleSubmitApp = (e) => {
    e.preventDefault();
    const app = {
      id: `app_${Date.now()}`,
      ...newApp,
      requested: Number(newApp.requested),
      status: 'Pending',
      date: new Date().toISOString().split('T')[0]
    };
    setApplications([app, ...applications]);
    toast.success('Credit Application Submitted Successfully!');
    setNewApp({ name: '', business: '', phone: '', email: '', gstin: '', requested: '', reason: '' });
  };

  const handleApprove = (id) => {
    if (window.confirm('Approve this credit request?')) {
      setApplications(applications.map(a => a.id === id ? { ...a, status: 'Approved' } : a));
      toast.success('Application Approved. Customer notified via Email/SMS.');
    }
  };

  const handleReject = (id) => {
    if (window.confirm('Reject this credit request?')) {
      setApplications(applications.map(a => a.id === id ? { ...a, status: 'Rejected' } : a));
      toast.error('Application Rejected. Customer notified.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><FileText className="text-brand-purple" /> Credit Applications</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Manage and approve B2B customer credit limit requests.</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-brand-charcoal/10 bg-white/40 rounded-t-2xl overflow-hidden glass-panel">
        <button onClick={() => setActiveTab('admin')} className={`flex-1 py-4 font-bold text-sm flex justify-center items-center gap-2 ${activeTab === 'admin' ? 'text-brand-purple border-b-2 border-brand-purple bg-white/50' : 'text-gray-500 hover:bg-white/30'}`}>
          <IndianRupee size={16}/> Owner Approvals
        </button>
        <button onClick={() => setActiveTab('form')} className={`flex-1 py-4 font-bold text-sm flex justify-center items-center gap-2 ${activeTab === 'form' ? 'text-brand-purple border-b-2 border-brand-purple bg-white/50' : 'text-gray-500 hover:bg-white/30'}`}>
          <Send size={16}/> Public Request Form (Preview)
        </button>
      </div>

      <div className="glass-panel p-6 shadow-neu-light min-h-[500px]">
        
        {/* Admin Approvals View */}
        {activeTab === 'admin' && (
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 flex-1">
                <p className="text-xs font-bold text-orange-600 uppercase">Pending Requests</p>
                <p className="text-2xl font-black text-orange-700">{applications.filter(a => a.status === 'Pending').length}</p>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex-1">
                <p className="text-xs font-bold text-green-600 uppercase">Approved</p>
                <p className="text-2xl font-black text-green-700">{applications.filter(a => a.status === 'Approved').length}</p>
              </div>
            </div>

            <div className="space-y-4">
              {applications.map(app => (
                <div key={app.id} className="bg-white/50 border border-gray-200 rounded-xl p-5 hover:shadow-neu-light transition-all flex flex-col md:flex-row md:items-center justify-between gap-4">
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-bold text-brand-navy text-lg">{app.business}</h3>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                        app.status === 'Pending' ? 'bg-orange-100 text-orange-700' :
                        app.status === 'Approved' ? 'bg-green-100 text-green-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {app.status === 'Pending' && <Clock size={10} className="inline mr-1"/>}
                        {app.status}
                      </span>
                      <span className="text-xs text-gray-400 font-semibold">{app.date}</span>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-3">
                      <div><User size={12} className="inline mr-1 text-brand-purple"/> {app.name}</div>
                      <div><Phone size={12} className="inline mr-1 text-brand-purple"/> {app.phone}</div>
                      <div><Mail size={12} className="inline mr-1 text-brand-purple"/> {app.email}</div>
                      <div><FileDigit size={12} className="inline mr-1 text-brand-purple"/> GST: {app.gstin}</div>
                    </div>
                    
                    <div className="bg-gray-50 p-3 rounded-lg text-sm italic text-gray-600 border border-gray-100">
                      <span className="font-bold text-gray-400 not-italic uppercase text-[10px] block mb-1">Reason for Credit</span>
                      "{app.reason}"
                    </div>
                  </div>

                  <div className="md:border-l border-gray-200 md:pl-6 flex flex-col items-end min-w-[200px]">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Requested Limit</p>
                    <p className="text-2xl font-black text-brand-purple mb-4">₹{app.requested.toLocaleString()}</p>
                    
                    {app.status === 'Pending' && (
                      <div className="flex gap-2 w-full">
                        <button onClick={() => handleReject(app.id)} className="flex-1 py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg font-bold flex items-center justify-center gap-1 transition-colors">
                          <XCircle size={16}/> Reject
                        </button>
                        <button onClick={() => handleApprove(app.id)} className="flex-1 py-2 bg-green-500 text-white hover:bg-green-600 rounded-lg font-bold flex items-center justify-center gap-1 transition-colors shadow-md">
                          <CheckCircle size={16}/> Approve
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Public Request Form Preview */}
        {activeTab === 'form' && (
          <div className="max-w-2xl mx-auto py-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-black text-brand-navy">Apply for Business Credit</h2>
              <p className="text-gray-500 mt-2">Get flexible payment terms for your corporate purchases.</p>
            </div>
            
            <form onSubmit={handleSubmitApp} className="space-y-6 bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input required type="text" value={newApp.name} onChange={e => setNewApp({...newApp, name: e.target.value})} className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:border-brand-purple outline-none" placeholder="John Doe" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Business Name</label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input required type="text" value={newApp.business} onChange={e => setNewApp({...newApp, business: e.target.value})} className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:border-brand-purple outline-none" placeholder="Company Ltd" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input required type="tel" value={newApp.phone} onChange={e => setNewApp({...newApp, phone: e.target.value})} className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:border-brand-purple outline-none" placeholder="+91 98765 43210" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input required type="email" value={newApp.email} onChange={e => setNewApp({...newApp, email: e.target.value})} className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:border-brand-purple outline-none" placeholder="email@company.com" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">GSTIN Number</label>
                  <div className="relative">
                    <FileDigit className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input required type="text" value={newApp.gstin} onChange={e => setNewApp({...newApp, gstin: e.target.value.toUpperCase()})} className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:border-brand-purple outline-none uppercase" placeholder="29ABCDE1234F1Z5" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-brand-purple mb-1">Requested Credit Limit (₹)</label>
                  <div className="relative">
                    <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-purple" size={18} />
                    <input required type="number" min="10000" value={newApp.requested} onChange={e => setNewApp({...newApp, requested: e.target.value})} className="w-full pl-10 pr-4 py-3 border-2 border-brand-purple/30 rounded-xl focus:border-brand-purple outline-none font-black text-lg" placeholder="100000" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Reason for Credit Facility</label>
                <textarea required rows="3" value={newApp.reason} onChange={e => setNewApp({...newApp, reason: e.target.value})} className="w-full p-4 border border-gray-200 rounded-xl focus:border-brand-purple outline-none" placeholder="Please briefly describe why you are applying for credit..." />
              </div>

              <button type="submit" className="w-full py-4 bg-brand-navy text-white font-black text-lg rounded-xl hover:bg-brand-purple transition-all shadow-neu-dark flex justify-center items-center gap-2">
                <Send size={20} /> Submit Application
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};

export default CreditApplication;
