import React, { useMemo } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { TrendingUp, User, Calendar, BarChart3 } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const MOCK_DEALS = [];

const SalesForecast = () => {
  // Calculate chart data
  const chartData = useMemo(() => {
    const monthMap = {};
    MOCK_DEALS.forEach(deal => {
      if (!monthMap[deal.month]) monthMap[deal.month] = { expected: 0, bestCase: 0 };
      const weighted = deal.value * (deal.probability / 100);
      monthMap[deal.month].expected += weighted;
      monthMap[deal.month].bestCase += deal.value;
    });

    const labels = Object.keys(monthMap).sort((a, b) => new Date(a) - new Date(b));
    const expectedData = labels.map(l => monthMap[l].expected);
    const bestCaseData = labels.map(l => monthMap[l].bestCase);

    return {
      labels,
      datasets: [
        {
          label: 'Expected Revenue (Weighted)',
          data: expectedData,
          backgroundColor: 'rgba(124, 58, 237, 0.8)', // brand-purple
          borderRadius: 4,
        },
        {
          label: 'Best Case (100% Win)',
          data: bestCaseData,
          backgroundColor: 'rgba(203, 213, 225, 0.5)', // gray-300
          borderRadius: 4,
        }
      ]
    };
  }, []);

  // Calculate table data
  const tableData = useMemo(() => {
    const userMap = {};
    MOCK_DEALS.forEach(deal => {
      if (!userMap[deal.salesperson]) userMap[deal.salesperson] = { totalValue: 0, weightedValue: 0, dealCount: 0 };
      userMap[deal.salesperson].totalValue += deal.value;
      userMap[deal.salesperson].weightedValue += deal.value * (deal.probability / 100);
      userMap[deal.salesperson].dealCount += 1;
    });

    return Object.entries(userMap).map(([name, stats]) => ({
      name, ...stats
    })).sort((a, b) => b.weightedValue - a.weightedValue);
  }, []);

  const totalWeighted = tableData.reduce((sum, u) => sum + u.weightedValue, 0);
  const totalPipeline = tableData.reduce((sum, u) => sum + u.totalValue, 0);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
      tooltip: { mode: 'index', intersect: false }
    },
    scales: {
      y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } },
      x: { grid: { display: false } }
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><TrendingUp className="text-brand-purple" /> Sales Forecast</h1>
        <p className="text-brand-charcoal/60 text-sm mt-1">Projected revenue based on deal values and probability to close.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card p-6 flex items-center gap-4 border-l-4 border-l-brand-purple">
          <div className="p-4 bg-brand-purple/10 text-brand-purple rounded-2xl"><BarChart3 size={24} /></div>
          <div>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Weighted Forecast</p>
            <p className="text-3xl font-black text-brand-navy">₹{(totalWeighted / 100000).toFixed(2)}L</p>
          </div>
        </div>
        <div className="glass-card p-6 flex items-center gap-4 border-l-4 border-l-gray-400">
          <div className="p-4 bg-gray-100 text-gray-600 rounded-2xl"><TrendingUp size={24} /></div>
          <div>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Total Pipeline Value</p>
            <p className="text-3xl font-black text-brand-navy">₹{(totalPipeline / 100000).toFixed(2)}L</p>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="glass-panel p-6 shadow-neu-light">
        <h3 className="font-bold text-brand-navy mb-4">Monthly Revenue Projection</h3>
        <div className="w-full h-[300px]">
          <Bar data={chartData} options={chartOptions} />
        </div>
      </div>

      {/* Table */}
      <div className="glass-panel overflow-hidden shadow-neu-light">
        <div className="p-6 border-b border-brand-charcoal/10 bg-white/30">
          <h3 className="font-bold text-brand-navy">Forecast by Sales Representative</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-brand-navy/5 text-xs uppercase tracking-wider text-brand-charcoal/60 border-b border-brand-charcoal/10">
                <th className="px-6 py-4 font-semibold">Salesperson</th>
                <th className="px-6 py-4 font-semibold text-center">Open Deals</th>
                <th className="px-6 py-4 font-semibold text-right">Total Pipeline</th>
                <th className="px-6 py-4 font-semibold text-right text-brand-purple">Weighted Forecast</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-charcoal/5 text-sm">
              {tableData.map((row, i) => (
                <tr key={i} className="hover:bg-white/40 transition-colors">
                  <td className="px-6 py-4 flex items-center gap-2 font-bold text-brand-navy">
                    <User size={16} className="text-gray-400" /> {row.name}
                  </td>
                  <td className="px-6 py-4 text-center font-semibold">{row.dealCount}</td>
                  <td className="px-6 py-4 text-right text-gray-600 font-semibold">₹{row.totalValue.toLocaleString()}</td>
                  <td className="px-6 py-4 text-right font-black text-brand-purple">₹{row.weightedValue.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default SalesForecast;
