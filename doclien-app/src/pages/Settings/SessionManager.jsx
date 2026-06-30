import React, { useState } from 'react';
import { Smartphone, Monitor, Globe, LogOut, ShieldAlert, Clock, MapPin, Search } from 'lucide-react';
import toast from 'react-hot-toast';

const MOCK_SESSIONS = [];

const SessionManager = () => {
  const [sessions, setSessions] = useState(MOCK_SESSIONS);

  const terminateSession = (id) => {
    setSessions(sessions.filter(s => s.id !== id));
    toast.success('Session terminated successfully.');
  };

  const terminateAllOther = () => {
    if(confirm('Are you sure you want to log out from all other devices?')) {
      setSessions(sessions.filter(s => s.isCurrent));
      toast.success('All other sessions terminated.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><ShieldAlert className="text-brand-purple" /> Active Sessions</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Monitor and manage where your account is currently logged in.</p>
        </div>
        <button onClick={terminateAllOther} className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg shadow-sm font-bold border border-red-200 hover:bg-red-500 hover:text-white transition-all">
          <LogOut size={16} /> Force Logout All Other Devices
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sessions.map(session => (
          <div key={session.id} className={`bg-white rounded-2xl p-6 shadow-sm border transition-all relative overflow-hidden ${session.isCurrent ? 'border-brand-purple shadow-md' : 'border-gray-200 hover:shadow-md'}`}>
            {session.isCurrent && (
              <div className="absolute top-0 left-0 w-full h-1 bg-brand-purple"></div>
            )}
            
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-brand-navy">
                {session.type === 'Smartphone' ? <Smartphone size={24}/> : <Monitor size={24}/>}
              </div>
              {session.isCurrent && (
                <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider">Current Session</span>
              )}
            </div>

            <h3 className="font-black text-brand-navy text-lg mb-1">{session.device}</h3>
            
            <div className="space-y-2 mt-4 text-sm font-semibold text-gray-500">
              <p className="flex items-center gap-2"><Globe size={14} className="text-gray-400"/> IP: <span className="font-mono">{session.ip}</span></p>
              <p className="flex items-center gap-2"><MapPin size={14} className="text-gray-400"/> {session.location}</p>
              <p className="flex items-center gap-2"><Clock size={14} className="text-gray-400"/> Logged in: {session.login}</p>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100 flex justify-between items-center">
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Last Active</p>
                <p className="font-bold text-brand-navy text-sm">{session.lastActive}</p>
              </div>
              {!session.isCurrent && (
                <button 
                  onClick={() => terminateSession(session.id)}
                  className="text-red-500 bg-red-50 hover:bg-red-500 hover:text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-colors"
                >
                  Terminate
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="glass-panel p-6 shadow-neu-light bg-gradient-to-r from-blue-50 to-white flex items-start gap-4">
        <div className="p-3 bg-blue-100 text-blue-600 rounded-full shrink-0"><ShieldAlert size={24}/></div>
        <div>
          <h3 className="font-bold text-brand-navy mb-1">Security Recommendation</h3>
          <p className="text-sm text-gray-600 font-semibold mb-3">If you notice any suspicious devices or locations in the list above, immediately terminate the session and consider resetting your password.</p>
        </div>
      </div>
    </div>
  );
};

export default SessionManager;
