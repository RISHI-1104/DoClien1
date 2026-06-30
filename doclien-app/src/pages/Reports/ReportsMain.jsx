import React, { useState } from 'react';
import { BarChart3, PieChart, TrendingUp, Download, Calendar as CalIcon, Filter, Settings2, Users, Package, Landmark } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ReportsMain = () => {
  const [activeTab, setActiveTab] = useState('Sales');
  const [period, setPeriod] = useState('This Month');

  const tabs = [
    { id: 'Sales', icon: <TrendingUp size={16}/> },
    { id: 'Customers', icon: <Users size={16}/> },
    { id: 'Inventory', icon: <Package size={16}/> },
    { id: 'Finance', icon: <Landmark size={16}/> },
    { id: 'Custom Builder', icon: <Settings2 size={16}/> },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><BarChart3 className="text-brand-purple" /> Business Intelligence</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Comprehensive reports, analytics, and custom data queries.</p>
        </div>
        <div className="flex gap-3">
          <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg shadow-sm border border-gray-200 text-sm font-bold text-gray-600">
            <CalIcon size={16} className="text-brand-purple"/>
            <select value={period} onChange={e => setPeriod(e.target.value)} className="bg-transparent outline-none cursor-pointer">
              <option>Today</option>
              <option>This Week</option>
              <option>This Month</option>
              <option>Q3 2026</option>
              <option>YTD</option>
            </select>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all">
            <Download size={16} /> Export {activeTab}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto gap-2 pb-2 custom-scrollbar">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold whitespace-nowrap transition-all ${
              activeTab === tab.id 
                ? 'bg-brand-navy text-white shadow-md' 
                : 'bg-white/60 text-gray-600 hover:bg-white hover:text-brand-purple border border-transparent hover:border-brand-purple/20'
            }`}
          >
            {tab.icon} {tab.id} Report
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === 'Sales' && <SalesReport period={period} />}
          {activeTab === 'Customers' && <CustomerReport period={period} />}
          {activeTab === 'Inventory' && <InventoryReport period={period} />}
          {activeTab === 'Finance' && <FinanceReport period={period} />}
          {activeTab === 'Custom Builder' && <CustomBuilder />}
        </motion.div>
      </AnimatePresence>

    </div>
  );
};

// Sub-components for each tab
const SalesReport = ({ period }) => (
  <div className="space-y-6">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      <div className="glass-card p-6 border-l-4 border-l-brand-purple">
        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Total Sales</p>
        <p className="text-3xl font-black text-brand-navy">₹12.4L</p>
        <p className="text-xs font-bold text-green-500 mt-2 flex items-center gap-1"><TrendingUp size={12}/> +14.2% vs last {period.split(' ')[1]}</p>
      </div>
      <div className="glass-card p-6 border-l-4 border-l-blue-500">
        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Total Bills</p>
        <p className="text-3xl font-black text-brand-navy">452</p>
      </div>
      <div className="glass-card p-6 border-l-4 border-l-orange-500">
        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Avg Bill Value</p>
        <p className="text-3xl font-black text-brand-navy">₹2,743</p>
      </div>
      <div className="glass-card p-6 border-l-4 border-l-green-500">
        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Top Payment Mode</p>
        <p className="text-3xl font-black text-brand-navy">UPI (62%)</p>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="glass-panel p-6 shadow-neu-light">
        <h3 className="font-bold text-brand-navy mb-6">Daily Sales Trend</h3>
        <div className="h-64 flex items-end gap-2 justify-between">
          {/* Mock Bar Chart */}
          {Array.from({length: 15}).map((_, i) => (
            <div key={i} className="w-full bg-brand-purple/20 rounded-t-sm relative group hover:bg-brand-purple transition-colors" style={{ height: `${Math.max(20, Math.random() * 100)}%` }}>
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-brand-navy text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap z-10 pointer-events-none">
                ₹{Math.floor(Math.random() * 50 + 10)}k
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="glass-panel p-6 shadow-neu-light">
        <h3 className="font-bold text-brand-navy mb-6">Top 5 Products by Revenue</h3>
        <table className="w-full text-left">
          <tbody className="divide-y divide-gray-100">
            {['Premium Office Chair', 'Standing Desk', 'MacBook Stand', 'Ergo Mouse', 'Desk Mat'].map((p, i) => (
              <tr key={i}>
                <td className="py-3 font-semibold text-gray-700 text-sm">{i+1}. {p}</td>
                <td className="py-3 text-right font-black text-brand-navy">₹{Math.floor(200 - i*30).toLocaleString()},000</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

const CustomerReport = () => (
  <div className="glass-panel p-12 text-center shadow-neu-light">
    <Users size={48} className="mx-auto text-brand-purple mb-4 opacity-50"/>
    <h3 className="text-xl font-black text-brand-navy mb-2">Customer Analytics</h3>
    <p className="text-gray-500 max-w-md mx-auto">Visualize new vs returning customer ratios, lifetime value distribution, churn indicators, and geographic breakdowns here.</p>
  </div>
);

const InventoryReport = () => (
  <div className="glass-panel p-12 text-center shadow-neu-light">
    <Package size={48} className="mx-auto text-orange-500 mb-4 opacity-50"/>
    <h3 className="text-xl font-black text-brand-navy mb-2">Inventory Insights</h3>
    <p className="text-gray-500 max-w-md mx-auto">Identify fast/slow moving products, dead stock valuation, and reorder urgency.</p>
  </div>
);

const FinanceReport = () => (
  <div className="glass-panel p-12 text-center shadow-neu-light">
    <Landmark size={48} className="mx-auto text-green-500 mb-4 opacity-50"/>
    <h3 className="text-xl font-black text-brand-navy mb-2">Financial Health</h3>
    <p className="text-gray-500 max-w-md mx-auto">P&L summary, Tax (GST) collected vs paid, expense categorization, and budget variance.</p>
  </div>
);

const CustomBuilder = () => (
  <div className="glass-panel p-6 shadow-neu-light">
    <div className="border-b border-gray-200 pb-6 mb-6">
      <h3 className="font-bold text-brand-navy mb-4 flex items-center gap-2"><Filter size={18}/> Query Builder</h3>
      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-bold text-gray-500 mb-1">Dimension (Rows)</label>
          <select className="w-full p-2 border rounded bg-white font-semibold">
            <option>Date (Daily)</option>
            <option>Customer Segment</option>
            <option>Product Category</option>
            <option>Sales Rep</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 mb-1">Metric (Columns)</label>
          <select className="w-full p-2 border rounded bg-white font-semibold">
            <option>Total Revenue</option>
            <option>Invoice Count</option>
            <option>Average Margin</option>
          </select>
        </div>
        <div className="flex items-end">
          <button className="w-full py-2 bg-brand-purple text-white rounded font-bold shadow hover:bg-brand-navy transition-colors">Run Query</button>
        </div>
      </div>
    </div>
    
    <div className="bg-gray-50 rounded-xl p-8 text-center border-2 border-dashed border-gray-200">
      <PieChart size={32} className="mx-auto text-gray-300 mb-2"/>
      <p className="text-sm font-bold text-gray-400">Select dimensions and metrics to generate a custom data table.</p>
    </div>
  </div>
);

export default ReportsMain;
