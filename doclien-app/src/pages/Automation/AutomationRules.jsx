import React, { useState } from 'react';
import { Zap, Play, Pause, Plus, Settings, Copy, Clock, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MOCK_RULES = [];

const TEMPLATES = [
  { name: 'Re-engage Inactive', trigger: 'No purchase in 30 days', action: 'Send Campaign' },
  { name: 'Birthday Offer', trigger: 'Customer Birthday', action: 'Send Email + Promo Code' },
];

const AutomationRules = () => {
  const [rules, setRules] = useState(MOCK_RULES);
  const navigate = useNavigate();

  const toggleStatus = (id) => {
    setRules(rules.map(r => {
      if (r.id === id) {
        return { ...r, status: r.status === 'Active' ? 'Paused' : 'Active' };
      }
      return r;
    }));
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><Zap className="text-brand-purple" /> Automation Rules</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Automate repetitive tasks, notifications, and customer engagement.</p>
        </div>
        <button 
          onClick={() => navigate('/app/automation/builder')}
          className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all"
        >
          <Plus size={16} /> Create Automation
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
            <h3 className="font-bold text-brand-navy">Your Workflows ({rules.length})</h3>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
              <input type="text" placeholder="Search rules..." className="w-full pl-8 pr-4 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none focus:border-brand-purple"/>
            </div>
          </div>

          <div className="space-y-4">
            {rules.map(rule => (
              <div key={rule.id} className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm hover:shadow-md transition-shadow flex items-center gap-6 relative overflow-hidden">
                <div className={`absolute top-0 left-0 w-1 h-full ${rule.status === 'Active' ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h4 className="font-black text-brand-navy text-lg">{rule.name}</h4>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${rule.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                      {rule.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-gray-600">
                    <span className="bg-gray-100 px-2 py-1 rounded border border-gray-200">{rule.trigger}</span>
                    <span className="text-brand-purple font-black">→</span>
                    <span className="bg-brand-purple/5 px-2 py-1 rounded border border-brand-purple/20 text-brand-purple">{rule.action}</span>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Executions</p>
                  <p className="text-2xl font-black text-brand-navy">{rule.count}</p>
                </div>

                <div className="w-px h-12 bg-gray-200 mx-2"></div>

                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => toggleStatus(rule.id)}
                    className={`p-2 rounded-lg transition-colors ${rule.status === 'Active' ? 'text-gray-400 hover:text-orange-500 hover:bg-orange-50' : 'text-green-500 hover:bg-green-50'}`}
                    title={rule.status === 'Active' ? 'Pause Rule' : 'Activate Rule'}
                  >
                    {rule.status === 'Active' ? <Pause size={20}/> : <Play size={20}/>}
                  </button>
                  <button className="p-2 text-gray-400 hover:text-brand-purple hover:bg-brand-purple/10 rounded-lg transition-colors" title="Edit Rule">
                    <Settings size={20}/>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-panel p-6 shadow-neu-light bg-gradient-to-br from-brand-purple/5 to-white border border-brand-purple/20">
            <h3 className="font-black text-brand-navy mb-4 flex items-center gap-2"><Copy size={16} className="text-brand-purple"/> Templates</h3>
            <p className="text-sm text-gray-600 font-semibold mb-6">Start quickly with pre-built automation templates used by top businesses.</p>
            
            <div className="space-y-4">
              {TEMPLATES.map((temp, i) => (
                <div key={i} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:border-brand-purple/30 cursor-pointer transition-colors group">
                  <h4 className="font-bold text-brand-navy text-sm mb-2 group-hover:text-brand-purple">{temp.name}</h4>
                  <div className="text-[10px] font-bold text-gray-500 space-y-1">
                    <p>Trigger: {temp.trigger}</p>
                    <p>Action: {temp.action}</p>
                  </div>
                  <button className="mt-3 w-full py-1.5 bg-brand-purple/10 text-brand-purple rounded font-bold text-xs hover:bg-brand-purple hover:text-white transition-colors">
                    Use Template
                  </button>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-brand-navy p-6 rounded-2xl text-white shadow-md relative overflow-hidden">
            <Zap size={64} className="absolute -right-4 -bottom-4 text-white/10" />
            <h3 className="font-black text-lg mb-2">Pro Tip</h3>
            <p className="text-sm text-white/80 font-semibold relative z-10">
              Combine multiple conditions (AND/OR) to create highly targeted automations without spamming your customers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AutomationRules;
