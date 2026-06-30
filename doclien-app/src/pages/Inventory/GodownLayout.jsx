import React, { useState } from 'react';
import { LayoutGrid, Printer, Package, Clock, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Mock layout data: 4 zones, each with 20 bins (5x4 grid)
const ZONES = ['A', 'B', 'C', 'D'];
const generateBins = () => {
  const bins = [];
  ZONES.forEach(zone => {
    for (let i = 1; i <= 20; i++) {
      const status = Math.random() > 0.8 ? 'empty' : Math.random() > 0.6 ? 'low' : 'good';
      bins.push({
        id: `${zone}-${i}`,
        zone,
        status,
        product: status === 'empty' ? 'Unassigned' : `Product ${Math.floor(Math.random() * 100)}`,
        quantity: status === 'empty' ? 0 : status === 'low' ? Math.floor(Math.random() * 20) : Math.floor(100 + Math.random() * 400),
        lastUpdated: '2 hours ago'
      });
    }
  });
  return bins;
};

const BINS_DATA = generateBins();

const GodownLayout = () => {
  const [selectedBin, setSelectedBin] = useState(null);

  const getBinColor = (status) => {
    if (status === 'empty') return 'fill-red-500 hover:fill-red-400 stroke-red-600';
    if (status === 'low') return 'fill-orange-400 hover:fill-orange-300 stroke-orange-500';
    return 'fill-green-500 hover:fill-green-400 stroke-green-600';
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><LayoutGrid className="text-brand-purple" /> Godown Heatmap</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Visual stock layout indicating bin capacity and product locations.</p>
        </div>
        <button onClick={handlePrint} className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-brand-navy rounded-lg shadow-sm font-bold hover:bg-gray-50 transition-all">
          <Printer size={16} /> Print Layout
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* Left: Interactive SVG Map */}
        <div className="lg:col-span-2 flex-1 glass-panel p-6 shadow-neu-light overflow-auto min-h-[500px] flex flex-col">
          
          {/* Legend */}
          <div className="flex justify-center gap-6 mb-8 text-xs font-bold text-gray-600">
            <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-green-500"></div> Good Stock</div>
            <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-orange-400"></div> Low Stock</div>
            <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-red-500"></div> Empty / Critical</div>
          </div>

          <div className="flex-1 flex items-center justify-center min-w-[600px]">
            <svg viewBox="0 0 800 600" className="w-full h-full max-w-[800px] drop-shadow-md">
              <rect x="0" y="0" width="800" height="600" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="4" rx="16" />
              
              {/* Zone A (Top Left) */}
              <text x="40" y="40" fontSize="20" fontWeight="bold" fill="#64748b">ZONE A</text>
              <rect x="30" y="50" width="350" height="230" fill="none" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5,5" rx="8" />
              {BINS_DATA.filter(b => b.zone === 'A').map((bin, i) => (
                <g key={bin.id} onClick={() => setSelectedBin(bin)} className="cursor-pointer transition-transform hover:scale-105 origin-center">
                  <rect x={50 + (i % 5) * 60} y={70 + Math.floor(i / 5) * 50} width="50" height="40" className={`${getBinColor(bin.status)} transition-colors`} strokeWidth="2" rx="4" />
                  <text x={75 + (i % 5) * 60} y={95 + Math.floor(i / 5) * 50} fontSize="12" fontWeight="bold" fill="white" textAnchor="middle">{bin.id.split('-')[1]}</text>
                </g>
              ))}

              {/* Zone B (Top Right) */}
              <text x="420" y="40" fontSize="20" fontWeight="bold" fill="#64748b">ZONE B</text>
              <rect x="410" y="50" width="350" height="230" fill="none" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5,5" rx="8" />
              {BINS_DATA.filter(b => b.zone === 'B').map((bin, i) => (
                <g key={bin.id} onClick={() => setSelectedBin(bin)} className="cursor-pointer transition-transform hover:scale-105 origin-center">
                  <rect x={430 + (i % 5) * 60} y={70 + Math.floor(i / 5) * 50} width="50" height="40" className={`${getBinColor(bin.status)} transition-colors`} strokeWidth="2" rx="4" />
                  <text x={455 + (i % 5) * 60} y={95 + Math.floor(i / 5) * 50} fontSize="12" fontWeight="bold" fill="white" textAnchor="middle">{bin.id.split('-')[1]}</text>
                </g>
              ))}

              {/* Central Aisle */}
              <rect x="380" y="0" width="40" height="600" fill="#e2e8f0" opacity="0.5" />
              <text x="400" y="300" fontSize="16" fontWeight="bold" fill="#94a3b8" textAnchor="middle" transform="rotate(-90 400 300)">MAIN AISLE</text>

              {/* Zone C (Bottom Left) */}
              <text x="40" y="330" fontSize="20" fontWeight="bold" fill="#64748b">ZONE C</text>
              <rect x="30" y="340" width="350" height="230" fill="none" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5,5" rx="8" />
              {BINS_DATA.filter(b => b.zone === 'C').map((bin, i) => (
                <g key={bin.id} onClick={() => setSelectedBin(bin)} className="cursor-pointer transition-transform hover:scale-105 origin-center">
                  <rect x={50 + (i % 5) * 60} y={360 + Math.floor(i / 5) * 50} width="50" height="40" className={`${getBinColor(bin.status)} transition-colors`} strokeWidth="2" rx="4" />
                  <text x={75 + (i % 5) * 60} y={385 + Math.floor(i / 5) * 50} fontSize="12" fontWeight="bold" fill="white" textAnchor="middle">{bin.id.split('-')[1]}</text>
                </g>
              ))}

              {/* Zone D (Bottom Right) */}
              <text x="420" y="330" fontSize="20" fontWeight="bold" fill="#64748b">ZONE D</text>
              <rect x="410" y="340" width="350" height="230" fill="none" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5,5" rx="8" />
              {BINS_DATA.filter(b => b.zone === 'D').map((bin, i) => (
                <g key={bin.id} onClick={() => setSelectedBin(bin)} className="cursor-pointer transition-transform hover:scale-105 origin-center">
                  <rect x={430 + (i % 5) * 60} y={360 + Math.floor(i / 5) * 50} width="50" height="40" className={`${getBinColor(bin.status)} transition-colors`} strokeWidth="2" rx="4" />
                  <text x={455 + (i % 5) * 60} y={385 + Math.floor(i / 5) * 50} fontSize="12" fontWeight="bold" fill="white" textAnchor="middle">{bin.id.split('-')[1]}</text>
                </g>
              ))}
            </svg>
          </div>
        </div>

        {/* Right: Bin Detail Panel */}
        <div className="lg:w-80 flex-shrink-0">
          <AnimatePresence mode="wait">
            {selectedBin ? (
              <motion.div key={selectedBin.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="glass-panel p-6 shadow-neu-light border-t-4" style={{ borderTopColor: selectedBin.status === 'empty' ? '#EF4444' : selectedBin.status === 'low' ? '#F97316' : '#22C55E' }}>
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Bin Location</p>
                    <h2 className="text-3xl font-black text-brand-navy">{selectedBin.id}</h2>
                  </div>
                  <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                    selectedBin.status === 'empty' ? 'bg-red-100 text-red-700' :
                    selectedBin.status === 'low' ? 'bg-orange-100 text-orange-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {selectedBin.status}
                  </span>
                </div>

                <div className="space-y-6">
                  <div>
                    <p className="text-xs font-bold text-gray-500 mb-1 flex items-center gap-1"><Package size={12}/> Product Assigned</p>
                    <p className={`font-bold ${selectedBin.status === 'empty' ? 'text-gray-400 italic' : 'text-brand-navy text-lg'}`}>{selectedBin.product}</p>
                  </div>

                  <div className="bg-white/50 p-4 rounded-xl border border-gray-100">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Current Quantity</p>
                    <p className={`text-4xl font-black ${selectedBin.quantity === 0 ? 'text-red-500' : 'text-brand-purple'}`}>{selectedBin.quantity}</p>
                  </div>

                  <div>
                    <p className="text-xs font-bold text-gray-500 mb-1 flex items-center gap-1"><Clock size={12}/> Last Updated</p>
                    <p className="font-semibold text-sm text-gray-700">{selectedBin.lastUpdated}</p>
                  </div>

                  <button className="w-full py-3 bg-brand-navy text-white rounded-xl font-bold shadow-md hover:bg-brand-purple transition-all">
                    Update Stock Log
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="glass-panel p-6 shadow-neu-light h-full flex flex-col items-center justify-center text-center opacity-70">
                <Info size={48} className="text-brand-purple mb-4" />
                <h3 className="font-bold text-brand-navy mb-2">No Bin Selected</h3>
                <p className="text-sm text-gray-500">Click on any bin in the godown layout to view its real-time stock details.</p>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};

export default GodownLayout;
