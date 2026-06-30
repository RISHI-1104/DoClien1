import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Search, Sparkles, Mic, Loader2, CornerDownLeft, Eye, X } from 'lucide-react';
import { parseCommandWithGemini } from '../../utils/gemini';
import toast from 'react-hot-toast';

// Comprehensive routes list for Spotlight search
const AVAILABLE_ROUTES = [
  // Dashboard
  { name: 'Dashboard Main', path: '/app/dashboard', category: 'Dashboard' },
  { name: 'Performance Dashboard', path: '/app/dashboard/performance', category: 'Dashboard' },
  { name: 'Cron Jobs Manager', path: '/app/dashboard/cron', category: 'Dashboard' },
  { name: 'Feature Flags Control', path: '/app/dashboard/flags', category: 'Dashboard' },
  
  // Sales
  { name: 'Billing / POS System', path: '/app/sales/billing', category: 'Sales' },
  { name: 'Quotation Builder', path: '/app/sales/quotation', category: 'Sales' },
  { name: 'Delivery Challan', path: '/app/sales/delivery-challan', category: 'Sales' },
  { name: 'Returns & Refunds', path: '/app/sales/returns', category: 'Sales' },
  { name: 'Bulk Price Update', path: '/app/sales/bulk-price', category: 'Sales' },
  { name: 'Coupon Manager', path: '/app/sales/coupons', category: 'Sales' },
  { name: 'Upsell Engine', path: '/app/sales/upsell', category: 'Sales' },
  { name: 'Commission Payout', path: '/app/sales/commission', category: 'Sales' },
  
  // CRM
  { name: 'Leads Kanban Board', path: '/app/crm/leads', category: 'CRM' },
  { name: 'Deals Pipeline', path: '/app/crm/deals', category: 'CRM' },
  { name: 'Sales Forecast', path: '/app/crm/forecast', category: 'CRM' },
  { name: 'Customer 360 Profile', path: '/app/crm/customer-360', category: 'CRM' },
  { name: 'Target Board', path: '/app/crm/targets', category: 'CRM' },
  { name: 'A/B Testing Panel', path: '/app/crm/ab-testing', category: 'CRM' },

  // Customers
  { name: 'Customers Database', path: '/app/customers/database', category: 'Customers' },
  { name: 'Credit Ledger', path: '/app/customers/credit', category: 'Customers' },
  { name: 'Feedback & Reviews', path: '/app/customers/feedback', category: 'Customers' },
  { name: 'Appointment Booking', path: '/app/customers/appointments', category: 'Customers' },
  { name: 'Credit Application Form', path: '/app/customers/credit-application', category: 'Customers' },
  { name: 'Segment Analyser (RFM)', path: '/app/customers/segment-analyser', category: 'Customers' },
  { name: 'Loyalty Program Rules', path: '/app/customers/loyalty', category: 'Customers' },

  // Inventory
  { name: 'Products Catalog', path: '/app/inventory/products', category: 'Inventory' },
  { name: 'Batch Tracking', path: '/app/inventory/batch', category: 'Inventory' },
  { name: 'Stock Transfer logs', path: '/app/inventory/transfer', category: 'Inventory' },
  { name: 'Procurement Orders', path: '/app/inventory/procurement', category: 'Inventory' },
  { name: 'Warehouse Bins', path: '/app/inventory/warehouse', category: 'Inventory' },
  { name: 'Godown Layout Heatmap', path: '/app/inventory/godown', category: 'Inventory' },
  { name: 'Loading/Unloading Logs', path: '/app/inventory/movement-log', category: 'Inventory' },
  { name: 'Asset Tracking Register', path: '/app/inventory/assets', category: 'Inventory' },
  { name: 'Fleet Management Hub', path: '/app/inventory/fleet', category: 'Inventory' },
  { name: 'Route Optimization Planner', path: '/app/inventory/routing', category: 'Inventory' },
  { name: 'Product Comparison Matrix', path: '/app/inventory/compare', category: 'Inventory' },

  // Finance
  { name: 'Multi-Currency Invoice Creator', path: '/app/finance/multi-currency', category: 'Finance' },
  { name: 'Fixed Assets Depreciation', path: '/app/finance/fixed-assets', category: 'Finance' },
  { name: 'Petty Cash Ledger', path: '/app/finance/petty-cash', category: 'Finance' },
  { name: 'Bank Reconciliation', path: '/app/finance/bank-reco', category: 'Finance' },

  // Settings
  { name: 'Business Settings config', path: '/app/settings/business', category: 'Settings' },
  { name: 'Backup & Restore Control', path: '/app/settings/backup', category: 'Settings' },
  { name: 'Demo Data Generator', path: '/app/settings/demo-data', category: 'Settings' },
  { name: 'Encrypted Backups Settings', path: '/app/settings/encrypted-backups', category: 'Settings' },
  { name: 'Global Currency exchange', path: '/app/settings/currency', category: 'Settings' },
  { name: 'Session Manager logins', path: '/app/settings/sessions', category: 'Settings' },
  { name: 'IP Whitelist Rules', path: '/app/settings/ip-whitelist', category: 'Settings' },
  { name: 'Data Retention Policy', path: '/app/settings/retention', category: 'Settings' },

  // Support
  { name: 'Vendor Portal Self-Service', path: '/app/portals/vendor', category: 'Support' },
  { name: 'Target & Quotas Team goals', path: '/app/support/targets-quotas', category: 'Support' }
];

const SUGGESTIONS = [
  "Navigate to POS billing",
  "Show me my leads",
  "Open inventory management",
  "Go to the performance dashboard"
];

const CommandBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const navigate = useNavigate();

  // Filter routes based on query
  const filteredRoutes = query.trim()
    ? AVAILABLE_ROUTES.filter(r => 
        r.name.toLowerCase().includes(query.toLowerCase()) || 
        r.category.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5)
    : [];

  const showSuggestions = !query.trim();

  // Reset active item when filter changes
  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  // Handle Ctrl+K shortcut
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Handle Arrow navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyboardNavigation = (e) => {
      const itemCount = showSuggestions ? SUGGESTIONS.length : filteredRoutes.length;
      if (itemCount === 0) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex(prev => (prev + 1) % itemCount);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex(prev => (prev - 1 + itemCount) % itemCount);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (showSuggestions) {
          handleSelectSuggestion(SUGGESTIONS[activeIndex]);
        } else {
          handleSelectRoute(filteredRoutes[activeIndex]);
        }
      }
    };

    window.addEventListener('keydown', handleKeyboardNavigation);
    return () => window.removeEventListener('keydown', handleKeyboardNavigation);
  }, [isOpen, activeIndex, filteredRoutes, showSuggestions]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current.focus(), 80);
    }
  }, [isOpen]);

  const handleSelectRoute = (route) => {
    toast.success(`Navigating to ${route.name}`);
    navigate(route.path);
    setIsOpen(false);
    setQuery('');
  };

  const handleSelectSuggestion = (sug) => {
    setQuery(sug);
    processCommand(sug);
  };

  const processCommand = async (commandToProcess) => {
    if (!commandToProcess.trim()) return;
    
    setIsProcessing(true);
    try {
      const result = await parseCommandWithGemini(commandToProcess, AVAILABLE_ROUTES);
      if (result.action === 'navigate' && result.path) {
        toast.success(result.message || `Navigating to ${result.path}`);
        navigate(result.path);
        setIsOpen(false);
        setQuery('');
      } else {
        toast('Command not recognized or supported yet.', { icon: '🤔' });
      }
    } catch (error) {
      toast.error('Failed to process AI command.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    if (!showSuggestions && filteredRoutes.length > 0) {
      handleSelectRoute(filteredRoutes[activeIndex]);
    } else {
      processCommand(query);
    }
  };

  const handleVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast.error('Voice input is not supported in this browser.');
      return;
    }
    
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    
    recognition.onstart = () => {
      setIsListening(true);
      toast('Listening...', { icon: '🎤' });
    };
    
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setQuery(transcript);
      processCommand(transcript);
    };
    
    recognition.onerror = () => {
      setIsListening(false);
      toast.error('Voice input failed.');
    };
    
    recognition.onend = () => {
      setIsListening(false);
    };
    
    recognition.start();
  };

  // Render modal content inside React Portal
  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-start justify-center pt-[12vh]">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-brand-navy/60 backdrop-blur-md"
          />
          
          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl px-4"
          >
            <div className="bg-[#1E2A3A] rounded-2xl border border-white/10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.6)] overflow-hidden flex flex-col max-h-[70vh]">
              {/* Input section */}
              <form onSubmit={handleSubmit} className="flex items-center p-4 border-b border-white/8 bg-white/2">
                <Search className="w-5 h-5 text-white/40 ml-1 mr-3 shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Type a page name or AI command..."
                  className="flex-1 bg-transparent border-none text-white text-base outline-none placeholder-white/30"
                  disabled={isProcessing}
                />
                
                {isProcessing ? (
                  <Loader2 className="w-5 h-5 text-brand-purple animate-spin" />
                ) : (
                  <div className="flex items-center gap-1.5">
                    <button 
                      type="button" 
                      onClick={handleVoiceInput}
                      className={`p-2 rounded-lg transition-colors ${isListening ? 'bg-red-500/20 text-red-400' : 'text-white/40 hover:text-white hover:bg-white/5'}`}
                      title="Voice Command"
                    >
                      <Mic className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      className="p-2 rounded-lg text-white/30 hover:text-white hover:bg-white/5"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </form>
              
              {/* Content lists */}
              <div className="overflow-y-auto max-h-[45vh] p-3 space-y-4" ref={listRef}>
                {/* Suggestions List */}
                {showSuggestions && (
                  <div>
                    <span className="block text-[10px] font-bold text-white/30 uppercase tracking-widest px-3 mb-2">AI Suggestions</span>
                    <div className="space-y-0.5">
                      {SUGGESTIONS.map((sug, i) => (
                        <div 
                          key={i} 
                          onClick={() => handleSelectSuggestion(sug)}
                          className={`px-3 py-2.5 text-sm rounded-xl cursor-pointer transition-all flex items-center justify-between ${
                            activeIndex === i 
                              ? 'bg-brand-purple/20 text-white font-bold border-l-4 border-brand-purple pl-2' 
                              : 'text-white/70 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <Sparkles className={`w-4 h-4 ${activeIndex === i ? 'text-brand-purple' : 'text-white/20'}`} />
                            {sug}
                          </div>
                          {activeIndex === i && <span className="text-[10px] bg-brand-purple/40 text-brand-purple px-2 py-0.5 rounded-full font-bold">AI Run</span>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Filtered Search Results */}
                {!showSuggestions && filteredRoutes.length > 0 && (
                  <div>
                    <span className="block text-[10px] font-bold text-white/30 uppercase tracking-widest px-3 mb-2">Pages Found</span>
                    <div className="space-y-0.5">
                      {filteredRoutes.map((route, i) => (
                        <div 
                          key={route.path} 
                          onClick={() => handleSelectRoute(route)}
                          className={`px-3 py-2.5 text-sm rounded-xl cursor-pointer transition-all flex items-center justify-between ${
                            activeIndex === i 
                              ? 'bg-brand-purple/20 text-white font-bold border-l-4 border-brand-purple pl-2' 
                              : 'text-white/70 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <Search className={`w-4 h-4 ${activeIndex === i ? 'text-brand-purple' : 'text-white/20'}`} />
                            <div>
                              <p className="font-bold text-white text-sm">{route.name}</p>
                              <p className="text-[10px] text-white/40">{route.path}</p>
                            </div>
                          </div>
                          <span className="text-[10px] bg-white/10 text-white/60 px-2 py-0.5 rounded-full font-semibold">{route.category}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Empty State */}
                {!showSuggestions && filteredRoutes.length === 0 && (
                  <div className="text-center py-8 text-white/40 flex flex-col items-center justify-center gap-2">
                    <Sparkles className="w-8 h-8 text-white/10 animate-bounce" />
                    <p className="text-sm font-semibold">No pages matching query.</p>
                    <p className="text-xs text-white/30">Hit Enter to run as AI voice/text command.</p>
                  </div>
                )}
              </div>

              {/* Bottom Hotkey Bar */}
              <div className="px-5 py-3 border-t border-white/8 bg-white/2 flex justify-between items-center text-xs text-white/40 font-medium">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1"><kbd className="px-1.5 py-0.5 bg-white/10 rounded font-semibold">↑↓</kbd> Navigate</span>
                  <span className="flex items-center gap-1"><kbd className="px-1.5 py-0.5 bg-white/10 rounded font-semibold"><CornerDownLeft size={10} /></kbd> Select</span>
                </div>
                <div className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 bg-white/10 rounded font-semibold">ESC</kbd> Close
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      {/* Global Shortcut Trigger Button (Visible on UI) */}
      <div 
        onClick={() => setIsOpen(true)}
        className="relative group cursor-pointer w-64"
      >
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-brand-purple">
          <Search size={15} />
        </div>
        <div className="pl-9 pr-3 py-2 text-xs rounded-xl w-full text-white/60 bg-white/8 border border-white/15 hover:bg-white/12 hover:border-white/25 transition-all flex items-center justify-between shadow-sm">
          <span>Search command or page...</span>
          <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[9px] font-bold text-white/40 bg-white/10 rounded border border-white/5">
            Ctrl+K
          </kbd>
        </div>
      </div>

      {/* Render via Portal at document.body level */}
      {createPortal(modalContent, document.body)}
    </>
  );
};


export default CommandBar;
