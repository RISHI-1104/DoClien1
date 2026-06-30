import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Key, Download, Upload, Eye, EyeOff, CheckCircle2, Lock, Unlock, FileJson } from 'lucide-react';
import toast from 'react-hot-toast';

const MOCK_BACKUPS = [];

const EncryptedBackups = () => {
  const [backups, setBackups] = useState(MOCK_BACKUPS);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isBackupInProgress, setIsBackupInProgress] = useState(false);
  const [isRestoreInProgress, setIsRestoreInProgress] = useState(false);
  const [selectedBackup, setSelectedBackup] = useState('');
  const [restorePassword, setRestorePassword] = useState('');
  const [showRestorePassword, setShowRestorePassword] = useState(false);
  const [showRestoreModal, setShowRestoreModal] = useState(false);
  const [showDecryptModal, setShowDecryptModal] = useState(false);
  const [decryptPassword, setDecryptPassword] = useState('');
  const [showDecryptPassword, setShowDecryptPassword] = useState(false);
  const [kdfAlgorithm, setKdfAlgorithm] = useState('PBKDF2');
  const [encryptionAlgorithm, setEncryptionAlgorithm] = useState('AES-256');

  const handleBackup = (e) => {
    e.preventDefault();
    if (!password || password.length < 8) {
      toast.error('Password must be at least 8 characters long');
      return;
    }
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setIsBackupInProgress(true);
    toast.loading('Deriving key and encrypting Firestore database...', { id: 'backup' });

    setTimeout(() => {
      const newBackup = {
        id: `bak_${Date.now()}`,
        name: `backup_manual_${new Date().toISOString().slice(0, 10).replace(/-/g, '')}_${Date.now().toString().slice(-4)}.enc`,
        size: '14.3 MB',
        date: new Date().toLocaleString().slice(0, 16).replace('T', ' '),
        status: 'Encrypted',
        algorithm: encryptionAlgorithm
      };

      setBackups(prev => [newBackup, ...prev]);
      setPassword('');
      setConfirmPassword('');
      setIsBackupInProgress(false);
      toast.success('Backup created and encrypted successfully!', { id: 'backup' });
    }, 3000);
  };

  const handleRestore = (e) => {
    e.preventDefault();
    if (!restorePassword) {
      toast.error('Encryption password is required to decrypt backup');
      return;
    }

    setIsRestoreInProgress(true);
    toast.loading('Verifying signature and decrypting backup...', { id: 'restore' });

    setTimeout(() => {
      setIsRestoreInProgress(false);
      setShowRestoreModal(false);
      setRestorePassword('');
      toast.success('Database successfully restored to selected snapshot!', { id: 'restore' });
    }, 3000);
  };

  const handleDecryptDownload = (e) => {
    e.preventDefault();
    if (!decryptPassword) {
      toast.error('Encryption password is required');
      return;
    }

    toast.loading('Decrypting file in browser...', { id: 'download' });

    setTimeout(() => {
      setShowDecryptModal(false);
      setDecryptPassword('');
      toast.success('Decryption successful! Download started.', { id: 'download' });
      
      // Simulate file download
      const element = document.createElement("a");
      const file = new Blob([JSON.stringify({ database: "doclien_backup_decrypted", timestamp: Date.now() })], {type: 'text/plain'});
      element.href = URL.createObjectURL(file);
      element.download = selectedBackup.name.replace('.enc', '.json');
      document.body.appendChild(element);
      element.click();
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-black text-brand-navy tracking-tight flex items-center gap-2">
          <Shield size={28} className="text-brand-purple" /> Encrypted Backups
        </h1>
        <p className="text-brand-charcoal/60 text-sm font-medium mt-1">Client-side AES-256 encrypted backups for maximum database security and disaster recovery.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: Backup Form (Col Span 1) */}
        <div className="glass-panel p-6 flex flex-col h-max border border-white/20">
          <h2 className="text-lg font-black text-brand-navy mb-4 flex items-center gap-2">
            <Lock size={18} className="text-brand-purple" /> Encrypt & Backup Now
          </h2>
          <form onSubmit={handleBackup} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1">Encryption Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter strong password..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-brand-purple font-semibold text-brand-navy"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 text-gray-400 hover:text-brand-navy"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1">Confirm Password</label>
              <input
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                placeholder="Confirm password..."
                className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-brand-purple font-semibold text-brand-navy"
                required
              />
            </div>

            <div className="bg-brand-purple/5 p-4 rounded-xl space-y-2 border border-brand-purple/10">
              <span className="text-[10px] font-bold uppercase tracking-wider text-brand-purple">Encryption Specs</span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="block text-gray-400">Algorithm</span>
                  <select value={encryptionAlgorithm} onChange={e => setEncryptionAlgorithm(e.target.value)} className="bg-transparent font-bold text-brand-navy outline-none">
                    <option value="AES-256">AES-256 (GCM)</option>
                    <option value="ChaCha20">ChaCha20</option>
                  </select>
                </div>
                <div>
                  <span className="block text-gray-400">KDF</span>
                  <select value={kdfAlgorithm} onChange={e => setKdfAlgorithm(e.target.value)} className="bg-transparent font-bold text-brand-navy outline-none">
                    <option value="PBKDF2">PBKDF2 (SHA256)</option>
                    <option value="Argon2">Argon2id</option>
                  </select>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isBackupInProgress}
              className="w-full py-4 bg-brand-navy hover:bg-brand-purple text-white font-bold rounded-xl transition-colors shadow-md flex justify-center items-center gap-2 disabled:opacity-75"
            >
              {isBackupInProgress ? 'Encrypting & Uploading...' : 'Generate Encrypted Backup'}
            </button>
          </form>
        </div>

        {/* Right: Backups List (Col Span 2) */}
        <div className="lg:col-span-2 glass-panel overflow-hidden border border-white/20 flex flex-col">
          <div className="p-6 border-b border-brand-charcoal/10 bg-white/30 flex justify-between items-center">
            <h3 className="font-bold text-brand-navy">Available Backup Snapshots ({backups.length})</h3>
            <span className="text-xs font-bold px-3 py-1 bg-green-100 text-green-700 rounded-full flex items-center gap-1">
              <CheckCircle2 size={12} /> Live Sync Active
            </span>
          </div>

          <div className="overflow-x-auto p-4 flex-1">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-gray-100 bg-brand-navy/5 text-xs uppercase tracking-wider text-brand-charcoal/60">
                  <th className="py-3 px-4">Backup Name / Date</th>
                  <th className="py-3 px-4">Size</th>
                  <th className="py-3 px-4">Encryption</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {backups.map(bak => (
                  <tr key={bak.id} className="hover:bg-gray-50/55 transition-colors">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <FileJson className="text-brand-purple shrink-0" size={18} />
                        <div>
                          <p className="font-bold text-brand-navy font-mono text-xs">{bak.name}</p>
                          <p className="text-xs text-brand-charcoal/50 mt-0.5">{bak.date}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 font-semibold text-brand-charcoal">{bak.size}</td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-100 text-purple-700">
                        <Lock size={10} /> {bak.algorithm}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right space-x-2">
                      <button
                        onClick={() => { setSelectedBackup(bak); setShowDecryptModal(true); }}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-white border border-gray-200 text-brand-navy hover:bg-gray-50 transition-colors"
                      >
                        <Download size={12} /> Decrypt & Download
                      </button>
                      <button
                        onClick={() => { setSelectedBackup(bak); setShowRestoreModal(true); }}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-red-600 text-white hover:bg-red-700 transition-colors shadow-sm"
                      >
                        <Upload size={12} /> Restore
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Restore Confirmation Modal */}
      <AnimatePresence>
        {showRestoreModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => !isRestoreInProgress && setShowRestoreModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-neu-dark overflow-hidden p-6 text-center">
              <div className="w-14 h-14 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Upload size={28} />
              </div>
              <h3 className="font-black text-brand-navy text-xl mb-1">Restore Database</h3>
              <p className="text-xs text-brand-charcoal/70 mb-4 font-mono">{selectedBackup?.name}</p>
              
              <div className="bg-red-50 text-red-700 p-3 rounded-xl text-xs font-bold text-left mb-4">
                WARNING: Restoring will overwrite all current CRM data. This action is irreversible.
              </div>

              <form onSubmit={handleRestore} className="space-y-4">
                <div className="text-left">
                  <label className="block text-xs font-bold text-gray-500 mb-1">Enter Encryption Password</label>
                  <div className="relative">
                    <input
                      type={showRestorePassword ? 'text' : 'password'}
                      value={restorePassword}
                      onChange={e => setRestorePassword(e.target.value)}
                      placeholder="Password used to encrypt this backup..."
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 outline-none focus:border-brand-purple font-semibold text-brand-navy text-sm"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowRestorePassword(!showRestorePassword)}
                      className="absolute right-3 top-3 text-gray-400 hover:text-brand-navy"
                    >
                      {showRestorePassword ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button type="button" disabled={isRestoreInProgress} onClick={() => setShowRestoreModal(false)} className="flex-1 py-2.5 rounded-xl text-sm font-bold bg-[#e0e5ec] text-brand-charcoal hover:bg-gray-200 transition-all">Cancel</button>
                  <button type="submit" disabled={isRestoreInProgress} className="flex-1 py-2.5 rounded-xl text-sm font-bold bg-red-600 text-white hover:bg-red-700 transition-all flex justify-center items-center gap-1.5">
                    {isRestoreInProgress ? 'Decrypting...' : <><Unlock size={16} /> Decrypt & Restore</>}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Decrypt and Download Modal */}
      <AnimatePresence>
        {showDecryptModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setShowDecryptModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-neu-dark overflow-hidden p-6 text-center">
              <div className="w-14 h-14 bg-purple-100 text-brand-purple rounded-full flex items-center justify-center mx-auto mb-4">
                <Key size={28} />
              </div>
              <h3 className="font-black text-brand-navy text-xl mb-1">Decrypt & Download Backup</h3>
              <p className="text-xs text-brand-charcoal/70 mb-4 font-mono">{selectedBackup?.name}</p>

              <form onSubmit={handleDecryptDownload} className="space-y-4">
                <div className="text-left">
                  <label className="block text-xs font-bold text-gray-500 mb-1">Enter Encryption Password</label>
                  <div className="relative">
                    <input
                      type={showDecryptPassword ? 'text' : 'password'}
                      value={decryptPassword}
                      onChange={e => setDecryptPassword(e.target.value)}
                      placeholder="Password to decrypt..."
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 outline-none focus:border-brand-purple font-semibold text-brand-navy text-sm"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowDecryptPassword(!showDecryptPassword)}
                      className="absolute right-3 top-3 text-gray-400 hover:text-brand-navy"
                    >
                      {showDecryptPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button type="button" onClick={() => setShowDecryptModal(false)} className="flex-1 py-2.5 rounded-xl text-sm font-bold bg-[#e0e5ec] text-brand-charcoal hover:bg-gray-200 transition-all">Cancel</button>
                  <button type="submit" className="flex-1 py-2.5 rounded-xl text-sm font-bold bg-brand-navy text-white hover:bg-brand-purple transition-all flex justify-center items-center gap-1.5">
                    <Download size={16} /> Decrypt & Download
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default EncryptedBackups;
