import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, Filter, MoreVertical, Edit2, Phone, Mail, FileText } from 'lucide-react';
import { collection, query, getDocs } from 'firebase/firestore';
import { db } from '../../utils/firebase';

const CustomersDatabase = () => {
  const [customers, setCustomers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data for initial build
    setTimeout(() => {
      setCustomers([
        { id: '1', name: 'Rahul Sharma', phone: '+91 9876543210', email: 'rahul.s@example.com', spends: 45000, outstanding: 0, status: 'Active' },
        { id: '2', name: 'Priya Patel', phone: '+91 9123456789', email: 'priya@techcorp.in', spends: 120500, outstanding: 15000, status: 'Active' },
        { id: '3', name: 'Amit Singh', phone: '+91 9988776655', email: 'amit.singh@gmail.com', spends: 8500, outstanding: 0, status: 'Inactive' },
        { id: '4', name: 'Neha Gupta', phone: '+91 9876512345', email: 'neha.g@retail.co.in', spends: 56000, outstanding: 4500, status: 'Active' },
        { id: '5', name: 'Vikram Verma', phone: '+91 9001122334', email: 'vikram.v@logistics.com', spends: 210000, outstanding: 45000, status: 'Warning' },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.phone.includes(searchQuery)
  );

  return (
    <div className="h-full flex flex-col gap-6">
      {/* Header & Controls */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-black text-brand-navy tracking-tight">Customer Database</h1>
          <p className="text-brand-charcoal/60 text-sm font-medium">Manage your clients, view history, and track outstanding balances.</p>
        </div>
        <button className="px-6 py-2.5 rounded-xl font-bold bg-brand-navy text-white shadow-neu-dark hover:bg-brand-purple transition-all flex items-center gap-2">
          <Plus size={18} /> Add Customer
        </button>
      </div>

      <div className="glass-panel p-4 flex gap-4 items-center shadow-neu-light">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-charcoal/50" size={20} />
          <input 
            type="text" 
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search by name, phone, or email..."
            className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/50 text-brand-navy font-semibold outline-none focus:ring-2 focus:ring-brand-purple/40 border border-white"
          />
        </div>
        <button className="px-4 py-3 rounded-xl bg-white/50 border border-white text-brand-navy font-semibold hover:bg-white flex items-center gap-2 transition-all">
          <Filter size={18} /> Filters
        </button>
      </div>

      {/* Table Area */}
      <div className="glass-panel flex-1 overflow-hidden shadow-neu-light flex flex-col">
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-brand-navy/5 text-xs uppercase tracking-wider text-brand-charcoal/60 border-b border-brand-charcoal/10 sticky top-0 backdrop-blur-md z-10">
                <th className="px-6 py-4 font-semibold">Customer Name</th>
                <th className="px-6 py-4 font-semibold">Contact Info</th>
                <th className="px-6 py-4 font-semibold text-right">Total Spends</th>
                <th className="px-6 py-4 font-semibold text-right">Outstanding</th>
                <th className="px-6 py-4 font-semibold text-center">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-charcoal/10 text-sm">
              {loading ? (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-brand-charcoal/50">
                    <div className="w-8 h-8 border-4 border-brand-purple border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                    Loading customers...
                  </td>
                </tr>
              ) : filteredCustomers.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-brand-charcoal/50 font-semibold">
                    No customers found matching your search.
                  </td>
                </tr>
              ) : (
                filteredCustomers.map(c => (
                  <tr key={c.id} className="hover:bg-white/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-brand-purple/10 text-brand-purple flex items-center justify-center font-bold">
                          {c.name.charAt(0)}
                        </div>
                        <span className="font-bold text-brand-navy group-hover:text-brand-purple transition-colors">{c.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-brand-charcoal">
                      <div className="flex items-center gap-1.5 mb-1"><Phone size={14} className="opacity-50" /> {c.phone}</div>
                      <div className="flex items-center gap-1.5 text-xs opacity-70"><Mail size={14} className="opacity-50" /> {c.email}</div>
                    </td>
                    <td className="px-6 py-4 text-right font-bold text-brand-navy">₹{c.spends.toLocaleString()}</td>
                    <td className="px-6 py-4 text-right">
                      {c.outstanding > 0 ? (
                        <span className="font-bold text-orange-600">₹{c.outstanding.toLocaleString()}</span>
                      ) : (
                        <span className="font-semibold text-brand-charcoal/50">₹0</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        c.status === 'Active' ? 'bg-green-100 text-green-700' :
                        c.status === 'Warning' ? 'bg-orange-100 text-orange-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 bg-white/50 hover:bg-white rounded-lg text-brand-charcoal transition-colors border border-white" title="View Ledgers"><FileText size={16} /></button>
                        <button className="p-2 bg-white/50 hover:bg-white rounded-lg text-brand-purple transition-colors border border-white" title="Edit Customer"><Edit2 size={16} /></button>
                        <button className="p-2 bg-white/50 hover:bg-white rounded-lg text-brand-charcoal transition-colors border border-white"><MoreVertical size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Info */}
        <div className="p-4 border-t border-brand-charcoal/10 bg-white/30 flex justify-between items-center text-sm font-semibold text-brand-charcoal/60">
          <span>Showing {filteredCustomers.length} entries</span>
          <div className="flex gap-1">
            <button className="px-3 py-1 rounded border border-brand-charcoal/20 hover:bg-white transition-colors" disabled>Prev</button>
            <button className="px-3 py-1 rounded bg-brand-purple text-white transition-colors">1</button>
            <button className="px-3 py-1 rounded border border-brand-charcoal/20 hover:bg-white transition-colors">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomersDatabase;
