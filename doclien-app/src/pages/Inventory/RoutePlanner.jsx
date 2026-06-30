import React, { useState } from 'react';
import { Map, MapPin, Navigation, Printer, Truck, CheckCircle2, MoreVertical, GripVertical } from 'lucide-react';
import { motion, Reorder } from 'framer-motion';
import toast from 'react-hot-toast';

const MOCK_STOPS = [];

const RoutePlanner = () => {
  const [stops, setStops] = useState(MOCK_STOPS);

  const handlePrint = () => {
    window.print();
  };

  const markDelivered = (id) => {
    setStops(stops.map(s => s.id === id ? { ...s, status: 'Delivered' } : s));
    toast.success('Stop marked as Delivered!');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><Map className="text-brand-purple" /> Delivery Route Planner</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Drag and drop to optimize delivery order and generate a driver manifest.</p>
        </div>
        <button onClick={handlePrint} className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all">
          <Printer size={16} /> Print Manifest
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Panel: Route List */}
        <div className="lg:col-span-1 glass-panel p-6 shadow-neu-light h-[600px] flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-brand-navy flex items-center gap-2"><Navigation size={18} className="text-brand-purple"/> Today's Route</h3>
            <span className="bg-brand-navy/10 text-brand-navy px-2 py-1 rounded text-xs font-bold">{stops.length} Stops</span>
          </div>

          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
            <Reorder.Group axis="y" values={stops} onReorder={setStops} className="space-y-3">
              {stops.map((stop, index) => (
                <Reorder.Item key={stop.id} value={stop} className="relative">
                  <div className={`bg-white rounded-xl p-4 shadow-sm border-l-4 flex gap-3 cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow ${stop.status === 'Delivered' ? 'border-l-green-500 opacity-60' : 'border-l-brand-purple'}`}>
                    <div className="pt-1 text-gray-400">
                      <GripVertical size={20} />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <p className="font-bold text-brand-navy text-sm">{index + 1}. {stop.customer}</p>
                        <span className="text-[10px] font-bold text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">{stop.orderId}</span>
                      </div>
                      <p className="text-xs text-gray-500 mb-3 flex items-start gap-1"><MapPin size={12} className="shrink-0 mt-0.5"/> {stop.address}</p>
                      
                      {stop.status !== 'Delivered' && (
                        <button onClick={() => markDelivered(stop.id)} className="w-full py-1.5 bg-green-50 text-green-700 font-bold text-xs rounded hover:bg-green-100 transition-colors flex justify-center items-center gap-1">
                          <CheckCircle2 size={14}/> Mark Delivered
                        </button>
                      )}
                    </div>
                  </div>
                </Reorder.Item>
              ))}
            </Reorder.Group>
          </div>
        </div>

        {/* Right Panel: Map Preview (Static representation) */}
        <div className="lg:col-span-2 glass-panel shadow-neu-light overflow-hidden flex flex-col items-center justify-center bg-[#e0e5ec] relative print:hidden">
          <div className="absolute top-4 left-4 bg-white/80 backdrop-blur px-4 py-2 rounded-lg shadow-sm font-bold text-sm text-brand-navy flex items-center gap-2 z-10">
            <Truck size={16} className="text-brand-purple"/> Vehicle: KA-01-AB-1234
          </div>
          
          <svg viewBox="0 0 800 600" className="w-full h-full opacity-50 absolute inset-0">
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#cbd5e1" strokeWidth="1"/>
            </pattern>
            <rect width="800" height="600" fill="url(#grid)" />
            
            {/* Simulated Route Path */}
            <path d="M 100 500 L 250 400 L 400 150 L 650 300 L 700 100" fill="none" stroke="#7C3AED" strokeWidth="4" strokeDasharray="8,8" />
          </svg>

          {stops.map((stop, i) => {
            // Random coordinates for visual effect based on index
            const x = [100, 250, 400, 650, 700][i % 5];
            const y = [500, 400, 150, 300, 100][i % 5];
            
            return (
              <motion.div 
                key={stop.id}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="absolute flex flex-col items-center"
                style={{ left: `${x}px`, top: `${y}px`, transform: 'translate(-50%, -50%)' }}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-white shadow-lg ${stop.status === 'Delivered' ? 'bg-green-500' : 'bg-brand-navy'}`}>
                  {i + 1}
                </div>
                <div className="mt-2 bg-white px-3 py-1 rounded shadow-sm text-xs font-bold text-brand-navy whitespace-nowrap">
                  {stop.customer}
                </div>
              </motion.div>
            );
          })}

        </div>

      </div>
    </div>
  );
};

export default RoutePlanner;
