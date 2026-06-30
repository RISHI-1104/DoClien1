import React, { useState } from 'react';
import { Truck, UploadCloud, FileText, CheckCircle, IndianRupee, MessageSquare, Plus, Download } from 'lucide-react';
import toast from 'react-hot-toast';

const MOCK_POS = [];

const MOCK_PAYMENTS = [];

const VendorPortal = () => {
  const [activeTab, setActiveTab] = useState('Orders');
  const [invoiceModal, setInvoiceModal] = useState(false);

  const handleInvoiceSubmit = (e) => {
    e.preventDefault();
    toast.success('Invoice submitted successfully for processing!');
    setInvoiceModal(false);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      
      {/* Portal Header */}
      <div className="bg-brand-navy rounded-3xl p-8 text-white shadow-neu-dark relative overflow-hidden flex justify-between items-center">
        <Truck size={200} className="absolute -right-10 -bottom-10 text-white/5" />
        <div>
          <h1 className="text-3xl font-black mb-2 flex items-center gap-3">
            Vendor Self-Service Portal
          </h1>
          <p className="text-white/70 font-semibold">Welcome back, <span className="text-white font-bold">Furniture World India Pvt Ltd.</span></p>
          <div className="flex gap-4 mt-6">
            <span className="bg-white/10 px-3 py-1 rounded text-sm font-bold border border-white/20">GSTIN: 07AABCF0000A1Z5</span>
            <span className="bg-white/10 px-3 py-1 rounded text-sm font-bold border border-white/20">Net 30 Terms</span>
          </div>
        </div>
        <div className="text-right z-10">
          <button onClick={() => setInvoiceModal(true)} className="px-6 py-3 bg-brand-purple hover:bg-white hover:text-brand-purple text-white rounded-xl shadow-md font-black transition-colors flex items-center gap-2">
            <UploadCloud size={20} /> Submit Invoice
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center"><FileText size={24}/></div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Active POs</p>
            <p className="text-2xl font-black text-brand-navy">2</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-orange-50 text-orange-500 rounded-xl flex items-center justify-center"><IndianRupee size={24}/></div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Pending Payment</p>
            <p className="text-2xl font-black text-brand-navy">₹1,70,000</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-green-50 text-green-500 rounded-xl flex items-center justify-center"><CheckCircle size={24}/></div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Received (YTD)</p>
            <p className="text-2xl font-black text-brand-navy">₹12,45,000</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-gray-200">
        {['Orders', 'Payments', 'Communication'].map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`py-3 px-4 font-bold text-sm border-b-2 transition-colors ${activeTab === tab ? 'border-brand-purple text-brand-purple' : 'border-transparent text-gray-500 hover:text-brand-navy'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 min-h-[400px]">
        {activeTab === 'Orders' && (
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100 text-[10px] uppercase tracking-widest text-gray-500 font-bold">
                <th className="p-4 pl-6 rounded-tl-2xl">PO Number</th>
                <th className="p-4">Date</th>
                <th className="p-4">Items Summary</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Status</th>
                <th className="p-4 pr-6 text-right rounded-tr-2xl">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {MOCK_POS.map((po, i) => (
                <tr key={i} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 pl-6 font-bold text-brand-navy">{po.id}</td>
                  <td className="p-4 text-gray-600 font-semibold">{po.date}</td>
                  <td className="p-4 text-gray-600 truncate max-w-xs">{po.items}</td>
                  <td className="p-4 font-black">₹{po.amount.toLocaleString()}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                      po.status === 'Sent' ? 'bg-blue-100 text-blue-700' :
                      po.status === 'Partially Received' ? 'bg-orange-100 text-orange-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {po.status}
                    </span>
                  </td>
                  <td className="p-4 pr-6 text-right">
                    <button className="text-brand-purple hover:underline font-bold text-xs flex items-center justify-end gap-1 w-full"><Download size={14}/> PDF</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {activeTab === 'Payments' && (
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100 text-[10px] uppercase tracking-widest text-gray-500 font-bold">
                <th className="p-4 pl-6 rounded-tl-2xl">Date</th>
                <th className="p-4">UTR / Ref No</th>
                <th className="p-4">Against PO</th>
                <th className="p-4 text-right rounded-tr-2xl pr-6">Amount Received</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {MOCK_PAYMENTS.map((pay, i) => (
                <tr key={i} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 pl-6 font-semibold text-gray-600">{pay.date}</td>
                  <td className="p-4 font-mono font-bold text-brand-navy">{pay.ref}</td>
                  <td className="p-4 font-bold text-brand-purple">{pay.against}</td>
                  <td className="p-4 pr-6 text-right font-black text-green-600">+ ₹{pay.amount.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {activeTab === 'Communication' && (
          <div className="p-8 flex flex-col items-center justify-center h-[400px] text-center">
            <MessageSquare size={48} className="text-gray-300 mb-4" />
            <h3 className="text-xl font-black text-brand-navy mb-2">Message the Business</h3>
            <p className="text-gray-500 max-w-sm mb-6 font-semibold">Have a question about a PO or payment? Send a direct message to the procurement team.</p>
            <button className="px-6 py-2 bg-brand-navy text-white rounded-lg shadow font-bold hover:bg-brand-purple transition-colors">Compose Message</button>
          </div>
        )}
      </div>

      {/* Invoice Submission Modal */}
      {invoiceModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-brand-navy/60 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-neu-dark overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h2 className="text-xl font-black text-brand-navy">Submit Invoice</h2>
              <button onClick={() => setInvoiceModal(false)} className="text-gray-400 hover:text-red-500 font-bold">Close</button>
            </div>
            <form onSubmit={handleInvoiceSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Against PO Number *</label>
                <select required className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-brand-purple font-semibold bg-white">
                  <option value="">Select PO...</option>
                  {MOCK_POS.filter(p => p.status !== 'Fulfilled').map(po => (
                    <option key={po.id}>{po.id}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Invoice Amount (₹) *</label>
                <input type="number" required className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-brand-purple font-semibold" placeholder="e.g. 45000" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Upload Invoice PDF *</label>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:bg-brand-purple/5 hover:border-brand-purple transition-colors cursor-pointer">
                  <UploadCloud size={24} className="mx-auto text-gray-400 mb-2" />
                  <p className="text-sm font-bold text-brand-purple">Click to upload or drag & drop</p>
                  <p className="text-xs text-gray-500 mt-1">PDF only, max 5MB</p>
                </div>
              </div>
              <button type="submit" className="w-full py-3 bg-brand-purple text-white rounded-xl shadow-md font-black hover:bg-brand-navy transition-all mt-4">
                Submit Invoice
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default VendorPortal;
