import React, { useState } from 'react';
import { MapPin, Navigation, Clock, CheckCircle2, Map, List, ChevronRight, CheckSquare } from 'lucide-react';
import toast from 'react-hot-toast';

const MOCK_VISITS = [];

const FieldSales = () => {
  const [visits, setVisits] = useState(MOCK_VISITS);
  const [view, setView] = useState('Map');
  const [isCheckingIn, setIsCheckingIn] = useState(false);

  const handleCheckIn = (id) => {
    setIsCheckingIn(true);
    
    // Simulate GPS fetch
    setTimeout(() => {
      setVisits(visits.map(v => v.id === id ? { ...v, status: 'Checked-In' } : v));
      setIsCheckingIn(false);
      toast.success('GPS coordinates captured. Checked in successfully!');
    }, 1500);
  };

  const handleComplete = (id) => {
    setVisits(visits.map(v => v.id === id ? { ...v, status: 'Completed' } : v));
    toast.success('Visit marked as completed.');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex justify-between items-end shrink-0">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><MapPin className="text-brand-purple" /> Field Sales & GPS</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Manage scheduled visits and track check-ins via GPS.</p>
        </div>
        <div className="flex bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <button 
            onClick={() => setView('Map')}
            className={`px-4 py-2 text-sm font-bold flex items-center gap-2 ${view === 'Map' ? 'bg-brand-navy text-white' : 'text-gray-500 hover:bg-gray-50'}`}
          >
            <Map size={16}/> Map View
          </button>
          <button 
            onClick={() => setView('List')}
            className={`px-4 py-2 text-sm font-bold flex items-center gap-2 ${view === 'List' ? 'bg-brand-navy text-white' : 'text-gray-500 hover:bg-gray-50'}`}
          >
            <List size={16}/> Route List
          </button>
        </div>
      </div>

      <div className="flex-1 flex gap-6 overflow-hidden">
        {/* Route List Sidebar */}
        <div className="w-96 flex flex-col bg-white rounded-2xl shadow-neu-light border border-gray-100 overflow-hidden shrink-0">
          <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
            <h3 className="font-bold text-brand-navy text-sm uppercase tracking-widest">Today's Route</h3>
            <span className="bg-white px-2 py-1 rounded text-xs font-bold text-gray-500 shadow-sm">{visits.filter(v=>v.status==='Completed').length} / {visits.length} Done</span>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {visits.map((visit, idx) => (
              <div key={visit.id} className="relative pl-6">
                {/* Timeline line */}
                {idx < visits.length - 1 && <div className="absolute left-[11px] top-6 bottom-[-20px] w-0.5 bg-gray-200"></div>}
                
                {/* Timeline dot */}
                <div className={`absolute left-0 top-1 w-6 h-6 rounded-full border-2 bg-white flex items-center justify-center z-10 ${
                  visit.status === 'Completed' ? 'border-green-500 text-green-500' : 
                  visit.status === 'Checked-In' ? 'border-brand-purple text-brand-purple' : 
                  'border-gray-300'
                }`}>
                  {visit.status === 'Completed' ? <CheckCircle2 size={12}/> : <div className={`w-2 h-2 rounded-full ${visit.status === 'Checked-In' ? 'bg-brand-purple animate-pulse' : 'bg-gray-300'}`}></div>}
                </div>

                <div className={`bg-white p-4 rounded-xl border transition-all ${visit.status === 'Checked-In' ? 'border-brand-purple shadow-md' : 'border-gray-100 shadow-sm'}`}>
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-bold text-gray-500 flex items-center gap-1"><Clock size={12}/> {visit.time}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                      visit.status === 'Completed' ? 'bg-green-100 text-green-700' :
                      visit.status === 'Checked-In' ? 'bg-brand-purple/10 text-brand-purple' :
                      'bg-gray-100 text-gray-500'
                    }`}>
                      {visit.status}
                    </span>
                  </div>
                  <h4 className="font-bold text-brand-navy mb-1">{visit.customer}</h4>
                  <p className="text-xs text-gray-500 mb-4">{visit.address}</p>
                  
                  {visit.status === 'Scheduled' && (
                    <button 
                      onClick={() => handleCheckIn(visit.id)}
                      disabled={isCheckingIn}
                      className="w-full py-2 bg-brand-navy text-white rounded-lg text-sm font-bold shadow hover:bg-brand-purple transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      <Navigation size={14}/> Check In Here
                    </button>
                  )}
                  {visit.status === 'Checked-In' && (
                    <button 
                      onClick={() => handleComplete(visit.id)}
                      className="w-full py-2 bg-green-500 text-white rounded-lg text-sm font-bold shadow hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
                    >
                      <CheckSquare size={14}/> Mark Completed
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Map Area */}
        <div className="flex-1 bg-gray-100 rounded-2xl shadow-neu-light border border-gray-200 overflow-hidden relative flex items-center justify-center">
          {/* Mock Map Background */}
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/grid-me.png")' }}></div>
          
          <div className="text-center relative z-10 p-8 glass-panel">
            <MapPin size={48} className="mx-auto text-brand-purple mb-4 opacity-50"/>
            <h2 className="text-xl font-black text-brand-navy mb-2">Interactive Map Area</h2>
            <p className="text-gray-500 text-sm max-w-sm">In production, this renders Google Maps or OpenStreetMap, showing the live route and pin drops for all scheduled visits today.</p>
            
            <div className="mt-6 flex justify-center gap-2">
              <span className="text-[10px] font-bold bg-green-100 text-green-700 px-2 py-1 rounded flex items-center gap-1"><MapPin size={10}/> Completed</span>
              <span className="text-[10px] font-bold bg-brand-purple/10 text-brand-purple px-2 py-1 rounded flex items-center gap-1"><MapPin size={10}/> Active</span>
              <span className="text-[10px] font-bold bg-gray-200 text-gray-600 px-2 py-1 rounded flex items-center gap-1"><MapPin size={10}/> Pending</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FieldSales;
