import React, { useState, useMemo } from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { PieChart, Users, ArrowDownToLine, Filter } from 'lucide-react';
import toast from 'react-hot-toast';

ChartJS.register(ArcElement, Tooltip, Legend);

const MOCK_CUSTOMERS = [];

const SEGMENT_COLORS = {
  "Champions": "#10B981",    // Emerald
  "Loyal": "#3B82F6",        // Blue
  "Can't Lose": "#8B5CF6",   // Purple
  "At Risk": "#F59E0B",      // Amber
  "Lost": "#EF4444"          // Red
};

const CustomerSegmentAnalyser = () => {
  const [selectedSegment, setSelectedSegment] = useState(null);

  const segmentCounts = useMemo(() => {
    const counts = { 'Champions': 0, 'Loyal': 0, "Can't Lose": 0, 'At Risk': 0, 'Lost': 0 };
    MOCK_CUSTOMERS.forEach(c => {
      if(counts[c.segment] !== undefined) counts[c.segment]++;
    });
    return counts;
  }, []);

  const chartData = {
    labels: Object.keys(segmentCounts),
    datasets: [
      {
        data: Object.values(segmentCounts),
        backgroundColor: Object.keys(segmentCounts).map(k => SEGMENT_COLORS[k]),
        borderWidth: 0,
        hoverOffset: 4
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'right' }
    },
    onClick: (evt, elements) => {
      if (elements.length > 0) {
        const index = elements[0].index;
        const segment = Object.keys(segmentCounts)[index];
        setSelectedSegment(selectedSegment === segment ? null : segment);
      }
    }
  };

  const filteredCustomers = selectedSegment 
    ? MOCK_CUSTOMERS.filter(c => c.segment === selectedSegment)
    : MOCK_CUSTOMERS;

  const handleExport = () => {
    toast.success(`Exporting ${filteredCustomers.length} records to CSV...`);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><PieChart className="text-brand-purple" /> RFM Segmentation</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Automatically segment customers based on Recency, Frequency, and Monetary value.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Col: Chart & Legend */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-panel p-6 shadow-neu-light">
            <h3 className="font-bold text-brand-navy mb-4">Segment Distribution</h3>
            <p className="text-xs text-gray-500 mb-6">Click on a segment in the chart to filter the customer list.</p>
            <div className="h-64 relative">
              <Pie data={chartData} options={chartOptions} />
            </div>
            {selectedSegment && (
              <div className="mt-6 flex justify-between items-center bg-gray-50 p-3 rounded-lg border border-gray-100">
                <span className="text-sm font-bold text-brand-navy">Filtered by: <span style={{color: SEGMENT_COLORS[selectedSegment]}}>{selectedSegment}</span></span>
                <button onClick={() => setSelectedSegment(null)} className="text-xs text-gray-500 hover:text-red-500 font-bold">Clear Filter</button>
              </div>
            )}
          </div>

          <div className="glass-panel p-6 shadow-neu-light">
            <h3 className="font-bold text-brand-navy mb-4">RFM Matrix Logic</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2"><div className="w-3 h-3 rounded-full mt-1 flex-shrink-0 bg-[#10B981]"/><p><strong>Champions:</strong> Bought recently, buy often and spend the most.</p></div>
              <div className="flex items-start gap-2"><div className="w-3 h-3 rounded-full mt-1 flex-shrink-0 bg-[#3B82F6]"/><p><strong>Loyal:</strong> Buy on a regular basis. Responsive to promotions.</p></div>
              <div className="flex items-start gap-2"><div className="w-3 h-3 rounded-full mt-1 flex-shrink-0 bg-[#8B5CF6]"/><p><strong>Can't Lose:</strong> Made big purchases, and often, but haven't returned for a long time.</p></div>
              <div className="flex items-start gap-2"><div className="w-3 h-3 rounded-full mt-1 flex-shrink-0 bg-[#F59E0B]"/><p><strong>At Risk:</strong> Spent good money and purchased often, but long time ago.</p></div>
              <div className="flex items-start gap-2"><div className="w-3 h-3 rounded-full mt-1 flex-shrink-0 bg-[#EF4444]"/><p><strong>Lost:</strong> Lowest recency, frequency, and monetary scores.</p></div>
            </div>
          </div>
        </div>

        {/* Right Col: Customer List */}
        <div className="lg:col-span-2 glass-panel overflow-hidden shadow-neu-light flex flex-col min-h-[500px]">
          <div className="p-4 border-b border-brand-charcoal/10 bg-white/30 flex justify-between items-center">
            <h3 className="font-bold text-brand-navy flex items-center gap-2"><Users size={18}/> Audience List <span className="bg-brand-purple text-white text-xs px-2 py-0.5 rounded-full">{filteredCustomers.length}</span></h3>
            <button onClick={handleExport} className="px-4 py-2 rounded-lg bg-white border border-gray-200 text-brand-navy font-semibold hover:bg-gray-50 flex items-center gap-2 transition-all text-sm">
              <ArrowDownToLine size={14} /> Export CSV
            </button>
          </div>

          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left border-collapse whitespace-nowrap">
              <thead>
                <tr className="bg-brand-navy/5 text-xs uppercase tracking-wider text-brand-charcoal/60 border-b border-brand-charcoal/10">
                  <th className="px-6 py-4 font-semibold">Customer</th>
                  <th className="px-6 py-4 font-semibold text-center">RFM Score</th>
                  <th className="px-6 py-4 font-semibold">Segment</th>
                  <th className="px-6 py-4 font-semibold">Last Order</th>
                  <th className="px-6 py-4 font-semibold text-right">Total Spent</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-charcoal/10 text-sm">
                {filteredCustomers.map(c => (
                  <tr key={c.id} className="hover:bg-white/30 transition-colors group">
                    <td className="px-6 py-4 font-bold text-brand-navy">{c.name}</td>
                    <td className="px-6 py-4 text-center">
                      <span className="font-mono bg-gray-100 px-2 py-1 rounded text-xs tracking-widest">{c.r}{c.f}{c.m}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-white" style={{ backgroundColor: SEGMENT_COLORS[c.segment] }}>
                        {c.segment}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-500 font-medium">{c.lastOrder}</td>
                    <td className="px-6 py-4 text-right font-black text-brand-purple">₹{c.totalSpent.toLocaleString()}</td>
                  </tr>
                ))}
                {filteredCustomers.length === 0 && (
                  <tr><td colSpan="5" className="text-center py-10 text-gray-500 font-semibold">No customers found for this segment.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CustomerSegmentAnalyser;
