import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Trophy, Medal, Star, TrendingUp, Calendar, Plus, X, Download, BarChart2 } from 'lucide-react';
import toast from 'react-hot-toast';

const MOCK_TARGETS = [];

const TargetQuotas = () => {
  const [targets, setTargets] = useState(MOCK_TARGETS);
  const [showAddModal, setShowAddModal] = useState(false);
  const [activeTab, setActiveTab] = useState('board'); // 'board' or 'history'
  
  // Form fields
  const [staffName, setStaffName] = useState('');
  const [staffRole, setStaffRole] = useState('Support Specialist');
  const [targetAmount, setTargetAmount] = useState('');
  const [targetType, setTargetType] = useState('Monthly');

  const totalTarget = targets.reduce((sum, t) => sum + t.target, 0);
  const totalAchieved = targets.reduce((sum, t) => sum + t.achieved, 0);
  const averageAchievement = Math.round((totalAchieved / totalTarget) * 100) || 0;

  const topPerformer = [...targets].sort((a, b) => (b.achieved / b.target) - (a.achieved / a.target))[0];

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Exceeded':
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700">Exceeded</span>;
      case 'On Track':
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-700">On Track</span>;
      case 'Behind':
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-red-100 text-red-700">Behind</span>;
      default:
        return null;
    }
  };

  const getRankBadge = (pct) => {
    if (pct >= 110) return <span className="flex items-center gap-1 text-xs font-bold text-yellow-600 bg-yellow-100 px-2 py-0.5 rounded-full"><Trophy size={12} /> Platinum</span>;
    if (pct >= 100) return <span className="flex items-center gap-1 text-xs font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-full"><Medal size={12} /> Gold</span>;
    if (pct >= 90) return <span className="flex items-center gap-1 text-xs font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full"><Star size={12} /> Silver</span>;
    return <span className="flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full"><Star size={12} /> Bronze</span>;
  };

  const handleAddTarget = (e) => {
    e.preventDefault();
    if (!staffName || !targetAmount) {
      toast.error('All fields are required');
      return;
    }

    const amt = parseFloat(targetAmount);
    const newTarget = {
      id: `t_${Date.now()}`,
      staffName,
      staffRole,
      target: amt,
      achieved: 0,
      type: targetType,
      status: 'Behind'
    };

    setTargets(prev => [...prev, newTarget]);
    setStaffName('');
    setTargetAmount('');
    setShowAddModal(false);
    toast.success('Support quota target added successfully!');
  };

  const handleExport = () => {
    toast.loading('Generating Support Quotas PDF Report...', { id: 'export' });
    setTimeout(() => {
      toast.success('Report downloaded successfully!', { id: 'export' });
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy tracking-tight flex items-center gap-2">
            <Target size={28} className="text-brand-purple" /> Target & Quotas
          </h1>
          <p className="text-brand-charcoal/60 text-sm font-medium mt-1">Manage, schedule, and track customer support team performance goals.</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-brand-navy rounded-lg shadow-sm font-bold hover:bg-gray-50 transition-all text-sm"
          >
            <Download size={16} /> Export Report
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-brand-navy hover:bg-brand-purple text-white rounded-lg shadow-md font-bold transition-all text-sm"
          >
            <Plus size={16} /> Set Target
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-white/40 backdrop-blur-md p-1 rounded-xl w-max border border-white/20">
        <button onClick={() => setActiveTab('board')} className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors ${activeTab === 'board' ? 'bg-brand-navy text-white' : 'text-brand-charcoal/60 hover:text-brand-navy'}`}>Leaderboard & Quotas</button>
        <button onClick={() => setActiveTab('history')} className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors ${activeTab === 'history' ? 'bg-brand-navy text-white' : 'text-brand-charcoal/60 hover:text-brand-navy'}`}>Historical Performance</button>
      </div>

      {activeTab === 'board' ? (
        <>
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="glass-panel p-6 border border-white/20">
              <span className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Total Team Target</span>
              <p className="text-3xl font-black text-brand-navy">₹{(totalTarget / 1000).toFixed(0)}k</p>
            </div>
            <div className="glass-panel p-6 border border-white/20">
              <span className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Total Achievement</span>
              <p className="text-3xl font-black text-brand-purple">₹{(totalAchieved / 1000).toFixed(0)}k</p>
            </div>
            <div className="glass-panel p-6 border border-white/20">
              <span className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Overall Achievement</span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-green-600">{averageAchievement}%</span>
                <span className="text-xs font-bold text-green-600/70 flex items-center"><TrendingUp size={12} /> +4% MoM</span>
              </div>
            </div>
            <div className="glass-panel p-6 border border-white/20">
              <span className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Top Performer</span>
              <p className="text-lg font-black text-brand-navy truncate">{topPerformer?.staffName}</p>
              <p className="text-xs text-yellow-600 font-bold flex items-center gap-1 mt-0.5"><Trophy size={12} /> {Math.round((topPerformer?.achieved / topPerformer?.target) * 100)}% quota met</p>
            </div>
          </div>

          {/* Main Area */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Table (Col Span 2) */}
            <div className="lg:col-span-2 glass-panel overflow-hidden border border-white/20 flex flex-col">
              <div className="p-6 border-b border-brand-charcoal/10 bg-white/30">
                <h3 className="font-bold text-brand-navy">Quota Allocations</h3>
              </div>
              <div className="overflow-x-auto p-4 flex-1">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-gray-100 bg-brand-navy/5 text-xs uppercase tracking-wider text-brand-charcoal/60">
                      <th className="py-3 px-4">Staff Member</th>
                      <th className="py-3 px-4">Target / Achieved</th>
                      <th className="py-3 px-4">Progress</th>
                      <th className="py-3 px-4 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {targets.map(t => {
                      const pct = Math.min(100, Math.round((t.achieved / t.target) * 100)) || 0;
                      return (
                        <tr key={t.id} className="hover:bg-gray-50/55 transition-colors">
                          <td className="py-4 px-4">
                            <p className="font-bold text-brand-navy">{t.staffName}</p>
                            <p className="text-xs text-brand-charcoal/50 mt-0.5">{t.staffRole} • {t.type}</p>
                          </td>
                          <td className="py-4 px-4 font-semibold text-brand-charcoal">
                            <span className="text-brand-purple">₹{t.achieved.toLocaleString()}</span>
                            <span className="text-gray-400 font-medium"> / ₹{t.target.toLocaleString()}</span>
                          </td>
                          <td className="py-4 px-4 w-1/4">
                            <div className="flex items-center gap-2">
                              <div className="h-2 w-full bg-brand-navy/5 rounded-full overflow-hidden">
                                <div className={`h-full ${pct >= 100 ? 'bg-green-500' : 'bg-brand-purple'}`} style={{ width: `${pct}%` }} />
                              </div>
                              <span className="text-xs font-bold text-brand-charcoal">{pct}%</span>
                            </div>
                          </td>
                          <td className="py-4 px-4 text-right">{getStatusBadge(t.status)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Leaderboard (Col Span 1) */}
            <div className="glass-panel p-6 border border-white/20 flex flex-col">
              <h3 className="font-bold text-brand-navy mb-4 flex items-center gap-2">
                <Trophy size={18} className="text-yellow-500" /> Support Leaderboard
              </h3>
              <div className="space-y-4 flex-1">
                {[...targets]
                  .sort((a, b) => (b.achieved / b.target) - (a.achieved / a.target))
                  .map((t, idx) => {
                    const pct = Math.round((t.achieved / t.target) * 100) || 0;
                    return (
                      <div key={t.id} className="flex items-center justify-between p-3 bg-white/50 rounded-xl border border-gray-100">
                        <div className="flex items-center gap-3">
                          <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${idx === 0 ? 'bg-yellow-400 text-yellow-900' : idx === 1 ? 'bg-slate-300 text-slate-800' : 'bg-amber-100 text-amber-800'}`}>{idx + 1}</span>
                          <div>
                            <p className="font-bold text-brand-navy text-sm">{t.staffName}</p>
                            <p className="text-[10px] text-gray-500 font-semibold">{t.staffRole}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-black text-brand-purple text-sm">{pct}%</p>
                          {getRankBadge(pct)}
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="glass-panel p-8 border border-white/20">
          <h3 className="font-bold text-brand-navy mb-6 flex items-center gap-2">
            <BarChart2 size={18} className="text-brand-purple" /> Historic Support Quotas Met
          </h3>
          <div className="h-64 flex items-end gap-8 px-4 border-b border-gray-200">
            {[
              { month: 'Jan', val: 88 },
              { month: 'Feb', val: 94 },
              { month: 'Mar', val: 102 },
              { month: 'Apr', val: 99 },
              { month: 'May', val: 105 },
              { month: 'Jun', val: averageAchievement }
            ].map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                <span className="text-xs font-bold text-brand-charcoal">{d.val}%</span>
                <div className={`w-full rounded-t-lg transition-all duration-500 ${d.val >= 100 ? 'bg-green-500' : 'bg-brand-purple'}`} style={{ height: `${d.val * 2}px` }} />
                <span className="text-xs font-bold text-gray-500 mb-1">{d.month}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add Target Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setShowAddModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-neu-dark overflow-hidden p-6">
              <div className="flex justify-between items-center border-b border-gray-100 pb-3 mb-4">
                <h3 className="font-black text-brand-navy text-lg">Set Team Quota Target</h3>
                <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-brand-navy">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleAddTarget} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Staff Member Name</label>
                  <input
                    type="text"
                    value={staffName}
                    onChange={e => setStaffName(e.target.value)}
                    placeholder="Enter staff name..."
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 outline-none focus:border-brand-purple font-semibold text-brand-navy text-sm"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Staff Role</label>
                  <select
                    value={staffRole}
                    onChange={e => setStaffRole(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 outline-none focus:border-brand-purple font-semibold text-brand-navy text-sm bg-white"
                  >
                    <option value="Support Specialist">Support Specialist</option>
                    <option value="Customer Success Manager">Customer Success Manager</option>
                    <option value="Technical Support Lead">Technical Support Lead</option>
                    <option value="Support Trainee">Support Trainee</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Target Amount (₹)</label>
                    <input
                      type="number"
                      value={targetAmount}
                      onChange={e => setTargetAmount(e.target.value)}
                      placeholder="e.g. 100000"
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 outline-none focus:border-brand-purple font-semibold text-brand-navy text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Period</label>
                    <select
                      value={targetType}
                      onChange={e => setTargetType(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 outline-none focus:border-brand-purple font-semibold text-brand-navy text-sm bg-white"
                    >
                      <option value="Monthly">Monthly</option>
                      <option value="Quarterly">Quarterly</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 py-2.5 rounded-xl text-sm font-bold bg-[#e0e5ec] text-brand-charcoal hover:bg-gray-200 transition-all">Cancel</button>
                  <button type="submit" className="flex-1 py-2.5 rounded-xl text-sm font-bold bg-brand-navy text-white hover:bg-brand-purple transition-all">Set Target</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default TargetQuotas;
