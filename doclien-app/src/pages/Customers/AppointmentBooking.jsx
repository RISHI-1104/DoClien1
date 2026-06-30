import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, Users, Plus, X, AlignLeft, Bell } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const MOCK_APPOINTMENTS = [];

const AppointmentBooking = () => {
  const [appointments, setAppointments] = useState(MOCK_APPOINTMENTS);
  const [showModal, setShowModal] = useState(false);
  const [view, setView] = useState('list'); // 'list' or 'grid' (simplified calendar concept)
  const [newApt, setNewApt] = useState({ title: '', date: '', time: '', duration: '30m', customer: '', staff: 'Vikram Joshi', notes: '', reminder: '15m' });

  const handleSaveAppointment = (e) => {
    e.preventDefault();
    const apt = { id: `a_${Date.now()}`, ...newApt, type: 'Meeting' };
    setAppointments([...appointments, apt].sort((a, b) => new Date(a.date) - new Date(b.date)));
    setShowModal(false);
    toast.success('Appointment Scheduled!');
    setNewApt({ title: '', date: '', time: '', duration: '30m', customer: '', staff: 'Vikram Joshi', notes: '', reminder: '15m' });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><CalendarIcon className="text-brand-purple" /> Appointment Booking</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Manage staff schedules and customer appointments.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all">
          <Plus size={16} /> New Appointment
        </button>
      </div>

      <div className="glass-panel overflow-hidden shadow-neu-light flex flex-col min-h-[500px]">
        {/* Simplified View Switcher & Toolbar */}
        <div className="p-4 border-b border-brand-charcoal/10 bg-white/40 flex justify-between items-center">
          <h3 className="font-bold text-brand-navy">Upcoming Appointments</h3>
          <div className="flex bg-white/50 border border-gray-200 rounded-lg p-1">
            <button onClick={() => setView('list')} className={`px-3 py-1 rounded text-sm font-bold ${view === 'list' ? 'bg-white shadow-sm text-brand-purple' : 'text-gray-500'}`}>Upcoming List</button>
            <button onClick={() => setView('grid')} className={`px-3 py-1 rounded text-sm font-bold ${view === 'grid' ? 'bg-white shadow-sm text-brand-purple' : 'text-gray-500'}`}>Agenda View</button>
          </div>
        </div>

        <div className="p-6 flex-1 overflow-y-auto">
          {appointments.length === 0 ? (
            <div className="text-center py-10 text-gray-500">No upcoming appointments.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {appointments.map(apt => (
                <div key={apt.id} className="bg-white/60 border border-white rounded-xl p-5 shadow-sm hover:shadow-neu-light transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                        apt.type === 'Meeting' ? 'bg-blue-100 text-blue-700' :
                        apt.type === 'Visit' ? 'bg-green-100 text-green-700' :
                        'bg-purple-100 text-purple-700'
                      }`}>
                        {apt.type}
                      </span>
                      <span className="text-xs font-black text-brand-purple flex items-center gap-1"><CalendarIcon size={12}/> {apt.date}</span>
                    </div>
                    
                    <h4 className="font-bold text-lg text-brand-navy mb-1">{apt.title}</h4>
                    <p className="text-sm font-semibold text-brand-charcoal/80 flex items-center gap-1 mb-4"><Clock size={14} className="text-gray-400"/> {apt.time}</p>
                    
                    <div className="space-y-2 text-sm text-gray-600 mb-4">
                      <p className="flex items-center gap-2"><Users size={14}/> {apt.customer}</p>
                      <p className="flex items-center gap-2"><AlignLeft size={14}/> <em>Staff:</em> <strong>{apt.staff}</strong></p>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <button className="flex-1 py-1.5 border border-gray-200 rounded text-xs font-bold hover:bg-gray-50">Reschedule</button>
                    <button className="flex-1 py-1.5 border border-red-200 text-red-500 rounded text-xs font-bold hover:bg-red-50">Cancel</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Add Appointment Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setShowModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 w-full max-w-lg bg-[#e0e5ec] rounded-2xl shadow-neu-dark overflow-hidden">
              <div className="px-6 py-4 border-b border-brand-charcoal/10 flex justify-between items-center bg-white/40">
                <h3 className="font-bold text-brand-navy">Schedule Appointment</h3>
                <button onClick={() => setShowModal(false)}><X size={20}/></button>
              </div>
              <form onSubmit={handleSaveAppointment} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Appointment Title</label>
                  <input required type="text" value={newApt.title} onChange={e => setNewApt({...newApt, title: e.target.value})} className="w-full px-4 py-2 border rounded-xl font-bold" placeholder="e.g. Initial Consultation" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Date</label>
                    <input required type="date" value={newApt.date} onChange={e => setNewApt({...newApt, date: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Time</label>
                    <input required type="time" value={newApt.time} onChange={e => setNewApt({...newApt, time: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Duration</label>
                    <select value={newApt.duration} onChange={e => setNewApt({...newApt, duration: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white">
                      <option value="15m">15 Minutes</option>
                      <option value="30m">30 Minutes</option>
                      <option value="1h">1 Hour</option>
                      <option value="2h">2 Hours</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1 flex items-center gap-1"><Bell size={12}/> Reminder</label>
                    <select value={newApt.reminder} onChange={e => setNewApt({...newApt, reminder: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white">
                      <option value="15m">15 mins before</option>
                      <option value="1h">1 hour before</option>
                      <option value="1d">1 day before</option>
                      <option value="none">None</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Customer</label>
                    <input required type="text" value={newApt.customer} onChange={e => setNewApt({...newApt, customer: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white" placeholder="Search customer..." />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Assign Staff</label>
                    <select value={newApt.staff} onChange={e => setNewApt({...newApt, staff: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white">
                      <option>Vikram Joshi</option>
                      <option>Neha Gupta</option>
                      <option>Amit Singh</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Notes</label>
                  <textarea rows="2" value={newApt.notes} onChange={e => setNewApt({...newApt, notes: e.target.value})} className="w-full p-3 border rounded-xl bg-white text-sm" placeholder="Any specific requirements..."></textarea>
                </div>

                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 rounded-xl font-bold bg-white/50 text-brand-charcoal hover:bg-white transition-all">Cancel</button>
                  <button type="submit" className="flex-1 py-3 rounded-xl font-bold bg-brand-navy text-white shadow-neu-dark hover:bg-brand-purple transition-all">Save Appointment</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default AppointmentBooking;
