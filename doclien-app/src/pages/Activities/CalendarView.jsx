import React, { useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Phone, Mail, Users, FileText, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const MOCK_EVENTS = [];

const typeConfig = {
  call: { color: 'blue', icon: <Phone size={14}/> },
  meeting: { color: 'purple', icon: <Users size={14}/> },
  task: { color: 'green', icon: <CheckCircle2 size={14}/> },
  email: { color: 'orange', icon: <Mail size={14}/> },
};

const CalendarView = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 5, 1)); // June 2026
  
  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  const firstDay = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();

  const prevMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  const nextMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));

  const renderCells = () => {
    const cells = [];
    // Empty cells
    for (let i = 0; i < firstDay; i++) {
      cells.push(<div key={`empty-${i}`} className="p-2 border-r border-b border-gray-100 bg-gray-50/50 min-h-[120px]"></div>);
    }
    // Days
    for (let day = 1; day <= daysInMonth; day++) {
      const dayEvents = MOCK_EVENTS.filter(e => e.date === day);
      const isToday = day === 15; // Mock today
      
      cells.push(
        <div key={day} className={`p-2 border-r border-b border-gray-100 min-h-[120px] transition-colors hover:bg-brand-purple/5 relative group ${isToday ? 'bg-blue-50/30' : 'bg-white'}`}>
          <div className="flex justify-between items-start mb-2">
            <span className={`w-7 h-7 flex items-center justify-center rounded-full text-sm font-bold ${isToday ? 'bg-brand-purple text-white shadow-md' : 'text-gray-600'}`}>
              {day}
            </span>
          </div>
          
          <div className="space-y-1 mt-1">
            {dayEvents.map(event => (
              <div key={event.id} className={`px-2 py-1.5 rounded-lg text-xs font-bold truncate cursor-pointer transition-transform hover:scale-[1.02] shadow-sm flex items-center gap-1.5 bg-${typeConfig[event.type].color}-50 text-${typeConfig[event.type].color}-700 border border-${typeConfig[event.type].color}-100`}>
                {typeConfig[event.type].icon}
                <span className="truncate">{event.title}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }
    return cells;
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><CalendarIcon className="text-brand-purple" /> Activities Calendar</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Track meetings, calls, and follow-ups across the month.</p>
        </div>
        <div className="flex gap-3">
          <div className="flex bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <button className="px-4 py-2 text-sm font-bold bg-brand-navy text-white">Month</button>
            <button className="px-4 py-2 text-sm font-bold text-gray-500 hover:bg-gray-50">Week</button>
          </div>
          <button className="px-4 py-2 bg-brand-purple text-white rounded-lg shadow-md font-bold hover:bg-brand-navy transition-all">
            + Schedule Activity
          </button>
        </div>
      </div>

      <div className="glass-panel overflow-hidden shadow-neu-light bg-white border border-gray-200 rounded-2xl">
        <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-[#f8f9fa]">
          <div className="flex items-center gap-4">
            <button onClick={prevMonth} className="p-2 rounded-full hover:bg-white hover:shadow-sm transition-all"><ChevronLeft size={20}/></button>
            <h2 className="text-xl font-black text-brand-navy w-48 text-center">
              {currentMonth.toLocaleString('default', { month: 'long' })} {currentMonth.getFullYear()}
            </h2>
            <button onClick={nextMonth} className="p-2 rounded-full hover:bg-white hover:shadow-sm transition-all"><ChevronRight size={20}/></button>
          </div>
          
          <div className="flex gap-3">
            {Object.entries(typeConfig).map(([type, config]) => (
              <span key={type} className={`text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 text-${config.color}-600 bg-${config.color}-50 px-2 py-1 rounded-md`}>
                {config.icon} {type}
              </span>
            ))}
          </div>
        </div>

        <div>
          <div className="grid grid-cols-7 border-b border-gray-200 bg-gray-50">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="py-3 text-center text-xs font-bold text-gray-500 uppercase tracking-widest border-r border-gray-100 last:border-0">
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 border-l border-t border-gray-100">
            {renderCells()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarView;
