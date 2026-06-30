import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Activity, Database, Clock, Download, Play, CheckCircle, AlertTriangle, Zap } from 'lucide-react';
import toast from 'react-hot-toast';

const MetricCard = ({ title, today, week, month, icon: Icon, colorClass }) => (
  <div className="glass-card p-6 relative overflow-hidden group">
    <div className={`absolute -right-4 -top-4 w-20 h-20 rounded-full opacity-10 ${colorClass}`} />
    <div className="flex items-center gap-3 mb-6">
      <div className={`p-2.5 rounded-xl ${colorClass.replace('bg-', 'bg-opacity-20 text-').replace('00', '600')} bg-opacity-20`}>
        <Icon size={20} />
      </div>
      <h3 className="font-bold text-brand-navy">{title}</h3>
    </div>
    <div className="grid grid-cols-3 gap-4">
      <div>
        <p className="text-xs font-semibold text-brand-charcoal/50 uppercase tracking-wider mb-1">Today</p>
        <p className="text-xl font-black text-brand-navy">{today}</p>
      </div>
      <div>
        <p className="text-xs font-semibold text-brand-charcoal/50 uppercase tracking-wider mb-1">Week</p>
        <p className="text-lg font-bold text-brand-charcoal">{week}</p>
      </div>
      <div>
        <p className="text-xs font-semibold text-brand-charcoal/50 uppercase tracking-wider mb-1">Month</p>
        <p className="text-lg font-bold text-brand-charcoal">{month}</p>
      </div>
    </div>
  </div>
);

const PerformanceDashboard = () => {
  const [lastUpdated, setLastUpdated] = useState(new Date().toLocaleTimeString());
  const [metrics, setMetrics] = useState({
    reads: { today: '12.4K', week: '86.2K', month: '342K' },
    writes: { today: '3.1K', week: '21.5K', month: '89K' },
    loadTime: { current: '0.8s', cached: '0.2s', p95: '1.2s' }
  });

  const [cronJobs, setCronJobs] = useState([
    { id: 1, name: 'Daily Backup', lastRun: '2 hours ago', nextRun: 'in 22 hours', status: 'Complete' },
    { id: 2, name: 'Recurring Invoices', lastRun: '1 hour ago', nextRun: 'in 23 hours', status: 'Complete' },
    { id: 3, name: 'Reminder Emails', lastRun: '10 mins ago', nextRun: 'in 50 mins', status: 'Running' },
    { id: 4, name: 'Data Retention Cleanup', lastRun: '2 days ago', nextRun: 'in 5 days', status: 'Failed' }
  ]);

  useEffect(() => {
    // Auto refresh every 10 seconds
    const interval = setInterval(() => {
      setLastUpdated(new Date().toLocaleTimeString());
      // In a real app, we would fetch from Firestore 'performanceLogs' here
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleTrigger = (id, name) => {
    toast.success(`Triggered job: ${name}`);
    setCronJobs(prev => prev.map(job => 
      job.id === id ? { ...job, status: 'Running' } : job
    ));
    setTimeout(() => {
      setCronJobs(prev => prev.map(job => 
        job.id === id ? { ...job, status: 'Complete', lastRun: 'Just now' } : job
      ));
      toast.success(`${name} completed successfully`);
    }, 3000);
  };

  const handleExport = () => {
    toast.success('Metrics exported to CSV');
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Complete': return <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700 border border-green-200"><CheckCircle size={12} /> Complete</span>;
      case 'Running': return <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-700 border border-blue-200"><Activity size={12} className="animate-spin" /> Running</span>;
      case 'Failed': return <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-red-100 text-red-700 border border-red-200"><AlertTriangle size={12} /> Failed</span>;
      default: return null;
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-7xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="flex justify-between items-end mb-4">
        <div>
          <h1 className="text-2xl font-black text-brand-navy tracking-tight">System Performance</h1>
          <p className="text-brand-charcoal/60 text-sm font-medium flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Live data • Last updated at {lastUpdated}
          </p>
        </div>
        <button onClick={handleExport} className="flex items-center gap-2 px-4 py-2 text-sm font-bold bg-white/50 border border-white hover:bg-white text-brand-navy rounded-lg shadow-sm transition-all">
          <Download size={16} /> Export CSV
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard title="Firestore Reads" today={metrics.reads.today} week={metrics.reads.week} month={metrics.reads.month} icon={Database} colorClass="bg-blue-500" />
        <MetricCard title="Firestore Writes" today={metrics.writes.today} week={metrics.writes.week} month={metrics.writes.month} icon={Zap} colorClass="bg-brand-purple" />
        
        {/* Load Times Card */}
        <div className="glass-card p-6 relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 w-20 h-20 rounded-full opacity-10 bg-green-500" />
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-green-500/20 text-green-600">
              <Clock size={20} />
            </div>
            <h3 className="font-bold text-brand-navy">Page Load Times</h3>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-xs font-semibold text-brand-charcoal/50 uppercase tracking-wider mb-1">Current</p>
              <p className="text-xl font-black text-green-600">{metrics.loadTime.current}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-brand-charcoal/50 uppercase tracking-wider mb-1">Cached</p>
              <p className="text-lg font-bold text-brand-charcoal">{metrics.loadTime.cached}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-brand-charcoal/50 uppercase tracking-wider mb-1">P95</p>
              <p className="text-lg font-bold text-brand-charcoal">{metrics.loadTime.p95}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Cron Jobs Section */}
      <div className="glass-panel overflow-hidden mt-8">
        <div className="p-6 border-b border-brand-charcoal/10 flex justify-between items-center bg-white/30">
          <h3 className="font-bold text-brand-navy flex items-center gap-2">
            <Activity size={18} className="text-brand-purple" /> Background Cron Jobs
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-brand-navy/5 text-xs uppercase tracking-wider text-brand-charcoal/60">
                <th className="px-6 py-4 font-semibold">Job Name</th>
                <th className="px-6 py-4 font-semibold">Last Run</th>
                <th className="px-6 py-4 font-semibold">Next Run</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-charcoal/10 text-sm">
              {cronJobs.map((job) => (
                <tr key={job.id} className="hover:bg-white/40 transition-colors">
                  <td className="px-6 py-4 font-bold text-brand-navy">{job.name}</td>
                  <td className="px-6 py-4 text-brand-charcoal/80 font-medium">{job.lastRun}</td>
                  <td className="px-6 py-4 text-brand-charcoal/80 font-medium">{job.nextRun}</td>
                  <td className="px-6 py-4">{getStatusBadge(job.status)}</td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => handleTrigger(job.id, job.name)}
                      disabled={job.status === 'Running'}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-brand-purple/10 text-brand-purple hover:bg-brand-purple hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Play size={12} fill="currentColor" /> Trigger
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </motion.div>
  );
};

export default PerformanceDashboard;
