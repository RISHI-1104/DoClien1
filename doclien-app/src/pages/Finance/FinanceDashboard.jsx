import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Wallet, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight,
  PiggyBank, CreditCard, BarChart3, Plus, Download, Filter, Calendar
} from 'lucide-react';
import { Line, Doughnut } from 'react-chartjs-2';

const transactions = [
  { id: 1, desc: 'Payment from Rahul Sharma', type: 'income', amount: 45000, date: '2026-06-18', category: 'Sales' },
  { id: 2, desc: 'Office Rent - June', type: 'expense', amount: 25000, date: '2026-06-17', category: 'Overhead' },
  { id: 3, desc: 'Raw Material Purchase', type: 'expense', amount: 80000, date: '2026-06-16', category: 'Procurement' },
  { id: 4, desc: 'Payment from Priya Patel', type: 'income', amount: 120500, date: '2026-06-15', category: 'Sales' },
  { id: 5, desc: 'Utility Bills - Electricity', type: 'expense', amount: 4200, date: '2026-06-14', category: 'Overhead' },
  { id: 6, desc: 'Equipment Maintenance', type: 'expense', amount: 7500, date: '2026-06-13', category: 'Maintenance' },
  { id: 7, desc: 'Bulk Order Payment - Vikram', type: 'income', amount: 210000, date: '2026-06-12', category: 'Sales' },
];

const FinanceDashboard = () => {
  const [activeTab, setActiveTab] = useState('all');

  const filteredTx = transactions.filter(t => activeTab === 'all' || t.type === activeTab);

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const netProfit = totalIncome - totalExpense;

  const cashflowData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      { label: 'Income', data: [180000, 220000, 195000, 310000, 275000, 375500], borderColor: '#10B981', backgroundColor: 'rgba(16,185,129,0.08)', fill: true, tension: 0.4, borderWidth: 3, pointRadius: 0 },
      { label: 'Expenses', data: [100000, 140000, 115000, 130000, 125000, 116700], borderColor: '#EF4444', backgroundColor: 'rgba(239,68,68,0.06)', fill: true, tension: 0.4, borderWidth: 3, pointRadius: 0 }
    ]
  };

  const expenseBreakdown = {
    labels: ['Procurement', 'Overhead', 'Maintenance', 'Marketing', 'Salaries'],
    datasets: [{ data: [45, 20, 12, 10, 13], backgroundColor: ['#7C3AED', '#1E2A3A', '#F59E0B', '#3B82F6', '#EC4899'], borderWidth: 0 }]
  };

  return (
    <div className="h-full flex flex-col overflow-y-auto gap-6 pr-2">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-brand-navy tracking-tight">Finance Dashboard</h1>
          <p className="text-brand-charcoal/60 text-sm font-medium">Full P&L view, cash flow trends and expense breakdown.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 rounded-xl font-bold bg-white/50 border border-white text-brand-navy hover:bg-white transition-all shadow-neu-light flex items-center gap-2">
            <Calendar size={16} /> Date Range
          </button>
          <button className="px-4 py-2 rounded-xl font-bold bg-white/50 border border-white text-brand-navy hover:bg-white transition-all shadow-neu-light flex items-center gap-2">
            <Download size={16} /> Export
          </button>
          <button className="px-4 py-2 rounded-xl font-bold bg-brand-navy text-white shadow-neu-dark hover:bg-brand-purple transition-all flex items-center gap-2">
            <Plus size={16} /> Add Entry
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-shrink-0">
        {[
          { label: 'Total Revenue', value: `₹${totalIncome.toLocaleString()}`, icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200', change: '+18.4%', up: true },
          { label: 'Total Expenses', value: `₹${totalExpense.toLocaleString()}`, icon: TrendingDown, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200', change: '-5.2%', up: false },
          { label: 'Net Profit (MTD)', value: `₹${netProfit.toLocaleString()}`, icon: Wallet, color: 'text-brand-purple', bg: 'bg-brand-purple/5', border: 'border-brand-purple/20', change: '+24.1%', up: true },
        ].map((kpi, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="glass-panel p-6 shadow-neu-light hover:-translate-y-1 transition-transform">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${kpi.bg} border ${kpi.border}`}>
                <kpi.icon size={24} className={kpi.color} />
              </div>
              <span className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-lg ${kpi.up ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {kpi.up ? <ArrowUpRight size={14}/> : <ArrowDownRight size={14}/>} {kpi.change}
              </span>
            </div>
            <p className="text-sm font-semibold text-brand-charcoal/60 mb-1">{kpi.label}</p>
            <p className="text-3xl font-black text-brand-navy">{kpi.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="lg:col-span-2 glass-panel p-6 shadow-neu-light">
          <h3 className="font-bold text-brand-navy mb-6">6-Month Cash Flow Analysis</h3>
          <div className="h-[280px]">
            <Line data={cashflowData} options={{
              responsive: true, maintainAspectRatio: false,
              plugins: { legend: { position: 'top', labels: { usePointStyle: true, font: { family: "'Inter', sans-serif", weight: 'bold' } } } },
              scales: { y: { border: { display: false }, grid: { color: 'rgba(0,0,0,0.05)' } }, x: { border: { display: false }, grid: { display: false } } }
            }} />
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="glass-panel p-6 shadow-neu-light">
          <h3 className="font-bold text-brand-navy mb-6">Expense Breakdown</h3>
          <div className="h-[280px] flex items-center justify-center">
            <Doughnut data={expenseBreakdown} options={{
              responsive: true, maintainAspectRatio: false, cutout: '72%',
              plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, font: { family: "'Inter', sans-serif", size: 11, weight: 'bold' }, padding: 12 } } }
            }} />
          </div>
        </motion.div>
      </div>

      {/* Transaction Ledger */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
        className="glass-panel shadow-neu-light overflow-hidden flex flex-col flex-1 min-h-0">
        <div className="p-5 border-b border-brand-charcoal/10 bg-white/30 flex justify-between items-center">
          <h3 className="font-bold text-brand-navy">General Ledger</h3>
          <div className="flex gap-1">
            {['all', 'income', 'expense'].map(t => (
              <button key={t} onClick={() => setActiveTab(t)}
                className={`px-4 py-1.5 rounded-lg text-sm font-bold capitalize transition-all ${activeTab === t ? 'bg-brand-purple text-white' : 'bg-white/50 text-brand-charcoal/70 hover:bg-white'}`}>
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-brand-navy/5 text-xs uppercase tracking-wider text-brand-charcoal/60 border-b border-brand-charcoal/10">
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 font-semibold">Description</th>
                <th className="px-6 py-4 font-semibold">Category</th>
                <th className="px-6 py-4 font-semibold text-right">Amount</th>
                <th className="px-6 py-4 font-semibold text-center">Type</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-charcoal/10 text-sm">
              {filteredTx.map(tx => (
                <tr key={tx.id} className="hover:bg-white/30 transition-colors group">
                  <td className="px-6 py-4 text-brand-charcoal/60 font-semibold">{tx.date}</td>
                  <td className="px-6 py-4 font-bold text-brand-navy">{tx.desc}</td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-brand-charcoal/5 text-brand-charcoal">{tx.category}</span>
                  </td>
                  <td className={`px-6 py-4 text-right font-black ${tx.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                    {tx.type === 'income' ? '+' : '-'}₹{tx.amount.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold capitalize ${tx.type === 'income' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {tx.type}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default FinanceDashboard;
