import React, { useState } from 'react';
import { Star, MessageCircle, BarChart3, TrendingUp, Calendar, Quote, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const MOCK_FEEDBACK = [];

const DISTRIBUTION = [
  { stars: 5, count: 145, pct: 68 },
  { stars: 4, count: 42, pct: 20 },
  { stars: 3, count: 15, pct: 7 },
  { stars: 2, count: 8, pct: 4 },
  { stars: 1, count: 2, pct: 1 },
];

const CustomerFeedback = () => {
  const [activeTab, setActiveTab] = useState('analytics');
  const [newFeedback, setNewFeedback] = useState({ rating: 0, text: '', email: '', phone: '' });
  const [hoverRating, setHoverRating] = useState(0);
  const [feedbacks, setFeedbacks] = useState(MOCK_FEEDBACK);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newFeedback.rating === 0) return toast.error('Please select a star rating');
    
    const fb = {
      id: `f_${Date.now()}`,
      rating: newFeedback.rating,
      text: newFeedback.text || 'No comments provided.',
      author: newFeedback.email || 'Anonymous',
      date: new Date().toISOString().split('T')[0]
    };
    
    setFeedbacks([fb, ...feedbacks]);
    toast.success('Thank you for your feedback!');
    setNewFeedback({ rating: 0, text: '', email: '', phone: '' });
    setHoverRating(0);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><MessageCircle className="text-brand-purple" /> Customer Feedback</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Collect, analyze, and act upon customer reviews and satisfaction ratings.</p>
        </div>
      </div>

      <div className="flex border-b border-brand-charcoal/10 bg-white/40 rounded-t-2xl overflow-hidden glass-panel">
        <button onClick={() => setActiveTab('analytics')} className={`flex-1 py-4 font-bold text-sm flex justify-center items-center gap-2 ${activeTab === 'analytics' ? 'text-brand-purple border-b-2 border-brand-purple bg-white/50' : 'text-gray-500 hover:bg-white/30'}`}>
          <BarChart3 size={16}/> Analytics & Reviews
        </button>
        <button onClick={() => setActiveTab('form')} className={`flex-1 py-4 font-bold text-sm flex justify-center items-center gap-2 ${activeTab === 'form' ? 'text-brand-purple border-b-2 border-brand-purple bg-white/50' : 'text-gray-500 hover:bg-white/30'}`}>
          <Send size={16}/> Public Form (Preview)
        </button>
      </div>

      <div className="glass-panel p-6 shadow-neu-light min-h-[500px]">
        
        {activeTab === 'analytics' && (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left: Aggregates */}
            <div className="w-full lg:w-1/3 space-y-6">
              <div className="bg-white/50 border border-gray-200 rounded-2xl p-6 text-center shadow-sm">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Average Rating</p>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="text-5xl font-black text-brand-navy">4.6</span>
                  <span className="text-xl font-bold text-gray-400">/ 5</span>
                </div>
                <div className="flex justify-center gap-1 text-yellow-400 mb-2">
                  <Star fill="currentColor" size={24}/><Star fill="currentColor" size={24}/><Star fill="currentColor" size={24}/><Star fill="currentColor" size={24}/><Star size={24} className="text-gray-300"/>
                </div>
                <p className="text-sm font-semibold text-gray-500">Based on 212 responses</p>
              </div>

              <div className="bg-white/50 border border-gray-200 rounded-2xl p-6 shadow-sm">
                <h3 className="font-bold text-brand-navy mb-4">Rating Distribution</h3>
                <div className="space-y-3">
                  {DISTRIBUTION.map(dist => (
                    <div key={dist.stars} className="flex items-center gap-3">
                      <div className="flex items-center gap-1 w-12 text-sm font-bold text-gray-600">
                        {dist.stars} <Star size={12} fill="currentColor" className="text-yellow-400"/>
                      </div>
                      <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} animate={{ width: `${dist.pct}%` }} className="h-full bg-brand-purple rounded-full" />
                      </div>
                      <div className="w-8 text-right text-xs font-semibold text-gray-500">{dist.pct}%</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Recent Feedback */}
            <div className="w-full lg:w-2/3">
              <h3 className="font-bold text-brand-navy mb-4 flex items-center gap-2"><Quote size={18} className="text-brand-purple"/> Recent Reviews</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {feedbacks.map(fb => (
                  <div key={fb.id} className="bg-white/60 border border-white rounded-xl p-5 shadow-sm hover:shadow-neu-light transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex gap-0.5 text-yellow-400">
                          {[1,2,3,4,5].map(star => (
                            <Star key={star} size={14} fill={star <= fb.rating ? "currentColor" : "none"} className={star <= fb.rating ? "" : "text-gray-300"} />
                          ))}
                        </div>
                        <span className="text-xs font-semibold text-gray-400 flex items-center gap-1"><Calendar size={10}/> {fb.date}</span>
                      </div>
                      <p className="text-sm text-brand-charcoal font-medium mb-4 italic">"{fb.text}"</p>
                    </div>
                    <p className="text-xs font-bold text-gray-500 text-right">- {fb.author}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'form' && (
          <div className="max-w-xl mx-auto py-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-black text-brand-navy">How did we do?</h2>
              <p className="text-gray-500 mt-2">Your feedback helps us improve our services.</p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-2xl shadow-xl border border-gray-100 text-center">
              <div>
                <p className="text-sm font-bold text-gray-700 mb-4">Rate your experience</p>
                <div className="flex justify-center gap-2">
                  {[1,2,3,4,5].map(star => (
                    <button
                      key={star}
                      type="button"
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setNewFeedback({...newFeedback, rating: star})}
                      className="focus:outline-none transition-transform hover:scale-110"
                    >
                      <Star 
                        size={48} 
                        fill={(hoverRating || newFeedback.rating) >= star ? "#FBBF24" : "transparent"} 
                        className={(hoverRating || newFeedback.rating) >= star ? "text-yellow-400" : "text-gray-200"}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-left text-sm font-bold text-gray-700 mb-1">Share your thoughts (Optional)</label>
                <textarea rows="4" value={newFeedback.text} onChange={e => setNewFeedback({...newFeedback, text: e.target.value})} className="w-full p-4 border border-gray-200 rounded-xl focus:border-brand-purple outline-none text-sm" placeholder="What did you like? What can we do better?" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Email (Optional)</label>
                  <input type="email" value={newFeedback.email} onChange={e => setNewFeedback({...newFeedback, email: e.target.value})} className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm" placeholder="For follow-ups" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Phone (Optional)</label>
                  <input type="tel" value={newFeedback.phone} onChange={e => setNewFeedback({...newFeedback, phone: e.target.value})} className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm" placeholder="For follow-ups" />
                </div>
              </div>

              <button type="submit" className="w-full py-4 bg-brand-navy text-white font-black text-lg rounded-xl hover:bg-brand-purple transition-all shadow-neu-dark mt-4">
                Submit Feedback
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};

export default CustomerFeedback;
