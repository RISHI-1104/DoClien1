import React, { useState } from 'react';
import { Database, Download, Upload, Shield, Clock, AlertTriangle, Key } from 'lucide-react';
import toast from 'react-hot-toast';

const BackupRestore = () => {
  const [isCreating, setIsCreating] = useState(false);

  const createBackup = () => {
    setIsCreating(true);
    setTimeout(() => {
      setIsCreating(false);
      toast.success('Backup snapshot created successfully! Encrypted and stored on GCP.');
    }, 3000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><Database className="text-brand-purple" /> Backup & Restore</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Manage database snapshots, encryption keys, and disaster recovery.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Backup Console */}
        <div className="bg-white rounded-2xl shadow-neu-light border border-gray-200 p-8 space-y-6">
          <div className="flex justify-between items-center border-b border-gray-100 pb-4">
            <h2 className="text-xl font-black text-brand-navy flex items-center gap-2"><Download className="text-brand-purple"/> Create Snapshot</h2>
          </div>
          
          <div className="bg-green-50 text-green-700 p-4 rounded-xl text-sm font-bold flex items-center gap-2">
            <Shield size={18}/> Automated daily backups are active. Next run in 4 hours.
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-600 mb-4">You can manually trigger a full database snapshot at any time before making major bulk changes.</p>
            <button 
              onClick={createBackup}
              disabled={isCreating}
              className="w-full py-3 bg-brand-navy text-white font-black rounded-xl shadow-md hover:bg-brand-purple transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isCreating ? 'Generating Snapshot...' : 'Create Manual Backup Now'}
            </button>
          </div>
        </div>

        {/* Restore Console */}
        <div className="bg-white rounded-2xl shadow-neu-light border border-red-200 p-8 space-y-6">
          <div className="flex justify-between items-center border-b border-gray-100 pb-4">
            <h2 className="text-xl font-black text-brand-navy flex items-center gap-2"><Upload className="text-red-500"/> Disaster Recovery</h2>
          </div>

          <div className="bg-red-50 text-red-700 p-4 rounded-xl text-sm font-bold flex items-start gap-2">
            <AlertTriangle size={18} className="shrink-0 mt-0.5"/>
            Restoring from a backup will overwrite ALL current data. This action is irreversible.
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1">Select Backup Point</label>
              <select className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none bg-white font-semibold">
                <option>Today, 03:00 AM (Auto)</option>
                <option>Yesterday, 03:00 AM (Auto)</option>
                <option>18 Jun 2026, 14:30 PM (Manual)</option>
              </select>
            </div>
            <button 
              onClick={() => confirm('WARNING: You are about to overwrite the live database. Type "CONFIRM" to proceed.')}
              className="w-full py-3 bg-red-600 text-white font-black rounded-xl shadow-md hover:bg-red-700 transition-all"
            >
              Restore Selected Backup
            </button>
          </div>
        </div>
      </div>

      {/* Encryption Settings */}
      <div className="bg-brand-navy rounded-2xl shadow-neu-dark text-white p-8 relative overflow-hidden">
        <Key size={120} className="absolute -right-10 -bottom-10 text-white/5" />
        <h2 className="text-xl font-black mb-4 flex items-center gap-2"><Shield size={20}/> At-Rest Encryption</h2>
        <p className="text-white/80 font-semibold mb-6 max-w-2xl">
          Your data is currently encrypted at rest using AES-256 managed by Google Cloud KMS. To use a Customer Managed Encryption Key (CMEK), please enter your KMS key details below.
        </p>
        
        <div className="flex gap-4 relative z-10">
          <input type="text" placeholder="projects/my-project/locations/global/keyRings/my-ring/cryptoKeys/my-key" className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl outline-none focus:border-brand-purple font-mono text-sm placeholder-white/30" />
          <button className="px-6 py-3 bg-brand-purple text-white font-black rounded-xl shadow-md hover:bg-white hover:text-brand-purple transition-all">
            Update Key
          </button>
        </div>
      </div>
    </div>
  );
};

export default BackupRestore;
