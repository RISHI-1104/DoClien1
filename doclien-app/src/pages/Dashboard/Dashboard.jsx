import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  IndianRupee, 
  Receipt, 
  TrendingUp, 
  CreditCard,
  ArrowUpRight,
  ArrowDownRight,
  MoreVertical
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
  ArcElement
} from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';
import { collection, query, where, orderBy, limit, getDocs } from 'firebase/firestore';
import { db } from '../../utils/firebase';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
  ArcElement
);

const KPICard = ({ title, value, change, isPositive, icon: Icon, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay }}
    className="glass-panel p-6 flex flex-col justify-between relative overflow-hidden group hover:-translate-y-1 transition-transform"
  >
    <div className="absolute -right-6 -top-6 w-24 h-24 bg-brand-purple/5 rounded-full group-hover:bg-brand-purple/10 transition-colors" />
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 bg-brand-navy/5 rounded-xl text-brand-navy border border-white/40">
        <Icon size={24} />
      </div>
      <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-md ${isPositive ? 'bg-green-500/10 text-green-600' : 'bg-red-500/10 text-red-600'}`}>
        {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
        {change}% vs yesterday
      </div>
    </div>
    <div>
      <h3 className="text-brand-charcoal/70 text-sm font-semibold mb-1">{title}</h3>
      <p className="text-3xl font-black text-brand-navy">{value}</p>
    </div>
  </motion.div>
);

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [kpis, setKpis] = useState({
    revenue: '₹0',
    bills: '0',
    avgValue: '₹0',
    credit: '₹0'
  });
  
  // Dummy data for charts while Firebase hooks are pending full seeding
  const lineChartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        fill: true,
        label: 'Sales (₹)',
        data: [12000, 19000, 15000, 22000, 18000, 28000, 24000],
        borderColor: '#7C3AED',
        backgroundColor: 'rgba(124, 58, 237, 0.1)',
        tension: 0.4,
        borderWidth: 3,
        pointBackgroundColor: '#fff',
        pointBorderColor: '#7C3AED',
        pointBorderWidth: 2,
        pointRadius: 4,
      },
    ],
  };

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1E2A3A',
        padding: 12,
        titleFont: { size: 14, family: "'Inter', sans-serif" },
        bodyFont: { size: 14, family: "'Inter', sans-serif" },
        cornerRadius: 8,
        displayColors: false,
      },
    },
    scales: {
      y: { border: { display: false }, grid: { color: 'rgba(0,0,0,0.05)' }, ticks: { font: { family: "'Inter', sans-serif" } } },
      x: { border: { display: false }, grid: { display: false }, ticks: { font: { family: "'Inter', sans-serif" } } },
    },
  };

  const donutChartData = {
    labels: ['UPI', 'Card', 'Cash', 'Credit'],
    datasets: [
      {
        data: [45, 25, 20, 10],
        backgroundColor: ['#7C3AED', '#1E2A3A', '#FBBF24', '#EF4444'],
        borderWidth: 0,
        hoverOffset: 4,
      },
    ],
  };

  const donutChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '75%',
    plugins: {
      legend: { position: 'bottom', labels: { padding: 20, usePointStyle: true, font: { family: "'Inter', sans-serif", weight: 'bold' } } },
    },
  };

  useEffect(() => {
    // Simulate data fetch
    const fetchDashboardData = async () => {
      try {
        // Normally this would be a real query like:
        // const q = query(collection(db, 'invoices'), where('date', '>=', todayStart));
        // const snapshot = await getDocs(q);
        
        setTimeout(() => {
          setKpis({
            revenue: '₹45,280',
            bills: '124',
            avgValue: '₹365',
            credit: '₹12,400'
          });
          setLoading(false);
        }, 1000);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="w-10 h-10 border-4 border-brand-purple border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex justify-between items-end mb-2">
        <div>
          <h1 className="text-2xl font-black text-brand-navy tracking-tight">Today's Overview</h1>
          <p className="text-brand-charcoal/60 text-sm font-medium">Here's what's happening in your business right now.</p>
        </div>
        <button className="px-4 py-2 text-sm font-bold bg-white/50 border border-white hover:bg-white text-brand-navy rounded-lg shadow-sm transition-all">
          Generate Report
        </button>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard title="Gross Revenue" value={kpis.revenue} change={12.5} isPositive={true} icon={IndianRupee} delay={0} />
        <KPICard title="Bills Generated" value={kpis.bills} change={8.2} isPositive={true} icon={Receipt} delay={0.1} />
        <KPICard title="Average Bill Value" value={kpis.avgValue} change={2.4} isPositive={false} icon={TrendingUp} delay={0.2} />
        <KPICard title="New Credit Issued" value={kpis.credit} change={5.1} isPositive={false} icon={CreditCard} delay={0.3} />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Trend (65%) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.4 }}
          className="lg:col-span-2 glass-panel p-6 flex flex-col"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-brand-navy">7-Day Sales Trend</h3>
            <select className="bg-transparent border-none text-sm font-semibold text-brand-charcoal/60 outline-none cursor-pointer">
              <option>This Week</option>
              <option>Last Week</option>
            </select>
          </div>
          <div className="flex-1 min-h-[300px]">
            <Line data={lineChartData} options={lineChartOptions} />
          </div>
        </motion.div>

        {/* Payment Methods (35%) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.5 }}
          className="glass-panel p-6 flex flex-col"
        >
          <h3 className="font-bold text-brand-navy mb-6">Payment Methods</h3>
          <div className="flex-1 min-h-[300px] flex items-center justify-center relative">
            <Doughnut data={donutChartData} options={donutChartOptions} />
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-8">
              <span className="text-sm font-semibold text-brand-charcoal/50">Total</span>
              <span className="text-xl font-black text-brand-navy">{kpis.revenue}</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-8">
        {/* Recent Transactions */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.6 }}
          className="glass-panel overflow-hidden"
        >
          <div className="p-6 border-b border-brand-charcoal/10 flex justify-between items-center">
            <h3 className="font-bold text-brand-navy">Recent Transactions</h3>
            <button className="text-sm font-bold text-brand-purple hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-brand-navy/5 text-xs uppercase tracking-wider text-brand-charcoal/60">
                  <th className="px-6 py-3 font-semibold">Customer</th>
                  <th className="px-6 py-3 font-semibold">Amount</th>
                  <th className="px-6 py-3 font-semibold">Method</th>
                  <th className="px-6 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-charcoal/10 text-sm">
                {[
                  { name: 'Amit Singh', amount: '₹1,250', method: 'UPI', status: 'Paid' },
                  { name: 'Priya Patel', amount: '₹8,400', method: 'Credit', status: 'Unpaid' },
                  { name: 'Rahul Sharma', amount: '₹450', method: 'Cash', status: 'Paid' },
                  { name: 'Neha Gupta', amount: '₹3,200', method: 'Card', status: 'Paid' },
                ].map((tx, i) => (
                  <tr key={i} className="hover:bg-white/30 transition-colors cursor-pointer group">
                    <td className="px-6 py-4 font-semibold text-brand-navy group-hover:text-brand-purple transition-colors">{tx.name}</td>
                    <td className="px-6 py-4 font-bold text-brand-charcoal">{tx.amount}</td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-white border border-brand-charcoal/10 text-brand-charcoal">
                        {tx.method}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${tx.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                        {tx.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Active Deals Kanban Mini */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.7 }}
          className="glass-panel flex flex-col h-full"
        >
          <div className="p-6 border-b border-brand-charcoal/10 flex justify-between items-center">
            <h3 className="font-bold text-brand-navy">Active Deals Pipeline</h3>
            <button className="p-1.5 hover:bg-brand-charcoal/10 rounded-md transition-colors">
              <MoreVertical size={18} className="text-brand-charcoal/60" />
            </button>
          </div>
          <div className="p-6 flex-1 flex flex-col justify-center gap-4">
            {[
              { stage: 'Prospecting', count: 12, value: '₹4.2L', color: 'bg-blue-500' },
              { stage: 'Negotiation', count: 4, value: '₹1.8L', color: 'bg-yellow-500' },
              { stage: 'Won This Month', count: 8, value: '₹3.5L', color: 'bg-green-500' },
            ].map((deal, i) => (
              <div key={i} className="bg-white/40 border border-white/60 p-4 rounded-xl flex items-center justify-between hover:shadow-neu-light transition-all cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className={`w-3 h-10 rounded-full ${deal.color}`} />
                  <div>
                    <h4 className="font-bold text-brand-navy">{deal.stage}</h4>
                    <p className="text-xs text-brand-charcoal/60 font-semibold">{deal.count} Deals active</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-black text-brand-purple">{deal.value}</p>
                </div>
              </div>
            ))}
            <button className="mt-2 w-full py-3 rounded-xl text-sm font-bold border-2 border-brand-purple text-brand-purple hover:bg-brand-purple hover:text-white transition-all">
              View Full Pipeline
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
