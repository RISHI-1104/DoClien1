import React, { useState } from 'react';
import { Shield, ShieldAlert, Check, X, Plus, Save } from 'lucide-react';
import toast from 'react-hot-toast';

const FEATURES = ['Dashboard', 'Billing', 'Customers', 'Products', 'Credit', 'Invoices', 'Finance', 'Reports', 'Marketing', 'Communication', 'Team', 'Settings', 'Automation'];
const PERMISSIONS = ['View', 'Create', 'Edit', 'Delete'];

const RoleCustomizer = () => {
  const [activeRole, setActiveRole] = useState('Manager');
  
  const handleSave = () => {
    toast.success(`Permissions updated for ${activeRole}`);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><ShieldAlert className="text-brand-purple" /> Role Customizer</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Granular permission matrix for custom roles.</p>
        </div>
        <button onClick={handleSave} className="flex items-center gap-2 px-6 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all">
          <Save size={16} /> Save Changes
        </button>
      </div>

      <div className="flex gap-6">
        <div className="w-64 space-y-2">
          <button className="w-full text-left p-4 rounded-xl font-bold bg-white border border-gray-200 text-gray-500 hover:border-brand-purple hover:text-brand-purple transition-all flex items-center gap-2 shadow-sm">
            <Plus size={16}/> Create New Role
          </button>
          
          <div className="bg-white rounded-xl shadow-neu-light border border-gray-200 overflow-hidden">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-4 pt-4 pb-2">Existing Roles</p>
            {['Owner', 'Manager', 'Staff'].map(role => (
              <button 
                key={role}
                onClick={() => setActiveRole(role)}
                className={`w-full text-left p-4 font-bold border-l-4 transition-all ${
                  activeRole === role 
                    ? 'border-brand-purple bg-brand-purple/5 text-brand-purple' 
                    : 'border-transparent text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Shield size={16} className="inline mr-2 opacity-70"/> {role}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 bg-white rounded-2xl shadow-neu-light border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
            <div>
              <h2 className="text-xl font-black text-brand-navy">{activeRole} Permissions</h2>
              <p className="text-sm text-gray-500 font-semibold">{activeRole === 'Owner' ? 'Owner has full access and cannot be modified.' : 'Toggle permissions below.'}</p>
            </div>
            {activeRole === 'Owner' && <span className="bg-red-100 text-red-700 px-3 py-1 rounded text-xs font-bold uppercase">Locked</span>}
          </div>

          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-200 text-xs uppercase tracking-widest text-gray-500 font-bold bg-white">
                <th className="p-4 pl-6">Feature Module</th>
                {PERMISSIONS.map(p => <th key={p} className="p-4 text-center">{p}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {FEATURES.map(feature => (
                <tr key={feature} className="hover:bg-gray-50 transition-colors group">
                  <td className="p-4 pl-6 font-bold text-brand-navy">{feature}</td>
                  {PERMISSIONS.map(perm => {
                    // Mock logic for demo
                    const isChecked = activeRole === 'Owner' || (activeRole === 'Manager' && perm !== 'Delete') || (activeRole === 'Staff' && perm === 'View');
                    return (
                      <td key={perm} className="p-4 text-center">
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" checked={isChecked} disabled={activeRole === 'Owner'} readOnly />
                          <div className={`w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all ${isChecked ? 'peer-checked:bg-brand-purple' : ''} ${activeRole === 'Owner' ? 'opacity-50 cursor-not-allowed' : ''}`}></div>
                        </label>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default RoleCustomizer;
