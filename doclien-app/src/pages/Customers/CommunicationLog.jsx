import React, { useState } from 'react';
import { MessageSquare, Mail, Phone, Calendar, Send, Filter, CheckCircle2, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

const MOCK_LOGS = [];

const CommunicationLog = () => {
  const [logs, setLogs] = useState(MOCK_LOGS);
  const [filterCustomer, setFilterCustomer] = useState('');
  const [filterType, setFilterType] = useState('All');
  
  // New Message State
  const [newMessage, setNewMessage] = useState({ type: 'Email', customer: '', subject: '', content: '' });

  const filteredLogs = logs.filter(log => {
    const matchCustomer = log.customer.toLowerCase().includes(filterCustomer.toLowerCase());
    const matchType = filterType === 'All' || log.type === filterType;
    return matchCustomer && matchType;
  });

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.customer || !newMessage.content) return toast.error('Please fill required fields');
    
    const newLog = {
      id: `l${Date.now()}`,
      ...newMessage,
      status: 'Sending...',
      date: new Date().toLocaleString(),
      subject: newMessage.type === 'SMS' ? 'SMS Message' : newMessage.subject
    };
    
    setLogs([newLog, ...logs]);
    toast.success('Message queued for delivery!');
    setNewMessage({ type: 'Email', customer: '', subject: '', content: '' });

    // Simulate delivery
    setTimeout(() => {
      setLogs(prev => prev.map(l => l.id === newLog.id ? { ...l, status: 'Sent' } : l));
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><MessageSquare className="text-brand-purple" /> Communication Log</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Unified timeline of all emails and SMS sent to customers.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Col: Filters & Timeline */}
        <div className="lg:col-span-2 glass-panel shadow-neu-light flex flex-col min-h-[600px]">
          {/* Filters */}
          <div className="p-4 border-b border-brand-charcoal/10 bg-white/40 flex gap-4">
            <input 
              type="text" 
              value={filterCustomer}
              onChange={e => setFilterCustomer(e.target.value)}
              placeholder="Filter by customer name..."
              className="flex-1 px-4 py-2 rounded-lg border border-gray-200 outline-none focus:border-brand-purple text-sm"
            />
            <select value={filterType} onChange={e => setFilterType(e.target.value)} className="px-4 py-2 rounded-lg border border-gray-200 outline-none bg-white text-sm">
              <option value="All">All Types</option>
              <option value="Email">Email</option>
              <option value="SMS">SMS</option>
            </select>
          </div>

          {/* Timeline */}
          <div className="flex-1 overflow-y-auto p-6">
            {filteredLogs.length === 0 ? (
              <div className="text-center py-10 text-gray-400">No logs found matching filters.</div>
            ) : (
              <div className="relative border-l-2 border-brand-charcoal/10 ml-3 space-y-8">
                {filteredLogs.map(log => (
                  <div key={log.id} className="relative pl-6">
                    <div className={`absolute -left-[11px] top-1 w-5 h-5 rounded-full border-2 border-white shadow-sm flex items-center justify-center ${log.type === 'Email' ? 'bg-blue-500' : 'bg-green-500'}`}>
                      {log.type === 'Email' ? <Mail size={10} className="text-white"/> : <Phone size={10} className="text-white"/>}
                    </div>
                    <div className="bg-white/60 p-4 rounded-xl border border-white shadow-sm hover:shadow-neu-light transition-all">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-bold text-brand-navy">{log.customer}</span>
                            <span className="text-xs text-gray-500 flex items-center gap-1"><Calendar size={12}/> {log.date}</span>
                          </div>
                          {log.type === 'Email' && <h4 className="text-sm font-semibold text-brand-charcoal">{log.subject}</h4>}
                        </div>
                        <span className={`text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1 ${
                          log.status === 'Opened' ? 'bg-purple-100 text-purple-700' :
                          log.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                          log.status === 'Sending...' ? 'bg-yellow-100 text-yellow-700 animate-pulse' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {log.status === 'Sending...' ? <Clock size={10}/> : <CheckCircle2 size={10}/>} {log.status}
                        </span>
                      </div>
                      <p className="text-sm text-brand-charcoal/80 bg-gray-50 p-3 rounded-lg border border-gray-100 italic">
                        "{log.content}"
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Col: Send Message Form */}
        <div className="glass-panel p-6 shadow-neu-light h-max sticky top-6">
          <h3 className="font-bold text-brand-navy mb-4 border-b border-brand-charcoal/10 pb-2">Quick Compose</h3>
          
          <form onSubmit={handleSendMessage} className="space-y-4">
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button type="button" onClick={() => setNewMessage({...newMessage, type: 'Email'})} className={`flex-1 py-1.5 text-sm font-bold rounded-md flex justify-center items-center gap-1 ${newMessage.type === 'Email' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-brand-navy'}`}><Mail size={14}/> Email</button>
              <button type="button" onClick={() => setNewMessage({...newMessage, type: 'SMS'})} className={`flex-1 py-1.5 text-sm font-bold rounded-md flex justify-center items-center gap-1 ${newMessage.type === 'SMS' ? 'bg-white shadow-sm text-green-600' : 'text-gray-500 hover:text-brand-navy'}`}><Phone size={14}/> SMS</button>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1">Customer</label>
              <input required type="text" value={newMessage.customer} onChange={e => setNewMessage({...newMessage, customer: e.target.value})} placeholder="e.g. Rahul Sharma" className="w-full px-3 py-2 border rounded-lg text-sm bg-white" />
            </div>

            {newMessage.type === 'Email' && (
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Subject</label>
                <input required type="text" value={newMessage.subject} onChange={e => setNewMessage({...newMessage, subject: e.target.value})} placeholder="Email subject..." className="w-full px-3 py-2 border rounded-lg text-sm bg-white" />
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1">Message Content</label>
              <textarea required rows="4" value={newMessage.content} onChange={e => setNewMessage({...newMessage, content: e.target.value})} placeholder="Type your message here..." className="w-full px-3 py-2 border rounded-lg text-sm bg-white outline-none focus:border-brand-purple" />
            </div>

            <button type="submit" className="w-full py-3 bg-brand-navy text-white font-bold rounded-xl hover:bg-brand-purple transition-all flex justify-center items-center gap-2 shadow-md">
              <Send size={16} /> Send {newMessage.type}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default CommunicationLog;
