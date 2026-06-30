import React, { useState } from 'react';
import { IndianRupee, FileDown, CheckCircle, CalendarDays, Banknote } from 'lucide-react';
import toast from 'react-hot-toast';

const MOCK_STAFF = [];

const CommissionPayout = () => {
  const [period, setPeriod] = useState('June 2026');
  const [staffData, setStaffData] = useState(MOCK_STAFF);

  const handleMarkPaid = (id) => {
    setStaffData(prev => prev.map(s => s.id === id ? { ...s, status: 'Paid' } : s));
    toast.success('Commission marked as Paid!');
  };

  const handleExportPDF = () => {
    const rows = [
      ['Staff Member', 'Role', 'Total Sales (₹)', 'Commission Rate (%)', 'Payout Amount (₹)', 'Status', 'Period'],
      ...staffData.map(s => [s.name, s.role, s.sales, s.rate, (s.sales * s.rate / 100).toFixed(2), s.status, period]),
    ];
    const csv = rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `commission_${period.replace(/\s/g, '_')}.csv`; a.click();
    URL.revokeObjectURL(url);
    toast.success('Commission Statement downloaded!');
  };

  const totalSales = staffData.reduce((acc, curr) => acc + curr.sales, 0);
  const totalCommission = staffData.reduce((acc, curr) => acc + (curr.sales * (curr.rate / 100)), 0);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><IndianRupee className="text-green-600" /> Commission Payout</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Calculate and manage staff sales commissions.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100">
            <CalendarDays size={18} className="text-brand-purple" />
            <select value={period} onChange={e => setPeriod(e.target.value)} className="bg-transparent font-bold outline-none cursor-pointer">
              <option>May 2026</option>
              <option>June 2026</option>
              <option>July 2026</option>
              <option>Q2 2026 (Apr-Jun)</option>
            </select>
          </div>
          <button onClick={handleExportPDF} className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-xl shadow-md font-bold hover:bg-brand-purple transition-all">
            <FileDown size={16} /> Export Statement
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card p-6 flex items-center gap-4 border-l-4 border-l-brand-purple">
          <div className="p-4 bg-brand-purple/10 text-brand-purple rounded-2xl"><IndianRupee size={24} /></div>
          <div>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Total Team Sales</p>
            <p className="text-3xl font-black text-brand-navy">₹{totalSales.toLocaleString()}</p>
          </div>
        </div>
        <div className="glass-card p-6 flex items-center gap-4 border-l-4 border-l-green-500">
          <div className="p-4 bg-green-500/10 text-green-600 rounded-2xl"><Banknote size={24} /></div>
          <div>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Total Commission Due</p>
            <p className="text-3xl font-black text-brand-navy">₹{totalCommission.toLocaleString()}</p>
          </div>
        </div>
      </div>

      <div className="glass-panel overflow-hidden mt-6">
        <div className="p-6 border-b border-brand-charcoal/10 bg-white/30">
          <h3 className="font-bold text-brand-navy">Staff Commissions - {period}</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-brand-navy/5 text-xs uppercase tracking-wider text-brand-charcoal/60 border-b border-brand-charcoal/10">
                <th className="px-6 py-4 font-semibold">Staff Member</th>
                <th className="px-6 py-4 font-semibold text-right">Total Sales</th>
                <th className="px-6 py-4 font-semibold text-center">Commission Rate</th>
                <th className="px-6 py-4 font-semibold text-right text-brand-purple">Payout Amount</th>
                <th className="px-6 py-4 font-semibold text-center">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-charcoal/5 text-sm">
              {staffData.map(staff => {
                const payout = staff.sales * (staff.rate / 100);
                return (
                  <tr key={staff.id} className="hover:bg-white/40 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-bold text-brand-navy">{staff.name}</p>
                      <p className="text-xs text-gray-500">{staff.role}</p>
                    </td>
                    <td className="px-6 py-4 text-right font-semibold">₹{staff.sales.toLocaleString()}</td>
                    <td className="px-6 py-4 text-center">
                      <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded font-bold">{staff.rate}%</span>
                    </td>
                    <td className="px-6 py-4 text-right font-black text-lg text-brand-purple">₹{payout.toLocaleString()}</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${staff.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                        {staff.status === 'Paid' && <CheckCircle size={12} />} {staff.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {staff.status === 'Unpaid' && (
                        <button onClick={() => handleMarkPaid(staff.id)} className="px-4 py-2 bg-brand-navy text-white text-xs font-bold rounded-lg hover:bg-brand-purple transition-colors">
                          Mark Paid
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
export default CommissionPayout;
