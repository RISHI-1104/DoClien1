import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Clock, Play, FileText, CheckCircle, AlertTriangle, X } from 'lucide-react';
import toast from 'react-hot-toast';

const MOCK_JOBS = [];

const CronJobs = () => {
  const [jobs, setJobs] = useState(MOCK_JOBS);
  const [selectedLog, setSelectedLog] = useState(null);
  const [runningJob, setRunningJob] = useState(null);

  const handleRunNow = (jobId) => {
    const job = jobs.find(j => j.id === jobId);
    setRunningJob(jobId);
    toast.success(`Triggered ${job.name}...`);
    
    setTimeout(() => {
      setRunningJob(null);
      setJobs(prev => prev.map(j => 
        j.id === jobId ? { ...j, status: 'Success', lastRun: new Date().toLocaleString().slice(0, 16).replace('T', ' ') } : j
      ));
      toast.success(`${job.name} completed successfully.`);
    }, 2500);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Success': return <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700"><CheckCircle size={12} /> Success</span>;
      case 'Warning': return <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-yellow-100 text-yellow-700"><AlertTriangle size={12} /> Warning</span>;
      case 'Failed': return <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-red-100 text-red-700"><AlertTriangle size={12} /> Failed</span>;
      default: return null;
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-black text-brand-navy tracking-tight flex items-center gap-2">
          <Clock size={28} className="text-brand-purple" /> Background Cron Jobs
        </h1>
        <p className="text-brand-charcoal/60 text-sm font-medium mt-1">Manage, monitor, and manually trigger automated system tasks.</p>
      </div>

      {/* Main Table */}
      <div className="glass-panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-brand-navy/5 text-xs uppercase tracking-wider text-brand-charcoal/60 border-b border-brand-charcoal/10">
                <th className="px-6 py-4 font-semibold">Job ID / Description</th>
                <th className="px-6 py-4 font-semibold">Schedule</th>
                <th className="px-6 py-4 font-semibold">Last Execution</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-charcoal/10 text-sm">
              {jobs.map((job) => (
                <tr key={job.id} className="hover:bg-white/40 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-bold text-brand-navy">{job.name}</p>
                    <p className="text-xs text-brand-charcoal/60 mt-0.5">{job.id} • {job.desc}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-semibold text-brand-charcoal font-mono text-xs bg-brand-charcoal/5 inline-block px-2 py-1 rounded">{job.schedule}</p>
                    <p className="text-xs text-brand-purple font-medium mt-1">Next: {job.nextRun}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-brand-charcoal font-medium">{job.lastRun}</p>
                    <p className="text-xs text-brand-charcoal/50 mt-0.5">Duration: {job.duration}</p>
                  </td>
                  <td className="px-6 py-4">{getStatusBadge(job.status)}</td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button 
                      onClick={() => setSelectedLog(job)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-brand-navy/5 text-brand-navy hover:bg-brand-navy/10 transition-colors"
                    >
                      <FileText size={14} /> Logs
                    </button>
                    <button 
                      onClick={() => handleRunNow(job.id)}
                      disabled={runningJob === job.id}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-brand-purple text-white shadow-md hover:bg-indigo-600 transition-colors disabled:opacity-70"
                    >
                      {runningJob === job.id ? (
                        <><Activity size={14} className="animate-spin" /> Running...</>
                      ) : (
                        <><Play size={14} fill="currentColor" /> Run Now</>
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Log Viewer Modal */}
      <AnimatePresence>
        {selectedLog && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-brand-navy/40 backdrop-blur-sm"
              onClick={() => setSelectedLog(null)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="relative z-10 w-full max-w-3xl bg-[#e0e5ec] rounded-2xl shadow-neu-dark overflow-hidden flex flex-col max-h-[80vh]"
            >
              <div className="px-6 py-4 border-b border-brand-charcoal/10 flex justify-between items-center bg-white/40">
                <div>
                  <h3 className="font-bold text-brand-navy text-lg">{selectedLog.name} Logs</h3>
                  <p className="text-xs font-mono text-brand-charcoal/60">{selectedLog.id} • Execution: {selectedLog.lastRun}</p>
                </div>
                <button onClick={() => setSelectedLog(null)} className="p-2 hover:bg-black/5 rounded-lg transition-colors">
                  <X size={20} className="text-brand-charcoal" />
                </button>
              </div>
              <div className="p-6 overflow-y-auto flex-1 bg-brand-navy font-mono text-xs text-green-400 space-y-2">
                <p className="text-brand-charcoal/50"># Log output generated by Doclien Job Runner</p>
                <p>--- BEGIN EXECUTION: {selectedLog.id} ---</p>
                <p>[INFO] Starting job task sequence...</p>
                <p>[INFO] Connecting to primary database cluster...</p>
                {selectedLog.status === 'Failed' ? (
                  <>
                    <p>[INFO] Fetching records older than 30 days...</p>
                    <p className="text-red-400">[ERROR] Connection timeout waiting for index 'date_desc'.</p>
                    <p className="text-red-400">[ERROR] Job terminated with exit code 1.</p>
                  </>
                ) : selectedLog.status === 'Warning' ? (
                  <>
                    <p>[INFO] Scanning inventory levels...</p>
                    <p className="text-yellow-400">[WARN] 12 items found below reorder threshold.</p>
                    <p>[INFO] Alerts dispatched to 2 admins.</p>
                  </>
                ) : (
                  <>
                    <p>[INFO] Executing main payload...</p>
                    <p>[INFO] Processed 100% of records.</p>
                    <p>[INFO] Uploading state to Storage...</p>
                    <p>[INFO] Success.</p>
                  </>
                )}
                <p>--- END EXECUTION (Duration: {selectedLog.duration}) ---</p>
              </div>
              <div className="px-6 py-3 border-t border-brand-charcoal/10 bg-white/40 flex justify-end">
                <button onClick={() => setSelectedLog(null)} className="px-4 py-2 bg-white rounded-lg text-sm font-bold text-brand-charcoal shadow-sm">
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default CronJobs;
