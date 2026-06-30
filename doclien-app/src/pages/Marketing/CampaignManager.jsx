import React, { useState } from 'react';
import { Megaphone, Plus, Filter, Users, Mail, MessageSquare, Play, Calendar as CalendarIcon, CheckCircle, BarChart3, Edit3 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const MOCK_CAMPAIGNS = [];

const CampaignManager = () => {
  const [campaigns, setCampaigns] = useState(MOCK_CAMPAIGNS);
  const [showWizard, setShowWizard] = useState(false);
  const [step, setStep] = useState(1);

  // Wizard state
  const [campaign, setCampaign] = useState({
    name: '', type: 'Promotional', channel: 'Email', goal: '',
    audience: 'All', tags: [],
    subject: '', body: '',
    schedule: 'Now', date: ''
  });

  const nextStep = () => setStep(s => Math.min(5, s + 1));
  const prevStep = () => setStep(s => Math.max(1, s - 1));

  const handleLaunch = () => {
    const newCamp = {
      id: `CMP-${Math.floor(1000 + Math.random() * 9000)}`,
      name: campaign.name || 'Untitled Campaign',
      type: campaign.type,
      date: campaign.schedule === 'Now' ? new Date().toISOString().split('T')[0] : campaign.date,
      reach: Math.floor(Math.random() * 5000) + 100, // Simulated reach based on audience
      status: campaign.schedule === 'Now' ? 'Sent' : 'Scheduled',
      openRate: campaign.schedule === 'Now' ? '0%' : '-'
    };
    
    setCampaigns([newCamp, ...campaigns]);
    setShowWizard(false);
    setStep(1);
    toast.success(`Campaign successfully ${newCamp.status.toLowerCase()}!`);
    
    // Reset
    setCampaign({
      name: '', type: 'Promotional', channel: 'Email', goal: '',
      audience: 'All', tags: [], subject: '', body: '', schedule: 'Now', date: ''
    });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><Megaphone className="text-brand-purple" /> Campaign Manager</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Design, segment, and launch multi-channel marketing campaigns.</p>
        </div>
        <button onClick={() => setShowWizard(true)} className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all">
          <Plus size={16} /> Create Campaign
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="glass-card p-6 border-l-4 border-l-brand-purple">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Active Campaigns</p>
          <p className="text-3xl font-black text-brand-navy">{campaigns.filter(c => c.status === 'Scheduled').length}</p>
        </div>
        <div className="glass-card p-6 border-l-4 border-l-blue-500">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Total Audience Reach</p>
          <p className="text-3xl font-black text-blue-600">{campaigns.reduce((sum, c) => sum + c.reach, 0).toLocaleString()}</p>
        </div>
        <div className="glass-card p-6 border-l-4 border-l-green-500">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Messages Sent MTD</p>
          <p className="text-3xl font-black text-green-600">{Math.floor(Math.random() * 10000 + 5000).toLocaleString()}</p>
        </div>
        <div className="glass-card p-6 border-l-4 border-l-orange-500">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Avg. Open Rate</p>
          <p className="text-3xl font-black text-orange-500">38.4%</p>
        </div>
      </div>

      <div className="glass-panel overflow-hidden shadow-neu-light flex flex-col min-h-[500px]">
        <div className="p-4 border-b border-brand-charcoal/10 bg-white/30 flex justify-between items-center">
          <h3 className="font-bold text-brand-navy">All Campaigns</h3>
          <button className="text-sm font-bold text-gray-500 flex items-center gap-1 hover:text-brand-purple"><Filter size={14}/> Filter</button>
        </div>

        <div className="overflow-x-auto flex-1 p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {campaigns.map(camp => (
              <div key={camp.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
                <div className={`absolute top-0 left-0 w-full h-1 ${camp.status === 'Sent' ? 'bg-green-500' : 'bg-brand-purple'}`}></div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{camp.type}</span>
                    <h3 className="font-black text-brand-navy text-lg leading-tight mt-1">{camp.name}</h3>
                  </div>
                  <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${camp.status === 'Sent' ? 'bg-green-100 text-green-700' : 'bg-brand-purple/10 text-brand-purple'}`}>
                    {camp.status}
                  </span>
                </div>
                
                <div className="flex justify-between text-sm font-semibold text-gray-500 mb-6">
                  <span className="flex items-center gap-1"><CalendarIcon size={14}/> {camp.date}</span>
                  <span className="flex items-center gap-1"><Users size={14}/> {camp.reach.toLocaleString()}</span>
                </div>

                <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Open Rate</p>
                    <p className="font-black text-brand-navy">{camp.openRate}</p>
                  </div>
                  <button className="text-brand-purple bg-brand-purple/5 p-2 rounded-lg hover:bg-brand-purple hover:text-white transition-colors">
                    <BarChart3 size={18}/>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Campaign Wizard Modal */}
      <AnimatePresence>
        {showWizard && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setShowWizard(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 w-full max-w-4xl bg-[#e0e5ec] rounded-2xl shadow-neu-dark overflow-hidden flex flex-col h-[85vh]">
              
              {/* Header */}
              <div className="px-6 py-4 border-b border-brand-charcoal/10 flex justify-between items-center bg-white/40 shrink-0">
                <div className="flex items-center gap-4">
                  <h3 className="font-black text-brand-navy text-lg">Create Campaign</h3>
                  <div className="flex items-center gap-2 text-xs font-bold text-gray-400">
                    {[1,2,3,4,5].map(i => (
                      <div key={i} className={`flex items-center gap-2 ${step >= i ? 'text-brand-purple' : ''}`}>
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center ${step >= i ? 'bg-brand-purple text-white' : 'bg-gray-200'}`}>{i}</span>
                        {i < 5 && <div className="w-4 h-0.5 bg-gray-200"></div>}
                      </div>
                    ))}
                  </div>
                </div>
                <button onClick={() => setShowWizard(false)} className="text-gray-500 hover:text-red-500 font-bold text-sm">Cancel</button>
              </div>

              {/* Body */}
              <div className="p-8 overflow-y-auto flex-1 bg-white/50">
                {step === 1 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6 max-w-2xl mx-auto">
                    <h2 className="text-2xl font-black text-brand-navy mb-6">1. Campaign Basics</h2>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 mb-2">Campaign Name *</label>
                      <input type="text" value={campaign.name} onChange={e => setCampaign({...campaign, name: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-brand-purple font-bold text-lg" placeholder="e.g. Summer Clearance Sale" autoFocus/>
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-bold text-gray-500 mb-2">Campaign Type</label>
                        <select value={campaign.type} onChange={e => setCampaign({...campaign, type: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-white font-semibold">
                          <option>Promotional</option>
                          <option>Transactional</option>
                          <option>Newsletter</option>
                          <option>Festival Offer</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-500 mb-2">Delivery Channel</label>
                        <div className="flex bg-gray-100 p-1 rounded-xl">
                          {['Email', 'SMS', 'Both'].map(c => (
                            <button key={c} onClick={() => setCampaign({...campaign, channel: c})} className={`flex-1 py-2 text-sm font-bold rounded-lg transition-colors ${campaign.channel === c ? 'bg-white shadow-sm text-brand-purple' : 'text-gray-500 hover:text-gray-700'}`}>
                              {c}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6 max-w-2xl mx-auto">
                    <h2 className="text-2xl font-black text-brand-navy mb-6">2. Target Audience</h2>
                    
                    <div className="bg-brand-purple/5 border border-brand-purple/20 p-6 rounded-2xl flex justify-between items-center mb-8">
                      <div>
                        <p className="text-sm font-bold text-brand-navy">Estimated Reach</p>
                        <p className="text-xs text-gray-500">Based on selected filters</p>
                      </div>
                      <p className="text-4xl font-black text-brand-purple">{campaign.audience === 'All' ? '8,452' : '1,204'}</p>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-500 mb-2">Primary Segment</label>
                      <select value={campaign.audience} onChange={e => setCampaign({...campaign, audience: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-white font-semibold">
                        <option value="All">All Customers</option>
                        <option value="VIP">VIP / High Spenders</option>
                        <option value="Inactive">Inactive (&gt;60 days no purchase)</option>
                        <option value="New">New Customers (Last 30 days)</option>
                      </select>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6 max-w-3xl mx-auto">
                    <div className="flex justify-between items-end mb-6">
                      <h2 className="text-2xl font-black text-brand-navy">3. Message Content</h2>
                      <button className="text-sm font-bold text-brand-purple flex items-center gap-1 hover:underline"><Edit3 size={14}/> Browse Templates</button>
                    </div>

                    {(campaign.channel === 'Email' || campaign.channel === 'Both') && (
                      <div className="space-y-4 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                        <h4 className="font-bold flex items-center gap-2 text-brand-navy"><Mail size={16}/> Email Content</h4>
                        <div>
                          <label className="block text-xs font-bold text-gray-500 mb-1">Subject Line</label>
                          <input type="text" value={campaign.subject} onChange={e => setCampaign({...campaign, subject: e.target.value})} className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-brand-purple font-semibold" placeholder="Exciting news inside!"/>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-500 mb-1">Email Body (Rich Text Mock)</label>
                          <div className="border border-gray-200 rounded-lg overflow-hidden flex flex-col">
                            <div className="bg-gray-50 border-b border-gray-200 p-2 flex gap-2">
                              <span className="font-bold text-gray-600 px-2 cursor-pointer hover:bg-gray-200 rounded">B</span>
                              <span className="italic text-gray-600 px-2 cursor-pointer hover:bg-gray-200 rounded">I</span>
                              <span className="underline text-gray-600 px-2 cursor-pointer hover:bg-gray-200 rounded">U</span>
                            </div>
                            <textarea rows="6" value={campaign.body} onChange={e => setCampaign({...campaign, body: e.target.value})} className="w-full p-4 outline-none text-sm resize-none" placeholder="Hello {customer_name}, we have an offer for you..."></textarea>
                          </div>
                        </div>
                      </div>
                    )}

                    {(campaign.channel === 'SMS' || campaign.channel === 'Both') && (
                      <div className="space-y-4 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                        <h4 className="font-bold flex items-center gap-2 text-brand-navy"><MessageSquare size={16}/> SMS Content</h4>
                        <div>
                          <textarea rows="3" className="w-full p-4 border border-gray-200 rounded-lg outline-none focus:border-brand-purple text-sm resize-none" placeholder="Hi {customer_name}, use code SALE20 for 20% off..."></textarea>
                          <p className="text-xs text-gray-400 text-right mt-1 font-mono">0 / 160 chars (1 SMS)</p>
                        </div>
                        <div className="flex gap-2">
                          <button className="text-[10px] font-bold bg-brand-purple/10 text-brand-purple px-2 py-1 rounded hover:bg-brand-purple hover:text-white transition-colors">{`{customer_name}`}</button>
                          <button className="text-[10px] font-bold bg-brand-purple/10 text-brand-purple px-2 py-1 rounded hover:bg-brand-purple hover:text-white transition-colors">{`{shop_name}`}</button>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6 max-w-2xl mx-auto">
                    <h2 className="text-2xl font-black text-brand-navy mb-6">4. Scheduling</h2>
                    <div className="grid grid-cols-2 gap-4">
                      <div 
                        onClick={() => setCampaign({...campaign, schedule: 'Now'})}
                        className={`p-6 rounded-2xl border-2 cursor-pointer transition-all ${campaign.schedule === 'Now' ? 'border-brand-purple bg-brand-purple/5' : 'border-gray-200 bg-white hover:border-gray-300'}`}
                      >
                        <Play size={32} className={`mb-4 ${campaign.schedule === 'Now' ? 'text-brand-purple' : 'text-gray-400'}`}/>
                        <h4 className="font-bold text-brand-navy text-lg mb-1">Send Immediately</h4>
                        <p className="text-xs text-gray-500 font-semibold">Launch campaign right now</p>
                      </div>
                      
                      <div 
                        onClick={() => setCampaign({...campaign, schedule: 'Later'})}
                        className={`p-6 rounded-2xl border-2 cursor-pointer transition-all ${campaign.schedule === 'Later' ? 'border-brand-purple bg-brand-purple/5' : 'border-gray-200 bg-white hover:border-gray-300'}`}
                      >
                        <CalendarIcon size={32} className={`mb-4 ${campaign.schedule === 'Later' ? 'text-brand-purple' : 'text-gray-400'}`}/>
                        <h4 className="font-bold text-brand-navy text-lg mb-1">Schedule for Later</h4>
                        <p className="text-xs text-gray-500 font-semibold">Pick a specific date and time</p>
                      </div>
                    </div>

                    {campaign.schedule === 'Later' && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="pt-4">
                        <label className="block text-xs font-bold text-gray-500 mb-2">Select Date & Time</label>
                        <input type="datetime-local" value={campaign.date} onChange={e => setCampaign({...campaign, date: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-brand-purple font-bold"/>
                      </motion.div>
                    )}
                  </motion.div>
                )}

                {step === 5 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6 max-w-2xl mx-auto text-center">
                    <CheckCircle size={64} className="mx-auto text-green-500 mb-4"/>
                    <h2 className="text-3xl font-black text-brand-navy mb-2">Review & Launch</h2>
                    <p className="text-gray-500 mb-8">You are about to launch <span className="font-bold text-brand-purple">{campaign.name || 'this campaign'}</span>.</p>
                    
                    <div className="bg-white p-6 rounded-2xl border border-gray-200 text-left space-y-4 max-w-md mx-auto">
                      <div className="flex justify-between border-b border-gray-100 pb-2">
                        <span className="text-sm font-bold text-gray-500">Audience Segment</span>
                        <span className="text-sm font-black text-brand-navy">{campaign.audience}</span>
                      </div>
                      <div className="flex justify-between border-b border-gray-100 pb-2">
                        <span className="text-sm font-bold text-gray-500">Estimated Reach</span>
                        <span className="text-sm font-black text-brand-navy">~ {campaign.audience === 'All' ? '8,452' : '1,204'}</span>
                      </div>
                      <div className="flex justify-between border-b border-gray-100 pb-2">
                        <span className="text-sm font-bold text-gray-500">Channel</span>
                        <span className="text-sm font-black text-brand-navy">{campaign.channel}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm font-bold text-gray-500">Schedule</span>
                        <span className="text-sm font-black text-brand-purple">{campaign.schedule === 'Now' ? 'Immediate' : campaign.date}</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Footer Controls */}
              <div className="p-4 border-t border-brand-charcoal/10 bg-white shrink-0 flex justify-between items-center">
                <button 
                  onClick={prevStep} 
                  disabled={step === 1}
                  className="px-6 py-2.5 rounded-lg font-bold text-gray-500 hover:bg-gray-100 transition-colors disabled:opacity-0"
                >
                  Back
                </button>
                
                {step < 5 ? (
                  <button 
                    onClick={nextStep}
                    className="px-8 py-2.5 rounded-lg font-bold bg-brand-navy text-white shadow-md hover:bg-brand-purple transition-all"
                  >
                    Next Step
                  </button>
                ) : (
                  <button 
                    onClick={handleLaunch}
                    className="px-8 py-2.5 rounded-lg font-black bg-green-500 text-white shadow-md hover:bg-green-600 transition-all text-lg"
                  >
                    Launch Campaign 🚀
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default CampaignManager;
