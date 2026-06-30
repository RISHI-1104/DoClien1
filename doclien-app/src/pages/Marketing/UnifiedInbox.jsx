import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Mail, Phone, MoreVertical, Send, Paperclip, Search, Filter, Clock, CheckCircle2, CheckCircle, Clock3 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MOCK_CONTACTS = [];

const MOCK_THREAD = [];

const UnifiedInbox = () => {
  const [contacts, setContacts] = useState(MOCK_CONTACTS);
  const [activeContact, setActiveContact] = useState(contacts[0]);
  const [thread, setThread] = useState(MOCK_THREAD);
  const [message, setMessage] = useState('');
  const [channel, setChannel] = useState('Email');
  const [filter, setFilter] = useState('All');

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [thread, activeContact]);

  const handleSend = () => {
    if (!message.trim()) return;
    
    const newMsg = {
      id: `m${Date.now()}`,
      sender: 'us',
      type: channel,
      content: message,
      time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
      status: 'Sent',
      date: 'Today'
    };
    
    setThread([...thread, newMsg]);
    setMessage('');
    
    // Simulate delivery
    setTimeout(() => {
      setThread(prev => prev.map(m => m.id === newMsg.id ? {...m, status: 'Delivered'} : m));
    }, 1000);
  };

  const filteredContacts = contacts.filter(c => {
    if (filter === 'Unread') return c.unread > 0;
    if (filter === 'Email' || filter === 'SMS') return c.type === filter;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto h-[calc(100vh-8rem)] min-h-[600px] relative">
      <div className="flex justify-between items-end mb-4 h-12">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><MessageSquare className="text-brand-purple" /> Unified Inbox</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Manage all customer emails and SMS in one seamless thread.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all">
          <MegaphoneIcon /> New Broadcast
        </button>
      </div>

      <div className="glass-panel overflow-hidden shadow-neu-light flex h-[calc(100%-4rem)] border border-brand-charcoal/10 bg-white/50">
        
        {/* Left Sidebar - Contact List */}
        <div className="w-80 border-r border-brand-charcoal/10 bg-white/40 flex flex-col shrink-0">
          <div className="p-4 border-b border-brand-charcoal/10">
            <div className="relative mb-3">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input type="text" placeholder="Search messages..." className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm outline-none focus:border-brand-purple"/>
            </div>
            <div className="flex gap-1 overflow-x-auto pb-1 custom-scrollbar">
              {['All', 'Unread', 'Email', 'SMS'].map(f => (
                <button 
                  key={f} 
                  onClick={() => setFilter(f)}
                  className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${filter === f ? 'bg-brand-purple text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {filteredContacts.map(contact => (
              <div 
                key={contact.id} 
                onClick={() => setActiveContact(contact)}
                className={`p-4 border-b border-gray-100 cursor-pointer transition-colors flex gap-3 relative ${activeContact?.id === contact.id ? 'bg-brand-purple/5' : 'hover:bg-white'}`}
              >
                {activeContact?.id === contact.id && <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-purple"></div>}
                
                <div className="w-10 h-10 rounded-full bg-brand-navy/10 text-brand-navy font-black flex items-center justify-center shrink-0">
                  {contact.name.charAt(0)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline mb-1">
                    <h4 className="font-bold text-brand-navy text-sm truncate pr-2">{contact.name}</h4>
                    <span className="text-[10px] font-semibold text-gray-400 shrink-0">{contact.time}</span>
                  </div>
                  <p className={`text-xs truncate ${contact.unread > 0 ? 'font-bold text-gray-800' : 'text-gray-500'}`}>
                    {contact.type === 'Email' ? <Mail size={10} className="inline mr-1"/> : <MessageSquare size={10} className="inline mr-1"/>}
                    {contact.lastMsg}
                  </p>
                </div>
                
                {contact.unread > 0 && (
                  <div className="w-5 h-5 rounded-full bg-brand-purple text-white text-[10px] font-black flex items-center justify-center shrink-0 self-center">
                    {contact.unread}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Main Conversation Thread */}
        <div className="flex-1 flex flex-col bg-[#f8f9fa] relative">
          {activeContact ? (
            <>
              {/* Thread Header */}
              <div className="px-6 py-4 bg-white border-b border-brand-charcoal/10 flex justify-between items-center shadow-sm z-10 shrink-0">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-navy/10 text-brand-navy font-black flex items-center justify-center text-lg">
                    {activeContact.name.charAt(0)}
                  </div>
                  <div>
                    <h2 className="font-black text-brand-navy text-lg leading-tight">{activeContact.name}</h2>
                    <div className="flex items-center gap-3 text-xs font-semibold text-gray-500 mt-1">
                      <span className="flex items-center gap-1"><Phone size={12}/> {activeContact.phone}</span>
                      <span className="flex items-center gap-1"><Mail size={12}/> {activeContact.email}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="text-xs font-bold text-brand-purple bg-brand-purple/10 px-3 py-1.5 rounded-lg hover:bg-brand-purple hover:text-white transition-colors">
                    View CRM Profile
                  </button>
                  <button className="p-2 text-gray-400 hover:text-brand-navy rounded-lg hover:bg-gray-100 transition-colors">
                    <MoreVertical size={20} />
                  </button>
                </div>
              </div>

              {/* Thread Body */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <div className="text-center">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest bg-gray-200 px-3 py-1 rounded-full">Today</span>
                </div>

                {thread.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.sender === 'us' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[70%] ${msg.sender === 'us' ? 'order-1' : 'order-2'}`}>
                      <div className={`flex items-baseline gap-2 mb-1 ${msg.sender === 'us' ? 'justify-end' : 'justify-start'}`}>
                        <span className="text-[10px] font-bold text-gray-400 flex items-center gap-1">
                          {msg.type === 'Email' ? <Mail size={10}/> : <MessageSquare size={10}/>}
                          {msg.type} • {msg.time}
                        </span>
                      </div>
                      
                      <div className={`p-4 rounded-2xl shadow-sm text-sm ${
                        msg.sender === 'us' 
                          ? 'bg-brand-navy text-white rounded-tr-sm' 
                          : 'bg-white border border-gray-100 text-gray-800 rounded-tl-sm'
                      }`}>
                        {msg.content}
                      </div>
                      
                      {msg.sender === 'us' && (
                        <div className="flex justify-end mt-1">
                          <span className="text-[10px] font-bold text-gray-400 flex items-center gap-0.5">
                            {msg.status === 'Sent' ? <CheckCircle size={10}/> : msg.status === 'Delivered' ? <CheckCircle2 size={10} className="text-blue-500"/> : <CheckCircle2 size={10} className="text-green-500"/>}
                            {msg.status}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Compose Panel */}
              <div className="p-4 bg-white border-t border-brand-charcoal/10 shrink-0">
                <div className="flex gap-2 mb-3">
                  <div className="flex bg-gray-100 p-0.5 rounded-lg">
                    {['Email', 'SMS'].map(c => (
                      <button 
                        key={c} 
                        onClick={() => setChannel(c)}
                        className={`px-4 py-1 text-xs font-bold rounded-md transition-colors flex items-center gap-1 ${channel === c ? 'bg-white shadow-sm text-brand-purple' : 'text-gray-500 hover:text-gray-700'}`}
                      >
                        {c === 'Email' ? <Mail size={12}/> : <MessageSquare size={12}/>} {c}
                      </button>
                    ))}
                  </div>
                  <button className="text-xs font-bold text-brand-purple px-3 py-1 rounded hover:bg-brand-purple/10 transition-colors ml-auto">
                    Use Template
                  </button>
                </div>
                
                <div className="flex items-end gap-2">
                  <div className="flex-1 bg-gray-50 border border-gray-200 rounded-xl overflow-hidden focus-within:border-brand-purple focus-within:ring-1 focus-within:ring-brand-purple/20 transition-all">
                    {channel === 'Email' && (
                      <input type="text" placeholder="Subject..." className="w-full px-4 py-2 border-b border-gray-200 bg-transparent text-sm font-semibold outline-none"/>
                    )}
                    <textarea 
                      value={message}
                      onChange={e => setMessage(e.target.value)}
                      onKeyDown={e => { if(e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                      placeholder={`Type your ${channel} message here...`}
                      className="w-full p-4 bg-transparent outline-none resize-none text-sm max-h-32"
                      rows={channel === 'Email' ? 3 : 2}
                    ></textarea>
                    
                    <div className="flex justify-between items-center px-4 py-2 bg-white/50 border-t border-gray-200">
                      <div className="flex items-center gap-2">
                        {channel === 'Email' && (
                          <button className="text-gray-400 hover:text-brand-purple p-1"><Paperclip size={16}/></button>
                        )}
                        <button className="text-[10px] font-bold text-gray-500 hover:text-brand-purple px-2 py-1 rounded bg-gray-100 hover:bg-brand-purple/10 flex items-center gap-1 transition-colors">
                          <Clock3 size={12}/> Schedule
                        </button>
                      </div>
                      {channel === 'SMS' && <span className="text-[10px] text-gray-400 font-mono">{message.length}/160</span>}
                    </div>
                  </div>
                  
                  <button 
                    onClick={handleSend}
                    disabled={!message.trim()}
                    className="w-14 h-14 rounded-xl bg-brand-navy text-white flex items-center justify-center hover:bg-brand-purple disabled:opacity-50 transition-all shrink-0 shadow-md"
                  >
                    <Send size={20} className={message.trim() ? "translate-x-0.5 -translate-y-0.5" : ""} />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
              <MessageSquare size={64} className="text-gray-300 mb-4" />
              <h2 className="text-2xl font-black text-brand-navy mb-2">Unified Inbox</h2>
              <p className="text-gray-500 max-w-sm">Select a contact from the sidebar to view their communication history across all channels.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

// Helper icon
const MegaphoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>
);

export default UnifiedInbox;
