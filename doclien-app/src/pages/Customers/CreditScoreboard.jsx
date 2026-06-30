import React from 'react';
import { Trophy, TrendingUp, AlertTriangle, ShieldCheck, Star, Clock, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const TOP_PAYERS = [
  { rank: 1, name: 'TechNova Solutions', avgDays: 5, status: 'Star Payer', amount: 450000 },
  { rank: 2, name: 'Patel Trading Co', avgDays: 7, status: 'Star Payer', amount: 120500 },
  { rank: 3, name: 'Singh Logistics', avgDays: 12, status: 'Good Payer', amount: 250000 },
  { rank: 4, name: 'Global Imports', avgDays: 15, status: 'Good Payer', amount: 80000 },
  { rank: 5, name: 'Nexus Tech', avgDays: 18, status: 'Good Payer', amount: 95000 },
];

const OVERDUE_ALERTS = [
  { name: 'Reddy Wholesale', daysOverdue: 45, amount: 150000, status: 'Critical' },
  { name: 'Suresh Hardware', daysOverdue: 22, amount: 45000, status: 'Late Payer' },
  { name: 'Alpha Traders', daysOverdue: 15, amount: 12000, status: 'Late Payer' },
];

const CreditScoreboard = () => {
  const collectionGoal = 1000000;
  const collected = 750000;
  const progressPct = (collected / collectionGoal) * 100;

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><Trophy className="text-brand-purple" /> Credit Health Scoreboard</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Gamified metrics, top payers leaderboard, and critical collection alerts.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Col: Target & Alerts */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Collection Target Card */}
          <div className="glass-panel p-6 shadow-neu-light relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <TrendingUp size={100} className="text-brand-purple" />
            </div>
            <h3 className="font-bold text-brand-navy mb-4 relative z-10">Monthly Collection Goal</h3>
            <div className="space-y-4 relative z-10">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-3xl font-black text-brand-purple">₹{(collected/100000).toFixed(1)}L</p>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mt-1">Collected</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-gray-400">₹{(collectionGoal/100000).toFixed(1)}L</p>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Target</p>
                </div>
              </div>
              
              <div className="h-4 bg-gray-100 rounded-full overflow-hidden shadow-inner">
                <motion.div initial={{ width: 0 }} animate={{ width: `${progressPct}%` }} className="h-full bg-gradient-to-r from-brand-purple to-purple-400 rounded-full" />
              </div>
              <p className="text-right text-xs font-bold text-brand-navy">{progressPct.toFixed(1)}% Achieved</p>
            </div>
          </div>

          {/* Overdue Alerts */}
          <div className="glass-panel p-6 shadow-neu-light border-t-4 border-t-red-500">
            <h3 className="font-bold text-brand-navy mb-4 flex items-center gap-2"><AlertTriangle className="text-red-500"/> Action Required</h3>
            <div className="space-y-3">
              {OVERDUE_ALERTS.map((alert, idx) => (
                <div key={idx} className="bg-red-50 border border-red-100 p-3 rounded-xl flex justify-between items-center">
                  <div>
                    <p className="font-bold text-red-900 text-sm">{alert.name}</p>
                    <p className="text-xs text-red-600 font-semibold mt-0.5 flex items-center gap-1"><Clock size={10}/> {alert.daysOverdue} Days Overdue</p>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-red-700">₹{alert.amount.toLocaleString()}</p>
                    <span className="bg-red-200 text-red-800 text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">{alert.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Col: Top Payers Leaderboard */}
        <div className="lg:col-span-2 glass-panel overflow-hidden shadow-neu-light flex flex-col min-h-[500px]">
          <div className="p-6 border-b border-brand-charcoal/10 bg-white/30 flex justify-between items-center">
            <h3 className="font-bold text-brand-navy flex items-center gap-2"><ShieldCheck className="text-green-500"/> Hall of Fame: Fastest Payers</h3>
          </div>

          <div className="p-6 flex-1 bg-white/40">
            <div className="space-y-4">
              {TOP_PAYERS.map((payer) => (
                <motion.div 
                  key={payer.rank}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: payer.rank * 0.1 }}
                  className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-black text-xl flex-shrink-0 ${
                    payer.rank === 1 ? 'bg-yellow-100 text-yellow-600 shadow-inner' :
                    payer.rank === 2 ? 'bg-gray-100 text-gray-500 shadow-inner' :
                    payer.rank === 3 ? 'bg-orange-100 text-orange-600 shadow-inner' :
                    'bg-gray-50 text-gray-400'
                  }`}>
                    #{payer.rank}
                  </div>
                  
                  <div className="flex-1">
                    <h4 className="font-bold text-lg text-brand-navy">{payer.name}</h4>
                    <p className="text-sm font-semibold text-gray-500 flex items-center gap-1">
                      Avg. Payment: <strong className="text-green-600">{payer.avgDays} Days</strong>
                    </p>
                  </div>
                  
                  <div className="text-right border-r border-gray-200 pr-6 mr-2 hidden md:block">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Total Credit Paid</p>
                    <p className="font-black text-brand-navy">₹{payer.amount.toLocaleString()}</p>
                  </div>

                  <div className="flex flex-col items-center justify-center w-24">
                    {payer.status === 'Star Payer' ? (
                      <Star size={24} className="text-yellow-400 fill-current mb-1" />
                    ) : (
                      <ShieldCheck size={24} className="text-blue-400 mb-1" />
                    )}
                    <span className={`text-[10px] font-bold uppercase tracking-wider text-center ${payer.status === 'Star Payer' ? 'text-yellow-600' : 'text-blue-600'}`}>
                      {payer.status}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Gamification Badge Explainer */}
            <div className="mt-8 pt-6 border-t border-gray-200 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-start gap-3 bg-white/50 p-3 rounded-lg">
                <Star size={20} className="text-yellow-400 fill-current mt-1" />
                <div>
                  <p className="font-bold text-xs text-brand-navy">Star Payer</p>
                  <p className="text-[10px] text-gray-500">Pays within 7 days.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-white/50 p-3 rounded-lg">
                <ShieldCheck size={20} className="text-blue-400 mt-1" />
                <div>
                  <p className="font-bold text-xs text-brand-navy">Good Payer</p>
                  <p className="text-[10px] text-gray-500">Pays within 30 days.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-white/50 p-3 rounded-lg">
                <AlertCircle size={20} className="text-red-400 mt-1" />
                <div>
                  <p className="font-bold text-xs text-brand-navy">Late/Critical</p>
                  <p className="text-[10px] text-gray-500">Overdue past terms.</p>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default CreditScoreboard;
