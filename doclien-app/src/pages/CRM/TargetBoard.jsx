import React, { useState } from 'react';
import { Target, Trophy, Medal, Star, TrendingUp, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

const MOCK_TARGETS = [];

const TargetBoard = () => {
  const [period, setPeriod] = useState('June 2026');

  const totalTarget = MOCK_TARGETS.reduce((acc, curr) => acc + curr.target, 0);
  const totalAchieved = MOCK_TARGETS.reduce((acc, curr) => acc + curr.achieved, 0);
  const totalProgress = Math.min(100, Math.round((totalAchieved / totalTarget) * 100)) || 0;

  // Sort by percentage achieved
  const sortedStaff = [...MOCK_TARGETS].sort((a, b) => (b.achieved / b.target) - (a.achieved / a.target));

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><Target className="text-red-500" /> Target Board</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Track sales performance against monthly and quarterly goals.</p>
        </div>
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100">
          <Calendar size={18} className="text-brand-purple" />
          <select value={period} onChange={e => setPeriod(e.target.value)} className="bg-transparent font-bold outline-none cursor-pointer text-brand-navy">
            <option>May 2026</option>
            <option>June 2026</option>
            <option>Q2 2026 (Apr-Jun)</option>
            <option>Q3 2026 (Jul-Sep)</option>
          </select>
        </div>
      </div>

      {/* Top Level Team Progress */}
      <div className="glass-panel p-8 relative overflow-hidden shadow-neu-light">
        <div className="absolute right-[-5%] top-[-10%] opacity-5 text-brand-navy"><Target size={300} /></div>
        <div className="relative z-10">
          <div className="flex justify-between items-end mb-4">
            <div>
              <h2 className="text-lg font-bold text-brand-charcoal/60 uppercase tracking-widest mb-1">Team Target: {period}</h2>
              <div className="flex items-end gap-3">
                <span className="text-4xl font-black text-brand-navy">₹{(totalAchieved/100000).toFixed(2)}L</span>
                <span className="text-lg font-bold text-brand-charcoal/50 mb-1">/ ₹{(totalTarget/100000).toFixed(2)}L</span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-3xl font-black text-brand-purple">{totalProgress}%</span>
              <p className="text-sm font-bold text-gray-500">Achieved</p>
            </div>
          </div>
          
          <div className="h-6 w-full bg-white rounded-full overflow-hidden shadow-inner border border-brand-charcoal/10 relative">
            <motion.div 
              initial={{ width: 0 }} 
              animate={{ width: `${totalProgress}%` }} 
              transition={{ duration: 1, ease: "easeOut" }}
              className={`h-full relative ${totalProgress >= 100 ? 'bg-green-500' : 'bg-gradient-to-r from-brand-purple to-indigo-500'}`}
            >
              <div className="absolute inset-0 bg-white/20 w-full" style={{ backgroundImage: 'linear-gradient(45deg,rgba(255,255,255,.15) 25%,transparent 25%,transparent 50%,rgba(255,255,255,.15) 50%,rgba(255,255,255,.15) 75%,transparent 75%,transparent)', backgroundSize: '1rem 1rem' }}></div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Leaderboard */}
      <div>
        <h3 className="font-black text-xl text-brand-navy mb-6 flex items-center gap-2"><Trophy className="text-yellow-500" /> Top Performers</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedStaff.map((staff, index) => {
            const pct = Math.round((staff.achieved / staff.target) * 100);
            const isTargetHit = pct >= 100;
            
            return (
              <motion.div 
                key={staff.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`glass-card p-6 relative flex flex-col justify-between ${index === 0 ? 'border-2 border-yellow-400 shadow-[0_0_20px_rgba(250,204,21,0.2)]' : ''}`}
              >
                {/* Ranking Badge */}
                <div className={`absolute -top-4 -right-4 w-12 h-12 rounded-full flex items-center justify-center font-black text-xl shadow-lg border-4 border-white ${index === 0 ? 'bg-yellow-400 text-yellow-900' : index === 1 ? 'bg-gray-300 text-gray-700' : index === 2 ? 'bg-amber-600 text-white' : 'bg-brand-navy/10 text-brand-navy'}`}>
                  #{index + 1}
                </div>

                <div>
                  <h4 className="font-bold text-lg text-brand-navy">{staff.name}</h4>
                  <p className="text-xs text-brand-charcoal/60 font-semibold mb-6">{staff.role}</p>

                  <div className="flex justify-between items-end mb-2">
                    <span className="font-black text-2xl text-brand-navy">₹{(staff.achieved/1000).toFixed(0)}k</span>
                    <span className="text-sm font-bold text-brand-charcoal/50">/ ₹{(staff.target/1000).toFixed(0)}k</span>
                  </div>

                  <div className="h-3 w-full bg-brand-navy/5 rounded-full overflow-hidden mb-2">
                    <motion.div 
                      initial={{ width: 0 }} 
                      animate={{ width: `${Math.min(100, pct)}%` }} 
                      className={`h-full ${isTargetHit ? 'bg-green-500' : 'bg-brand-purple'}`}
                    />
                  </div>
                  
                  <div className="flex justify-between items-center text-xs font-bold">
                    <span className={isTargetHit ? 'text-green-600' : 'text-brand-purple'}>{pct}%</span>
                    {isTargetHit && <span className="flex items-center gap-1 text-green-600 bg-green-100 px-2 py-0.5 rounded-full"><Star size={10} fill="currentColor"/> Target Hit</span>}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
      
    </div>
  );
};

export default TargetBoard;
