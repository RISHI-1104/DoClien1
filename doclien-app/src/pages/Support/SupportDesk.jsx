import React, { useState } from 'react';
import { LifeBuoy, Plus, Clock, MessageCircle, AlertCircle, AlertTriangle, AlertOctagon, Info, X, Send, Paperclip } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MOCK_TICKETS = [];

const priorityConfig = {
  Critical: { color: 'red', icon: <AlertOctagon size={16} /> },
  High: { color: 'orange', icon: <AlertTriangle size={16} /> },
  Medium: { color: 'blue', icon: <AlertCircle size={16} /> },
  Low: { color: 'gray', icon: <Info size={16} /> },
};

const SupportDesk = () => {
  const [tickets] = useState(MOCK_TICKETS);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [reply, setReply] = useState('');

  const renderColumn = (priority) => {
    const colTickets = tickets.filter(t => t.priority === priority);
    const { color, icon } = priorityConfig[priority];
    
    return (
      <div className="flex flex-col bg-gray-50/50 rounded-2xl p-4 border border-gray-100 min-h-[500px]">
        <div className="flex items-center justify-between mb-4">
          <h3 className={`font-black flex items-center gap-2 text-${color}-600`}>
            {icon} {priority}
          </h3>
          <span className="bg-white shadow-sm px-2 py-0.5 rounded-full text-xs font-bold text-gray-500">
            {colTickets.length}
          </span>
        </div>
        
        <div className="space-y-3 flex-1 overflow-y-auto custom-scrollbar pr-1">
          {colTickets.map(ticket => (
            <div 
              key={ticket.id}
              onClick={() => setSelectedTicket(ticket)}
              className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-brand-purple/30 transition-all cursor-pointer group relative overflow-hidden"
            >
              <div className={`absolute top-0 left-0 w-1 h-full bg-${color}-500`}></div>
              
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-bold text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">{ticket.id}</span>
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded bg-${color}-50 text-${color}-600`}>{ticket.status}</span>
              </div>
              
              <h4 className="font-bold text-brand-navy text-sm leading-tight mb-1 group-hover:text-brand-purple transition-colors">{ticket.subject}</h4>
              <p className="text-xs text-gray-500 mb-4">{ticket.customer}</p>
              
              <div className="flex justify-between items-center pt-3 border-t border-gray-50">
                <div className="flex items-center gap-1 text-[10px] font-bold text-gray-400">
                  <Clock size={12}/> Age: {ticket.age}
                </div>
                {ticket.sla !== '--' && (
                  <div className={`text-[10px] font-bold flex items-center gap-1 ${ticket.priority === 'Critical' ? 'text-red-500 animate-pulse' : 'text-gray-500'}`}>
                    SLA: {ticket.sla}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><LifeBuoy className="text-brand-purple" /> Support Desk</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Manage customer tickets, SLAs, and support resolutions.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all">
            <Plus size={16} /> New Ticket
          </button>
        </div>
      </div>

      <div className="glass-panel p-6 shadow-neu-light overflow-x-auto">
        <div className="grid grid-cols-4 gap-6 min-w-[1000px]">
          {renderColumn('Critical')}
          {renderColumn('High')}
          {renderColumn('Medium')}
          {renderColumn('Low')}
        </div>
      </div>

      {/* Ticket Detail Slide-out */}
      <AnimatePresence>
        {selectedTicket && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-brand-navy/20 backdrop-blur-sm z-40"
              onClick={() => setSelectedTicket(null)}
            />
            <motion.div 
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[500px] bg-white shadow-[-10px_0_30px_rgba(0,0,0,0.1)] z-50 flex flex-col"
            >
              {/* Header */}
              <div className="p-6 border-b border-gray-100 flex justify-between items-start bg-[#f8f9fa]">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-bold text-gray-500 bg-gray-200 px-2 py-0.5 rounded">{selectedTicket.id}</span>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded bg-${priorityConfig[selectedTicket.priority].color}-100 text-${priorityConfig[selectedTicket.priority].color}-700`}>
                      {selectedTicket.priority}
                    </span>
                  </div>
                  <h2 className="text-xl font-black text-brand-navy leading-tight">{selectedTicket.subject}</h2>
                  <p className="text-sm font-semibold text-gray-500 mt-1">From: {selectedTicket.customer}</p>
                </div>
                <button onClick={() => setSelectedTicket(null)} className="p-2 bg-white rounded-full shadow-sm text-gray-400 hover:text-red-500 transition-colors">
                  <X size={16}/>
                </button>
              </div>

              {/* Thread */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/30">
                {/* Original Message */}
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-navy/10 text-brand-navy font-bold flex items-center justify-center shrink-0">
                    {selectedTicket.customer.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="bg-white p-4 rounded-2xl rounded-tl-sm shadow-sm border border-gray-100 text-sm">
                      <p>Hi Team,</p>
                      <br/>
                      <p>We are facing an issue regarding "{selectedTicket.subject.toLowerCase()}". Please look into this urgently as it is affecting our operations.</p>
                      <br/>
                      <p>Thanks,</p>
                      <p>{selectedTicket.customer}</p>
                    </div>
                    <span className="text-[10px] font-bold text-gray-400 mt-1 ml-1">{selectedTicket.age} ago</span>
                  </div>
                </div>

                {/* System Log */}
                <div className="flex justify-center">
                  <span className="text-[10px] font-bold text-gray-400 bg-gray-100 px-3 py-1 rounded-full flex items-center gap-1">
                    <Info size={10}/> Ticket assigned to {selectedTicket.assignee}
                  </span>
                </div>
              </div>

              {/* Reply Box */}
              <div className="p-4 border-t border-gray-100 bg-white">
                <div className="bg-gray-50 border border-gray-200 rounded-xl focus-within:border-brand-purple transition-colors overflow-hidden">
                  <textarea 
                    value={reply}
                    onChange={e => setReply(e.target.value)}
                    placeholder="Type your reply here..."
                    className="w-full p-3 bg-transparent outline-none resize-none text-sm h-24"
                  />
                  <div className="flex justify-between items-center px-3 py-2 bg-white/50 border-t border-gray-100">
                    <div className="flex gap-2">
                      <button className="p-1.5 text-gray-400 hover:text-brand-purple rounded transition-colors"><Paperclip size={16}/></button>
                      <select className="text-xs font-bold text-gray-500 bg-transparent outline-none cursor-pointer">
                        <option>Open</option>
                        <option>Pending</option>
                        <option>Resolved</option>
                      </select>
                    </div>
                    <button className="px-4 py-1.5 bg-brand-navy text-white text-sm font-bold rounded-lg shadow-sm hover:bg-brand-purple transition-all flex items-center gap-2">
                      Send Reply <Send size={14}/>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
};

export default SupportDesk;
