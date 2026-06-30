import React, { useState } from 'react';
import { Zap, Play, CheckCircle, ArrowDown, Plus, Filter, MessageSquare, Mail, Bell, Settings2, Trash2, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

const TRIGGERS = ['New Lead Created', 'Invoice Paid', 'Invoice Overdue', 'Deal Stage Changed', 'New Customer Added', 'Stock Falls Below Reorder Point', 'Scheduled Time'];
const OPERATORS = ['is', 'is not', 'greater than', 'less than', 'contains'];
const ACTIONS = [
  { name: 'Send Email', icon: <Mail size={16}/> },
  { name: 'Send SMS', icon: <MessageSquare size={16}/> },
  { name: 'Create In-App Notification', icon: <Bell size={16}/> },
  { name: 'Create Task', icon: <CheckCircle size={16}/> },
];

const AutomationBuilder = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('Untitled Workflow');
  const [trigger, setTrigger] = useState(TRIGGERS[0]);
  const [conditions, setConditions] = useState([{ field: 'Customer Type', operator: 'is', value: 'VIP', logic: 'AND' }]);
  const [actions, setActions] = useState([ACTIONS[0]]);

  const addCondition = () => {
    setConditions([...conditions, { field: 'Amount', operator: 'greater than', value: '1000', logic: 'AND' }]);
  };

  const removeCondition = (index) => {
    setConditions(conditions.filter((_, i) => i !== index));
  };

  const addAction = () => {
    setActions([...actions, ACTIONS[1]]);
  };

  const handleSave = () => {
    toast.success('Workflow saved and activated!');
    setTimeout(() => navigate('/app/automation/rules'), 1500);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-gray-200 sticky top-4 z-20">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/app/automation/rules')} className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
            <ArrowLeft size={20} className="text-gray-600"/>
          </button>
          <div>
            <div className="flex items-center gap-2">
              <Zap size={16} className="text-brand-purple"/>
              <input 
                type="text" 
                value={name} 
                onChange={e => setName(e.target.value)}
                className="text-xl font-black text-brand-navy outline-none bg-transparent border-b border-transparent focus:border-brand-purple w-64"
              />
            </div>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-2 font-bold text-gray-500 hover:bg-gray-100 rounded-lg transition-colors">Test Flow</button>
          <button onClick={handleSave} className="px-6 py-2 bg-green-500 text-white rounded-lg shadow-md font-bold hover:bg-green-600 transition-all flex items-center gap-2">
            <CheckCircle size={16} /> Save & Activate
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-8">
        {/* Visual Flow Representation */}
        <div className="flex flex-col items-center">
          
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-80 bg-white border-2 border-brand-purple rounded-2xl p-6 shadow-neu-light text-center relative z-10">
            <div className="w-12 h-12 bg-brand-purple/10 text-brand-purple rounded-full flex items-center justify-center mx-auto mb-4">
              <Play size={24} />
            </div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">When this happens</p>
            <h3 className="font-black text-brand-navy text-lg leading-tight">{trigger}</h3>
          </motion.div>

          <ArrowDown size={32} className="text-gray-300 my-2" />

          {conditions.length > 0 && (
            <>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="w-80 bg-white border-2 border-orange-400 rounded-2xl p-6 shadow-neu-light text-center relative z-10">
                <div className="w-10 h-10 bg-orange-50 text-orange-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Filter size={20} />
                </div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">And conditions match</p>
                <div className="space-y-2">
                  {conditions.map((c, i) => (
                    <div key={i} className="text-xs font-bold text-gray-600 bg-gray-50 p-2 rounded border border-gray-100">
                      {i > 0 && <span className="text-orange-500 mr-1">{c.logic}</span>}
                      {c.field} <span className="italic font-normal">{c.operator}</span> "{c.value}"
                    </div>
                  ))}
                </div>
              </motion.div>
              <ArrowDown size={32} className="text-gray-300 my-2" />
            </>
          )}

          <div className="space-y-4 relative w-80">
            {actions.map((action, idx) => (
              <React.Fragment key={idx}>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + (idx * 0.1) }} className="w-full bg-brand-navy border-2 border-brand-navy rounded-2xl p-6 shadow-neu-dark text-center relative z-10">
                  <div className="w-10 h-10 bg-white/10 text-white rounded-full flex items-center justify-center mx-auto mb-3">
                    {action.icon}
                  </div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Then do this</p>
                  <h3 className="font-black text-white text-lg leading-tight">{action.name}</h3>
                </motion.div>
                {idx < actions.length - 1 && <div className="flex justify-center"><ArrowDown size={24} className="text-gray-300 my-1" /></div>}
              </React.Fragment>
            ))}
            <button onClick={addAction} className="w-full py-3 border-2 border-dashed border-gray-300 rounded-xl text-gray-400 font-bold hover:border-brand-purple hover:text-brand-purple hover:bg-brand-purple/5 transition-all flex justify-center items-center gap-2">
              <Plus size={16}/> Add another action
            </button>
          </div>

        </div>

        {/* Configuration Panel */}
        <div className="space-y-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
            <h3 className="font-black text-brand-navy mb-4 flex items-center gap-2"><Play size={18} className="text-brand-purple"/> 1. Trigger Setup</h3>
            <label className="block text-xs font-bold text-gray-500 mb-2">Select Event Trigger</label>
            <select value={trigger} onChange={e => setTrigger(e.target.value)} className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 font-semibold focus:border-brand-purple outline-none">
              {TRIGGERS.map(t => <option key={t}>{t}</option>)}
            </select>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-black text-brand-navy flex items-center gap-2"><Filter size={18} className="text-orange-500"/> 2. Conditions <span className="text-xs font-normal text-gray-400">(Optional)</span></h3>
            </div>
            
            <div className="space-y-3">
              {conditions.map((cond, idx) => (
                <div key={idx} className="flex gap-2 items-center bg-gray-50 p-3 rounded-xl border border-gray-100">
                  {idx > 0 && (
                    <select value={cond.logic} onChange={e => {
                      const newConds = [...conditions];
                      newConds[idx].logic = e.target.value;
                      setConditions(newConds);
                    }} className="px-2 py-1.5 border border-gray-200 rounded-lg text-xs font-bold text-orange-500 outline-none w-20 shrink-0">
                      <option>AND</option>
                      <option>OR</option>
                    </select>
                  )}
                  <input type="text" placeholder="Field" value={cond.field} onChange={e => {
                      const newConds = [...conditions];
                      newConds[idx].field = e.target.value;
                      setConditions(newConds);
                    }} className="flex-1 px-3 py-1.5 border border-gray-200 rounded-lg text-sm font-semibold outline-none focus:border-orange-400 min-w-0" />
                  <select value={cond.operator} onChange={e => {
                      const newConds = [...conditions];
                      newConds[idx].operator = e.target.value;
                      setConditions(newConds);
                    }} className="w-28 shrink-0 px-2 py-1.5 border border-gray-200 rounded-lg text-xs font-semibold outline-none focus:border-orange-400">
                    {OPERATORS.map(op => <option key={op}>{op}</option>)}
                  </select>
                  <input type="text" placeholder="Value" value={cond.value} onChange={e => {
                      const newConds = [...conditions];
                      newConds[idx].value = e.target.value;
                      setConditions(newConds);
                    }} className="flex-1 px-3 py-1.5 border border-gray-200 rounded-lg text-sm font-semibold outline-none focus:border-orange-400 min-w-0" />
                  <button onClick={() => removeCondition(idx)} className="p-1.5 text-gray-400 hover:text-red-500 rounded"><Trash2 size={16}/></button>
                </div>
              ))}
              <button onClick={addCondition} className="text-sm font-bold text-orange-500 flex items-center gap-1 hover:underline mt-2">
                <Plus size={14}/> Add Condition
              </button>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
            <h3 className="font-black text-brand-navy mb-4 flex items-center gap-2"><Settings2 size={18} className="text-blue-500"/> 3. Actions Config</h3>
            <div className="space-y-4">
              {actions.map((action, idx) => (
                <div key={idx} className="bg-blue-50/30 p-4 rounded-xl border border-blue-100">
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="font-bold text-brand-navy flex items-center gap-2 text-sm">{action.icon} {action.name}</h4>
                    {idx > 0 && (
                      <button onClick={() => setActions(actions.filter((_, i) => i !== idx))} className="text-gray-400 hover:text-red-500 text-xs font-bold">Remove</button>
                    )}
                  </div>
                  {action.name === 'Send Email' && (
                    <div className="space-y-2">
                      <select className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none bg-white font-semibold">
                        <option>Select Template...</option>
                        <option>Welcome Series 1</option>
                        <option>Invoice Overdue Soft</option>
                      </select>
                    </div>
                  )}
                  {action.name === 'Create Task' && (
                    <div className="space-y-2">
                      <input type="text" placeholder="Task Title" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none font-semibold" />
                      <select className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none bg-white font-semibold">
                        <option>Assign to Account Manager</option>
                        <option>Assign to Sales Rep</option>
                      </select>
                    </div>
                  )}
                  {(action.name === 'Send SMS' || action.name === 'Create In-App Notification') && (
                    <div className="space-y-2">
                      <textarea placeholder="Message content..." rows="2" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none resize-none font-semibold" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AutomationBuilder;
