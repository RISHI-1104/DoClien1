import React, { useState } from 'react';
import { Users, UserPlus, Shield, Activity, MoreVertical, CheckCircle, XCircle } from 'lucide-react';

const MOCK_TEAM = [];

const TeamManagement = () => {
  const [showInvite, setShowInvite] = useState(false);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><Users className="text-brand-purple" /> Team Management</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Manage users, roles, and departmental access.</p>
        </div>
        <button onClick={() => setShowInvite(true)} className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all">
          <UserPlus size={16} /> Invite Member
        </button>
      </div>

      <div className="grid grid-cols-4 gap-6">
        <div className="glass-card p-6 border-l-4 border-l-brand-purple"><p className="text-xs font-bold text-gray-500 uppercase">Total Members</p><p className="text-3xl font-black text-brand-navy">12</p></div>
        <div className="glass-card p-6 border-l-4 border-l-green-500"><p className="text-xs font-bold text-gray-500 uppercase">Active Today</p><p className="text-3xl font-black text-brand-navy">8</p></div>
        <div className="glass-card p-6 border-l-4 border-l-orange-500"><p className="text-xs font-bold text-gray-500 uppercase">Top Performer</p><p className="text-xl font-black text-brand-navy mt-2">Rajesh Sharma</p></div>
        <div className="glass-card p-6 border-l-4 border-l-blue-500"><p className="text-xs font-bold text-gray-500 uppercase">Pending Invites</p><p className="text-3xl font-black text-brand-navy">2</p></div>
      </div>

      <div className="glass-panel shadow-neu-light overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 text-[10px] uppercase tracking-widest text-gray-500 font-bold">
              <th className="p-4 pl-6">Member</th>
              <th className="p-4">Role & Dept</th>
              <th className="p-4">Status</th>
              <th className="p-4">MTD Sales</th>
              <th className="p-4">Last Active</th>
              <th className="p-4 pr-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm bg-white">
            {MOCK_TEAM.map(member => (
              <tr key={member.id} className="hover:bg-gray-50 transition-colors">
                <td className="p-4 pl-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-brand-purple/10 text-brand-purple font-black flex items-center justify-center">{member.name.charAt(0)}</div>
                    <span className="font-bold text-brand-navy">{member.name}</span>
                  </div>
                </td>
                <td className="p-4">
                  <p className="font-bold flex items-center gap-1"><Shield size={12}/> {member.role}</p>
                  <p className="text-xs text-gray-500">{member.dept}</p>
                </td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${member.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                    {member.status}
                  </span>
                </td>
                <td className="p-4 font-black">{member.sales}</td>
                <td className="p-4 text-xs font-semibold text-gray-500">{member.lastActive}</td>
                <td className="p-4 pr-6 text-right">
                  <button className="p-2 text-gray-400 hover:text-brand-purple rounded transition-colors"><MoreVertical size={16}/></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {showInvite && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-brand-navy/60 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-neu-dark p-6 space-y-4">
            <h2 className="text-xl font-black text-brand-navy">Invite Team Member</h2>
            <input type="text" placeholder="Full Name" className="w-full px-4 py-2 border rounded-lg font-semibold outline-none focus:border-brand-purple" />
            <input type="email" placeholder="Email Address" className="w-full px-4 py-2 border rounded-lg font-semibold outline-none focus:border-brand-purple" />
            <select className="w-full px-4 py-2 border rounded-lg font-semibold outline-none focus:border-brand-purple bg-white">
              <option>Manager</option>
              <option>Staff</option>
            </select>
            <div className="flex gap-2 pt-4">
              <button onClick={() => setShowInvite(false)} className="flex-1 py-2 font-bold text-gray-500 hover:bg-gray-100 rounded-lg">Cancel</button>
              <button onClick={() => setShowInvite(false)} className="flex-1 py-2 font-bold bg-brand-navy text-white hover:bg-brand-purple rounded-lg">Send Invite</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeamManagement;
