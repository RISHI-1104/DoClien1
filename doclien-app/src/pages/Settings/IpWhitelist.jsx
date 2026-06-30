import React, { useState } from 'react';
import { Shield, Plus, Trash2, ShieldCheck, AlertTriangle } from 'lucide-react';
import toast from 'react-hot-toast';

const MOCK_IPS = [];

const IpWhitelist = () => {
  const [ips, setIps] = useState(MOCK_IPS);
  const [isStrict, setIsStrict] = useState(false);
  const [newIp, setNewIp] = useState('');
  const [newLabel, setNewLabel] = useState('');

  const addIp = (e) => {
    e.preventDefault();
    if (!newIp) return;
    const ipObj = { id: Date.now(), ip: newIp, label: newLabel || 'Unknown', addedBy: 'Current User', date: new Date().toISOString().split('T')[0] };
    setIps([...ips, ipObj]);
    setNewIp('');
    setNewLabel('');
    toast.success('IP address added to whitelist.');
  };

  const removeIp = (id) => {
    setIps(ips.filter(ip => ip.id !== id));
    toast.success('IP address removed.');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 relative">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><Shield className="text-brand-purple" /> IP Whitelisting</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Restrict CRM access to trusted networks and offices.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isStrict ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500'}`}>
            {isStrict ? <ShieldCheck size={24}/> : <AlertTriangle size={24}/>}
          </div>
          <div>
            <h3 className="font-black text-brand-navy text-lg">Strict Access Mode</h3>
            <p className="text-sm font-semibold text-gray-500">
              {isStrict ? 'Only whitelisted IP addresses can log in. Unknown IPs will be blocked immediately.' : 'Anyone with valid credentials can log in from any IP.'}
            </p>
          </div>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input type="checkbox" className="sr-only peer" checked={isStrict} onChange={() => {
            setIsStrict(!isStrict);
            toast.success(isStrict ? 'Strict mode disabled.' : 'Strict mode enabled. Only whitelisted IPs can access.');
          }} />
          <div className={`w-14 h-7 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all ${isStrict ? 'peer-checked:bg-green-500' : ''}`}></div>
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 glass-panel shadow-neu-light overflow-hidden">
          <div className="p-4 border-b border-gray-200 bg-gray-50">
            <h3 className="font-bold text-brand-navy">Whitelisted Networks ({ips.length})</h3>
          </div>
          
          <table className="w-full text-left bg-white">
            <thead>
              <tr className="border-b border-gray-100 text-[10px] uppercase tracking-widest text-gray-500 font-bold">
                <th className="p-4 pl-6">IP Address / CIDR</th>
                <th className="p-4">Label</th>
                <th className="p-4">Added Details</th>
                <th className="p-4 pr-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {ips.map(ip => (
                <tr key={ip.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 pl-6 font-mono font-bold text-brand-navy">{ip.ip}</td>
                  <td className="p-4 font-semibold text-gray-700">{ip.label}</td>
                  <td className="p-4">
                    <p className="text-xs font-bold text-gray-600">{ip.addedBy}</p>
                    <p className="text-[10px] font-bold text-gray-400">{ip.date}</p>
                  </td>
                  <td className="p-4 pr-6 text-right">
                    <button onClick={() => removeIp(ip.id)} className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors" title="Remove IP">
                      <Trash2 size={16}/>
                    </button>
                  </td>
                </tr>
              ))}
              {ips.length === 0 && (
                <tr>
                  <td colSpan="4" className="p-8 text-center text-gray-500 font-semibold">No IPs whitelisted. Strict mode will block everyone.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div>
          <form onSubmit={addIp} className="glass-panel p-6 shadow-neu-light h-fit bg-white border border-brand-purple/20">
            <h3 className="font-bold text-brand-navy mb-4 flex items-center gap-2"><Plus size={16} className="text-brand-purple"/> Add New IP</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">IP Address or CIDR Range</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. 192.168.1.1" 
                  value={newIp}
                  onChange={e => setNewIp(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm font-mono outline-none focus:border-brand-purple" 
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Description Label</label>
                <input 
                  type="text" 
                  placeholder="e.g. Branch Office" 
                  value={newLabel}
                  onChange={e => setNewLabel(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm font-semibold outline-none focus:border-brand-purple" 
                />
              </div>
              <div className="bg-blue-50 text-blue-800 text-[10px] font-bold p-3 rounded-lg border border-blue-100">
                Current IP: 103.45.21.11 <br/>
                Add your current IP to avoid locking yourself out.
              </div>
              <button type="submit" className="w-full py-2 bg-brand-navy text-white rounded-lg shadow font-bold hover:bg-brand-purple transition-colors">
                Whitelist IP
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default IpWhitelist;
