import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import MobileBlocker from './MobileBlocker';
import {
  LayoutDashboard, CircleDollarSign, Handshake, Users, PackageSearch,
  LineChart, Megaphone, FileText, CalendarDays, Zap, UserCog, Settings,
  LifeBuoy, Globe, ChevronRight, X, Home
} from 'lucide-react';
import CommandBar from './CommandBar';

// ─── FULL NAVIGATION TREE ───────────────────────────────────────────────────
const NAV_TREE = [
  {
    id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard, basePath: '/app/dashboard',
    subpages: [
      { name: 'Main Dashboard', path: '/app/dashboard' },
      { name: 'Performance Dashboard', path: '/app/dashboard/performance' },
      { name: 'Cron Jobs', path: '/app/dashboard/cron' },
      { name: 'Feature Flags', path: '/app/dashboard/flags' },
    ],
  },
  {
    id: 'sales', name: 'Sales', icon: CircleDollarSign, basePath: '/app/sales',
    subpages: [
      { name: 'Billing / POS', path: '/app/sales/billing' },
      { name: 'Quotation Builder', path: '/app/sales/quotation' },
      { name: 'Delivery Challan', path: '/app/sales/delivery-challan' },
      { name: 'Returns & Refunds', path: '/app/sales/returns' },
      { name: 'Coupon Manager', path: '/app/sales/coupons' },
      { name: 'Bulk Price Update', path: '/app/sales/bulk-price' },
      { name: 'Upsell Engine', path: '/app/sales/upsell' },
      { name: 'Commission Payout', path: '/app/sales/commission' },
    ],
  },
  {
    id: 'crm', name: 'CRM', icon: Handshake, basePath: '/app/crm',
    subpages: [
      { name: 'Leads Kanban', path: '/app/crm/leads' },
      { name: 'Deals Pipeline', path: '/app/crm/deals' },
      { name: 'Sales Forecast', path: '/app/crm/forecast' },
      { name: 'Customer 360', path: '/app/crm/customer-360' },
      { name: 'Target Board', path: '/app/crm/targets' },
      { name: 'A/B Testing', path: '/app/crm/ab-testing' },
    ],
  },
  {
    id: 'customers', name: 'Customers', icon: Users, basePath: '/app/customers',
    subpages: [
      { name: 'Database', path: '/app/customers/database' },
      { name: 'Credit Ledger', path: '/app/customers/credit' },
      { name: 'Feedback', path: '/app/customers/feedback' },
      { name: 'Appointment Booking', path: '/app/customers/appointments' },
      { name: 'Credit Application', path: '/app/customers/credit-application' },
      { name: 'Segment Analyser', path: '/app/customers/segment-analyser' },
      { name: 'Multi-Currency Invoice', path: '/app/finance/multi-currency' },
      { name: 'Loyalty Program', path: '/app/customers/loyalty' },
    ],
  },
  {
    id: 'inventory', name: 'Inventory', icon: PackageSearch, basePath: '/app/inventory',
    subpages: [
      { name: 'Products', path: '/app/inventory/products' },
      { name: 'Batch Tracking', path: '/app/inventory/batch' },
      { name: 'Stock Transfer', path: '/app/inventory/transfer' },
      { name: 'Procurement', path: '/app/inventory/procurement' },
      { name: 'Warehouse', path: '/app/inventory/warehouse' },
      { name: 'Manufacturing BOM', path: '/app/inventory/bom' },
      { name: 'Godown Layout', path: '/app/inventory/godown' },
      { name: 'Loading/Unloading Log', path: '/app/inventory/movement-log' },
      { name: 'Asset Tracking', path: '/app/inventory/assets' },
      { name: 'Fleet Management', path: '/app/inventory/fleet' },
      { name: 'Route Planner', path: '/app/inventory/routing' },
      { name: 'Product Comparison', path: '/app/inventory/compare' },
    ],
  },
  {
    id: 'finance', name: 'Finance', icon: LineChart, basePath: '/app/finance',
    subpages: [
      { name: 'Dashboard', path: '/app/finance/dashboard' },
      { name: 'Petty Cash', path: '/app/finance/petty-cash' },
      { name: 'Bank Reconciliation', path: '/app/finance/bank-reco' },
      { name: 'Loan Manager', path: '/app/finance/loans' },
      { name: 'Expense Approval', path: '/app/finance/expense-approval' },
      { name: 'TDS Management', path: '/app/finance/tds' },
      { name: 'Fixed Assets', path: '/app/finance/fixed-assets' },
    ],
  },
  {
    id: 'marketing', name: 'Marketing', icon: Megaphone, basePath: '/app/marketing',
    subpages: [
      { name: 'Campaigns', path: '/app/marketing/campaigns' },
      { name: 'Communication Inbox', path: '/app/marketing/inbox' },
    ],
  },
  {
    id: 'reports', name: 'Reports', icon: FileText, basePath: '/app/reports',
    subpages: [
      { name: 'Reports', path: '/app/reports/dashboard' },
      { name: 'Schema Viewer', path: '/app/reports/schema' },
    ],
  },
  {
    id: 'activities', name: 'Activities', icon: CalendarDays, basePath: '/app/activities',
    subpages: [
      { name: 'Calendar View', path: '/app/activities/calendar' },
      { name: 'Task Board', path: '/app/activities/tasks' },
    ],
  },
  {
    id: 'automation', name: 'Automation', icon: Zap, basePath: '/app/automation',
    subpages: [
      { name: 'Rules', path: '/app/automation/rules' },
      { name: 'Workflow Builder', path: '/app/automation/builder' },
    ],
  },
  {
    id: 'team', name: 'Team', icon: UserCog, basePath: '/app/team',
    subpages: [
      { name: 'Management', path: '/app/team/management' },
      { name: 'Role Customizer', path: '/app/team/roles' },
      { name: 'Session Manager', path: '/app/settings/sessions' },
      { name: 'IP Whitelist', path: '/app/settings/ip-whitelist' },
      { name: 'Data Retention Policy', path: '/app/settings/retention' },
    ],
  },
  {
    id: 'settings', name: 'Settings', icon: Settings, basePath: '/app/settings',
    subpages: [
      { name: 'Business Settings', path: '/app/settings/business' },
      { name: 'Backup & Restore', path: '/app/settings/backup' },
      { name: 'Import/Export', path: '/app/settings/import-export' },
      { name: 'Audit Trail', path: '/app/settings/audit' },
      { name: 'Demo Data Generator', path: '/app/settings/demo-data' },
      { name: 'Encrypted Backups', path: '/app/settings/encrypted-backups' },
    ],
  },
  {
    id: 'support', name: 'Support', icon: LifeBuoy, basePath: '/app/support',
    subpages: [
      { name: 'Desk', path: '/app/support/desk' },
      { name: 'Field Sales', path: '/app/support/field' },
      { name: 'Subscription Billing', path: '/app/support/billing' },
      { name: 'Vendor Portal', path: '/app/portals/vendor' },
      { name: 'Target & Quotas', path: '/app/support/targets-quotas' },
      { name: 'Service SLA', path: '/app/support/sla' },
    ],
  },
  {
    id: 'global', name: 'Global', icon: Globe, basePath: '/app/settings/currency',
    subpages: [
      { name: 'Global Currency', path: '/app/settings/currency' },
    ],
  },
];


// ─── MAIN LAYOUT ─────────────────────────────────────────────────────────────
const MainLayout = () => {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
  const [expandedModuleId, setExpandedModuleId] = useState(null);
  const [expandTimeout, setExpandTimeout] = useState(null);
  
  const location = useLocation();
  const navigate = useNavigate();

  // Determine active module from current path
  const activeModule = NAV_TREE.find(m =>
    location.pathname === m.basePath ||
    location.pathname.startsWith(m.basePath + '/')
  );

  // Auto-expand the active module's accordion when sidebar opens
  useEffect(() => {
    if (isSidebarExpanded && activeModule && !expandedModuleId) {
      setExpandedModuleId(activeModule.id);
    }
  }, [isSidebarExpanded, activeModule, expandedModuleId]);

  const handleMouseEnter = () => {
    if (expandTimeout) clearTimeout(expandTimeout);
    setIsSidebarExpanded(true);
  };

  const handleMouseLeave = () => {
    const t = setTimeout(() => {
      setIsSidebarExpanded(false);
      setExpandedModuleId(null); // Reset accordion state when collapsed
    }, 150);
    setExpandTimeout(t);
  };

  const handleModuleClick = (moduleId) => {
    if (!isSidebarExpanded) {
      setIsSidebarExpanded(true);
      setExpandedModuleId(moduleId);
    } else {
      setExpandedModuleId(prev => prev === moduleId ? null : moduleId);
    }
  };

  const handleSubpageClick = useCallback((path, e) => {
    e.stopPropagation();
    navigate(path);
    // Collapse after short delay so animation feels intentional
    setTimeout(() => {
      setIsSidebarExpanded(false);
      setExpandedModuleId(null);
    }, 250);
  }, [navigate]);

  const handleCollapse = (e) => {
    e.stopPropagation();
    setIsSidebarExpanded(false);
    setExpandedModuleId(null);
  };

  return (
    <MobileBlocker>
      <div className="h-screen w-screen bg-transparent flex overflow-hidden relative">

        {/* ── SIDEBAR ── */}
        <div
          className="relative z-30 h-full flex-shrink-0 py-4 pl-4"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <motion.div
            animate={{ width: isSidebarExpanded ? 280 : 68 }}
            transition={{ duration: 0.32, ease: [0.4, 0, 0.2, 1] }}
            className="h-full glass-sidebar flex flex-col overflow-hidden rounded-3xl animate-float"
            style={{ boxShadow: '4px 10px 30px rgba(0,0,0,0.25)' }}
          >
            {/* ── LOGO / HEADER ── */}
            <div className="flex-shrink-0 h-[68px] flex items-center px-4 border-b border-white/8 relative group cursor-pointer hover:bg-white/5 transition-colors" onClick={() => navigate('/app/dashboard')}>
              {/* Logo circle — always visible */}
              <img
                src="/assets/logo.jpeg"
                alt="DOCLIEN Logo"
                className="w-9 h-9 rounded-full object-cover flex-shrink-0 shadow-lg group-hover:opacity-80 transition-opacity duration-200"
                title="DOCLIEN Home"
              />

              {/* Brand name — only shown when expanded */}
              <AnimatePresence>
                {isSidebarExpanded && (
                  <motion.div
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ duration: 0.2, delay: 0.05 }}
                    className="ml-3 flex items-center justify-between flex-1 min-w-0"
                  >
                    <span className="ml-3 font-bold text-white text-xl tracking-wide whitespace-nowrap drop-shadow-md">DOCLIEN</span>
                    <button
                      onClick={handleCollapse}
                      className="text-white/60 hover:text-white transition-colors p-1 rounded ml-2 flex-shrink-0"
                    >
                      <X size={16} />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* ── NAV ITEMS ── */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden py-3 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              {NAV_TREE.map((module) => {
                const Icon = module.icon;
                const isActiveModule = activeModule?.id === module.id;
                const isAccordionOpen = expandedModuleId === module.id && isSidebarExpanded;

                return (
                  <div key={module.id} className="mb-0.5">
                    {/* Module Row */}
                    <button
                      onClick={() => handleModuleClick(module.id)}
                      className={`
                        w-full flex items-center px-[14px] py-2.5 transition-all duration-200 relative group
                        ${isActiveModule
                          ? 'text-white'
                          : 'text-white/70 hover:text-white'
                        }
                      `}
                    >
                      {/* Active indicator bar */}
                      {isActiveModule && (
                        <motion.div
                          layoutId="activeBar"
                          className="absolute left-0 top-1 bottom-1 w-0.5 bg-brand-purple rounded-full"
                        />
                      )}

                      {/* Icon */}
                      <div className={`
                        flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 shadow-neu-inset-dark
                        ${isActiveModule
                          ? 'bg-brand-purple/40 text-white shadow-none border border-brand-purple/50'
                          : 'group-hover:text-brand-yellow group-hover:bg-white/10'
                        }
                      `}>
                        <Icon size={20} strokeWidth={isActiveModule ? 2.5 : 2} />
                      </div>

                      {/* Module label + chevron */}
                      <AnimatePresence>
                        {isSidebarExpanded && (
                          <motion.div
                            initial={{ opacity: 0, x: -6 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -6 }}
                            transition={{ duration: 0.18, delay: 0.04 }}
                            className="ml-3 flex items-center justify-between flex-1 min-w-0"
                          >
                            <span className={`text-base font-bold whitespace-nowrap ${isActiveModule ? 'text-white drop-shadow-md' : 'text-white/90'}`}>
                              {module.name}
                            </span>
                            <motion.div
                              animate={{ rotate: isAccordionOpen ? 90 : 0 }}
                              transition={{ duration: 0.2 }}
                            >
                              <ChevronRight size={14} className="text-white/50 ml-2 flex-shrink-0" />
                            </motion.div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </button>

                    {/* Subpages Accordion */}
                    <AnimatePresence>
                      {isAccordionOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: 'easeInOut' }}
                          className="overflow-hidden ml-[14px] pl-[22px] border-l border-brand-charcoal/10"
                        >
                          {module.subpages.map((sub) => {
                            const isSubActive = location.pathname === sub.path || location.pathname.startsWith(sub.path + '/');
                            return (
                              <button
                                key={sub.path}
                                onClick={(e) => handleSubpageClick(sub.path, e)}
                                className={`
                                  w-full text-left py-2.5 px-3 rounded-lg text-sm font-semibold transition-all duration-200 block mb-0.5 whitespace-nowrap
                                  ${isSubActive
                                    ? 'bg-brand-purple/40 text-white drop-shadow-md border border-brand-purple/30'
                                    : 'text-white/70 hover:text-white hover:bg-white/10 hover:translate-x-1'
                                  }
                                `}
                              >
                                {isSubActive && <span className="mr-2 text-brand-yellow">›</span>}
                                {sub.name}
                              </button>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* ── USER FOOTER ── */}
            <div className="flex-shrink-0 border-t border-white/8 px-[14px] py-3 cursor-pointer hover:bg-white/5 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-brand-navy/60 border border-white/10 flex items-center justify-center flex-shrink-0 overflow-hidden">
                  <img src="/assets/logo.jpeg" alt="user" className="w-full h-full object-cover opacity-80" />
                </div>
                <AnimatePresence>
                  {isSidebarExpanded && (
                    <motion.div
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -6 }}
                      transition={{ duration: 0.18 }}
                      className="min-w-0 flex-1 flex items-center justify-between"
                    >
                      <div className="flex-1 min-w-0 pr-2">
                        <p className="text-white text-sm font-bold whitespace-nowrap drop-shadow-md">Admin User</p>
                        <p className="text-brand-yellow text-xs font-semibold whitespace-nowrap">Workspace Owner</p>
                      </div>
                      <Settings size={18} className="text-white/70 hover:text-white transition-colors" onClick={(e) => handleSubpageClick('/app/settings/business', e)} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── MAIN CONTENT ── */}
        <motion.div
          className="flex-1 min-w-0 h-full flex flex-col overflow-hidden"
          transition={{ duration: 0.32, ease: [0.4, 0, 0.2, 1] }}
        >
          {/* Topbar */}
          <header 
            className="flex-shrink-0 h-[72px] glass-panel m-4 mb-0 flex items-center justify-between px-6 z-10 rounded-3xl animate-float border border-white/20"
            style={{ animationDelay: '0.5s', boxShadow: '0 8px 32px rgba(0,0,0,0.15)' }}
          >
            <div className="flex items-center gap-3 text-base text-white/90">
              <Home size={18} className="cursor-pointer hover:text-white transition-colors drop-shadow-sm" onClick={() => navigate('/app/dashboard')} />
              <span className="text-white/50 font-light">/</span>
              <span className="font-bold text-white text-lg capitalize cursor-pointer hover:text-brand-yellow transition-colors drop-shadow-sm" onClick={() => navigate(activeModule?.basePath || '/app/dashboard')}>
                {activeModule?.name || 'Dashboard'}
              </span>
              {location.pathname.includes('/') && location.pathname.split('/').length > 2 && (
                <>
                  <span className="text-white/50 font-light">/</span>
                  <span className="text-brand-yellow font-bold text-lg capitalize drop-shadow-sm">
                    {location.pathname.split('/').pop()?.replace(/-/g, ' ')}
                  </span>
                </>
              )}
            </div>
            <div className="flex items-center gap-3">
              <CommandBar />
            </div>
          </header>

          {/* Page Content */}
          <main className="flex-1 overflow-y-auto overflow-x-hidden relative">
            <div className="absolute inset-0 p-6">
              <Outlet />
            </div>
          </main>
        </motion.div>

      </div>
    </MobileBlocker>
  );
};

export default MainLayout;
