import React, { useState } from 'react';
import { Plus, Search, FileDown, X, Edit2, Trash2, Eye, Receipt, CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const INITIAL_INVOICES = [
  { id: 'INV-001', customer: 'Rahul Sharma', email: 'rahul@example.com', amount: 12500, tax: 18, date: '2026-06-15', due: '2026-06-30', status: 'Paid', items: [{ desc: 'Consulting Services', qty: 1, rate: 12500 }] },
  { id: 'INV-002', customer: 'Priya Patel', email: 'priya@example.com', amount: 8750, tax: 18, date: '2026-06-14', due: '2026-06-29', status: 'Pending', items: [{ desc: 'Product Design', qty: 1, rate: 8750 }] },
  { id: 'INV-003', customer: 'Vikram Verma', email: 'vikram@example.com', amount: 4500, tax: 12, date: '2026-06-10', due: '2026-06-25', status: 'Overdue', items: [{ desc: 'Software License', qty: 1, rate: 4500 }] },
  { id: 'INV-004', customer: 'Anita Reddy', email: 'anita@example.com', amount: 22000, tax: 18, date: '2026-06-08', due: '2026-06-23', status: 'Paid', items: [{ desc: 'Annual Maintenance', qty: 1, rate: 22000 }] },
  { id: 'INV-005', customer: 'Suresh Iyer', email: 'suresh@example.com', amount: 6300, tax: 5, date: '2026-06-05', due: '2026-06-20', status: 'Pending', items: [{ desc: 'Hardware Supply', qty: 3, rate: 2100 }] },
];

const EMPTY_FORM = {
  customer: '', email: '', date: new Date().toISOString().split('T')[0],
  due: '', tax: 18, status: 'Pending',
  items: [{ desc: '', qty: 1, rate: 0 }],
};

const STATUS_CONFIG = {
  Paid:    { color: 'bg-green-100 text-green-700', icon: <CheckCircle size={12} /> },
  Pending: { color: 'bg-yellow-100 text-yellow-700', icon: <Clock size={12} /> },
  Overdue: { color: 'bg-red-100 text-red-700', icon: <AlertTriangle size={12} /> },
};

const downloadCSV = (invoices) => {
  const rows = [
    ['Invoice #', 'Customer', 'Email', 'Amount (₹)', 'Tax (%)', 'Total (₹)', 'Date', 'Due Date', 'Status'],
    ...invoices.map(inv => {
      const total = inv.amount + (inv.amount * inv.tax / 100);
      return [inv.id, inv.customer, inv.email, inv.amount, inv.tax, total.toFixed(2), inv.date, inv.due, inv.status];
    }),
  ];
  const csv = rows.map(r => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `invoices_${Date.now()}.csv`; a.click();
  URL.revokeObjectURL(url);
};

const Invoices = () => {
  const [invoices, setInvoices] = useState(INITIAL_INVOICES);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [viewInvoice, setViewInvoice] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [deleteId, setDeleteId] = useState(null);

  const nextId = () => `INV-${String(invoices.length + 1).padStart(3, '0')}`;

  const subtotal = form.items.reduce((s, i) => s + (Number(i.qty) * Number(i.rate)), 0);
  const taxAmt = subtotal * (Number(form.tax) / 100);
  const totalAmt = subtotal + taxAmt;

  const openAdd = () => { setForm(EMPTY_FORM); setEditingId(null); setShowModal(true); };
  const openEdit = (inv) => {
    setForm({ customer: inv.customer, email: inv.email, date: inv.date, due: inv.due, tax: inv.tax, status: inv.status, items: inv.items });
    setEditingId(inv.id);
    setShowModal(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.customer || !form.date || !form.due) { toast.error('Fill in all required fields.'); return; }
    if (editingId) {
      setInvoices(prev => prev.map(inv => inv.id === editingId ? { ...inv, ...form, amount: subtotal } : inv));
      toast.success('Invoice updated!');
    } else {
      const newInv = { id: nextId(), ...form, amount: subtotal };
      setInvoices(prev => [newInv, ...prev]);
      toast.success('Invoice created!');
    }
    setShowModal(false);
  };

  const handleDelete = (id) => {
    setInvoices(prev => prev.filter(inv => inv.id !== id));
    setDeleteId(null);
    toast.success('Invoice deleted.');
  };

  const handleMarkPaid = (id) => {
    setInvoices(prev => prev.map(inv => inv.id === id ? { ...inv, status: 'Paid' } : inv));
    toast.success('Invoice marked as Paid!');
  };

  const addItem = () => setForm(f => ({ ...f, items: [...f.items, { desc: '', qty: 1, rate: 0 }] }));
  const removeItem = (i) => setForm(f => ({ ...f, items: f.items.filter((_, idx) => idx !== i) }));
  const updateItem = (i, field, val) => setForm(f => ({ ...f, items: f.items.map((it, idx) => idx === i ? { ...it, [field]: val } : it) }));

  const filtered = invoices.filter(inv => {
    const matchSearch = inv.customer.toLowerCase().includes(search.toLowerCase()) || inv.id.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'All' || inv.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const totalRevenue = invoices.filter(i => i.status === 'Paid').reduce((s, i) => s + i.amount, 0);
  const totalPending = invoices.filter(i => i.status === 'Pending').reduce((s, i) => s + i.amount, 0);
  const totalOverdue = invoices.filter(i => i.status === 'Overdue').reduce((s, i) => s + i.amount, 0);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><Receipt className="text-brand-purple" /> Invoices</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Create, manage, and track all invoices.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={() => downloadCSV(filtered)} className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-brand-navy rounded-xl shadow-sm font-bold hover:bg-gray-50 transition-all">
            <FileDown size={16} /> Export CSV
          </button>
          <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-xl shadow-md font-bold hover:bg-brand-purple transition-all">
            <Plus size={16} /> New Invoice
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Collected', value: totalRevenue, color: 'border-l-green-500', bg: 'bg-green-500/10 text-green-600' },
          { label: 'Pending', value: totalPending, color: 'border-l-yellow-400', bg: 'bg-yellow-400/10 text-yellow-600' },
          { label: 'Overdue', value: totalOverdue, color: 'border-l-red-500', bg: 'bg-red-500/10 text-red-600' },
        ].map(s => (
          <div key={s.label} className={`glass-card p-5 flex items-center gap-4 border-l-4 ${s.color}`}>
            <div className={`p-3 rounded-xl ${s.bg}`}><Receipt size={20} /></div>
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">{s.label}</p>
              <p className="text-2xl font-black text-brand-navy">₹{s.value.toLocaleString()}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input type="text" placeholder="Search by customer or invoice ID…" value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-gray-200 bg-white outline-none focus:border-brand-purple font-semibold text-sm" />
        </div>
        <div className="flex gap-2">
          {['All', 'Paid', 'Pending', 'Overdue'].map(s => (
            <button key={s} onClick={() => setFilterStatus(s)}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${filterStatus === s ? 'bg-brand-navy text-white shadow-md' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="glass-panel overflow-hidden shadow-neu-light">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-brand-navy/5 text-xs uppercase tracking-wider text-brand-charcoal/60 border-b border-brand-charcoal/10">
              <th className="px-6 py-4 font-semibold">Invoice #</th>
              <th className="px-6 py-4 font-semibold">Customer</th>
              <th className="px-6 py-4 font-semibold text-right">Amount</th>
              <th className="px-6 py-4 font-semibold">Date</th>
              <th className="px-6 py-4 font-semibold">Due Date</th>
              <th className="px-6 py-4 font-semibold text-center">Status</th>
              <th className="px-6 py-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-charcoal/5 text-sm">
            {filtered.length === 0 && (
              <tr><td colSpan={7} className="px-6 py-16 text-center text-gray-400 font-semibold">No invoices found.</td></tr>
            )}
            {filtered.map(inv => {
              const cfg = STATUS_CONFIG[inv.status];
              return (
                <tr key={inv.id} className="hover:bg-white/40 transition-colors group">
                  <td className="px-6 py-4 font-bold text-brand-navy">{inv.id}</td>
                  <td className="px-6 py-4">
                    <p className="font-semibold text-brand-charcoal">{inv.customer}</p>
                    <p className="text-xs text-gray-400">{inv.email}</p>
                  </td>
                  <td className="px-6 py-4 text-right font-black text-brand-navy">₹{inv.amount.toLocaleString()}</td>
                  <td className="px-6 py-4 text-gray-600">{inv.date}</td>
                  <td className="px-6 py-4 text-gray-600">{inv.due}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${cfg.color}`}>
                      {cfg.icon} {inv.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => setViewInvoice(inv)} title="View" className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-brand-purple transition-colors"><Eye size={15} /></button>
                      <button onClick={() => openEdit(inv)} title="Edit" className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-brand-navy transition-colors"><Edit2 size={15} /></button>
                      {inv.status !== 'Paid' && (
                        <button onClick={() => handleMarkPaid(inv.id)} title="Mark Paid" className="p-1.5 rounded-lg hover:bg-green-100 text-gray-500 hover:text-green-600 transition-colors"><CheckCircle size={15} /></button>
                      )}
                      <button onClick={() => setDeleteId(inv.id)} title="Delete" className="p-1.5 rounded-lg hover:bg-red-50 text-gray-500 hover:text-red-500 transition-colors"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setShowModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="relative z-10 w-full max-w-2xl bg-[#e0e5ec] rounded-2xl shadow-neu-dark overflow-hidden max-h-[90vh] flex flex-col">
              <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                <h3 className="font-black text-brand-navy text-lg">{editingId ? 'Edit Invoice' : 'New Invoice'}</h3>
                <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-red-500 transition-colors"><X size={20} /></button>
              </div>
              <form onSubmit={handleSave} className="p-6 space-y-5 overflow-y-auto">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Customer Name *</label>
                    <input required type="text" value={form.customer} onChange={e => setForm(f => ({ ...f, customer: e.target.value }))}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-xl outline-none focus:border-brand-purple font-semibold text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Customer Email</label>
                    <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-xl outline-none focus:border-brand-purple font-semibold text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Invoice Date *</label>
                    <input required type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-xl outline-none focus:border-brand-purple font-semibold text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Due Date *</label>
                    <input required type="date" value={form.due} onChange={e => setForm(f => ({ ...f, due: e.target.value }))}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-xl outline-none focus:border-brand-purple font-semibold text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Tax Rate (%)</label>
                    <select value={form.tax} onChange={e => setForm(f => ({ ...f, tax: Number(e.target.value) }))}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-xl outline-none focus:border-brand-purple font-semibold text-sm">
                      {[0, 5, 12, 18, 28].map(r => <option key={r} value={r}>{r}% GST</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Status</label>
                    <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-xl outline-none focus:border-brand-purple font-semibold text-sm">
                      {['Pending', 'Paid', 'Overdue'].map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>

                {/* Line Items */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-bold text-gray-500">Line Items</label>
                    <button type="button" onClick={addItem} className="text-xs font-bold text-brand-purple hover:underline flex items-center gap-1"><Plus size={12} /> Add Item</button>
                  </div>
                  <div className="space-y-2">
                    {form.items.map((item, i) => (
                      <div key={i} className="flex gap-2 items-center">
                        <input type="text" placeholder="Description" value={item.desc} onChange={e => updateItem(i, 'desc', e.target.value)}
                          className="flex-1 px-3 py-2 bg-white border border-gray-200 rounded-xl outline-none focus:border-brand-purple font-semibold text-sm" />
                        <input type="number" placeholder="Qty" value={item.qty} min={1} onChange={e => updateItem(i, 'qty', e.target.value)}
                          className="w-16 px-3 py-2 bg-white border border-gray-200 rounded-xl outline-none focus:border-brand-purple font-semibold text-sm text-center" />
                        <input type="number" placeholder="Rate" value={item.rate} min={0} onChange={e => updateItem(i, 'rate', e.target.value)}
                          className="w-28 px-3 py-2 bg-white border border-gray-200 rounded-xl outline-none focus:border-brand-purple font-semibold text-sm" />
                        {form.items.length > 1 && (
                          <button type="button" onClick={() => removeItem(i)} className="text-gray-400 hover:text-red-500 transition-colors"><X size={16} /></button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Totals */}
                <div className="bg-white/60 rounded-xl p-4 space-y-1 text-sm font-semibold border border-gray-100">
                  <div className="flex justify-between text-gray-600"><span>Subtotal</span><span>₹{subtotal.toLocaleString()}</span></div>
                  <div className="flex justify-between text-gray-600"><span>Tax ({form.tax}%)</span><span>₹{taxAmt.toFixed(2)}</span></div>
                  <div className="flex justify-between text-brand-navy font-black text-base border-t border-gray-200 pt-2 mt-2"><span>Total</span><span>₹{totalAmt.toFixed(2)}</span></div>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button type="button" onClick={() => setShowModal(false)} className="px-6 py-2 rounded-xl border border-gray-300 font-bold text-gray-600 hover:bg-gray-50 transition-all">Cancel</button>
                  <button type="submit" className="px-6 py-2 rounded-xl bg-brand-navy text-white font-bold hover:bg-brand-purple transition-all shadow-md">
                    {editingId ? 'Update Invoice' : 'Create Invoice'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* View Modal */}
      <AnimatePresence>
        {viewInvoice && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setViewInvoice(null)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-neu-dark overflow-hidden">
              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-brand-navy text-white">
                <div>
                  <h3 className="font-black text-lg">{viewInvoice.id}</h3>
                  <p className="text-sm text-white/70">{viewInvoice.customer}</p>
                </div>
                <button onClick={() => setViewInvoice(null)} className="text-white/60 hover:text-white"><X size={20} /></button>
              </div>
              <div className="p-6 space-y-4 text-sm">
                <div className="grid grid-cols-2 gap-3">
                  <div><p className="text-xs text-gray-400 font-bold">Date</p><p className="font-semibold">{viewInvoice.date}</p></div>
                  <div><p className="text-xs text-gray-400 font-bold">Due Date</p><p className="font-semibold">{viewInvoice.due}</p></div>
                  <div><p className="text-xs text-gray-400 font-bold">Email</p><p className="font-semibold">{viewInvoice.email || '—'}</p></div>
                  <div><p className="text-xs text-gray-400 font-bold">Status</p>
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold ${STATUS_CONFIG[viewInvoice.status].color}`}>
                      {STATUS_CONFIG[viewInvoice.status].icon} {viewInvoice.status}
                    </span>
                  </div>
                </div>
                <div className="border-t border-gray-100 pt-3">
                  {viewInvoice.items.map((it, i) => (
                    <div key={i} className="flex justify-between py-1.5 border-b border-gray-50">
                      <span className="text-gray-700">{it.desc}</span>
                      <span className="font-bold">₹{(it.qty * it.rate).toLocaleString()}</span>
                    </div>
                  ))}
                  <div className="flex justify-between pt-3 font-black text-brand-navy text-base">
                    <span>Amount</span><span>₹{viewInvoice.amount.toLocaleString()}</span>
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button onClick={() => { setViewInvoice(null); openEdit(viewInvoice); }} className="flex-1 py-2 rounded-xl border border-gray-300 font-bold text-gray-600 hover:bg-gray-50 flex items-center justify-center gap-2"><Edit2 size={14} /> Edit</button>
                  {viewInvoice.status !== 'Paid' && (
                    <button onClick={() => { handleMarkPaid(viewInvoice.id); setViewInvoice(null); }} className="flex-1 py-2 rounded-xl bg-green-500 text-white font-bold hover:bg-green-600 flex items-center justify-center gap-2"><CheckCircle size={14} /> Mark Paid</button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirm */}
      <AnimatePresence>
        {deleteId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setDeleteId(null)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="relative z-10 bg-white rounded-2xl shadow-neu-dark p-6 w-full max-w-sm text-center">
              <Trash2 size={40} className="text-red-400 mx-auto mb-3" />
              <h3 className="font-black text-brand-navy text-lg mb-2">Delete Invoice?</h3>
              <p className="text-sm text-gray-500 mb-6">This action cannot be undone.</p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteId(null)} className="flex-1 py-2 rounded-xl border border-gray-300 font-bold text-gray-600 hover:bg-gray-50">Cancel</button>
                <button onClick={() => handleDelete(deleteId)} className="flex-1 py-2 rounded-xl bg-red-500 text-white font-bold hover:bg-red-600">Delete</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Invoices;