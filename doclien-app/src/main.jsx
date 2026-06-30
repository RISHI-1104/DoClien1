import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import BackgroundVideoLayer from './components/layout/BackgroundVideoLayer';
import { Provider } from 'react-redux';
import { store } from './store/store';
import { Toaster } from 'react-hot-toast';
import './index.css';

// Auth & Layout
import AuthLayout from './pages/Auth/AuthLayout';
import Login from './pages/Auth/Login';
import Signup from './pages/Auth/Signup';
import ForgotPassword from './pages/Auth/ForgotPassword';
import Onboarding from './pages/Onboarding/Onboarding';
import MainLayout from './components/layout/MainLayout';
import ModulePlaceholder from './components/layout/ModulePlaceholder';
import Landing from './pages/Landing';
import Intro from './pages/Intro';
import Loading from './pages/Loading';

// Dashboard
import Dashboard from './pages/Dashboard/Dashboard';
import PerformanceDashboard from './pages/Dashboard/PerformanceDashboard';
import CronJobs from './pages/Dashboard/CronJobs';
import FeatureFlags from './pages/Dashboard/FeatureFlags';
import Compliance from './pages/Dashboard/Compliance';
import DataAnonymizer from './pages/Dashboard/DataAnonymizer';

// Sales
import Billing from './pages/Sales/Billing';
import QuotationBuilder from './pages/Sales/QuotationBuilder';
import DeliveryChallan from './pages/Sales/DeliveryChallan';
import ReturnsRefunds from './pages/Sales/ReturnsRefunds';
import BulkPriceUpdate from './pages/Sales/BulkPriceUpdate';
import CouponManager from './pages/Sales/CouponManager';
import UpsellEngine from './pages/Sales/UpsellEngine';
import CommissionPayout from './pages/Sales/CommissionPayout';

// CRM
import LeadsKanban from './pages/CRM/LeadsKanban';
import DealsPipeline from './pages/CRM/DealsPipeline';
import SalesForecast from './pages/CRM/SalesForecast';
import TargetBoard from './pages/CRM/TargetBoard';
import AbTesting from './pages/CRM/AbTesting';
import Customer360 from './pages/CRM/Customer360';

// Customers
import CustomersDatabase from './pages/Customers/CustomersDatabase';
import CreditLedger from './pages/Customers/CreditLedger';
import LoyaltyProgram from './pages/Customers/LoyaltyProgram';
import CustomerSegments from './pages/Customers/CustomerSegments';
import CommunicationLog from './pages/Customers/CommunicationLog';
import Products from './pages/Customers/Products';
import StockMovement from './pages/Customers/StockMovement';
import ReorderAlerts from './pages/Customers/ReorderAlerts';
import CreditApplication from './pages/Customers/CreditApplication';
import CustomerFeedback from './pages/Customers/CustomerFeedback';
import CustomerSegmentAnalyser from './pages/Customers/CustomerSegmentAnalyser';
import AppointmentBooking from './pages/Customers/AppointmentBooking';
import CustomerOnboarding from './pages/Customers/CustomerOnboarding';
import CreditScoreboard from './pages/Customers/CreditScoreboard';

// Inventory (Phase 8)
import BatchTracking from './pages/Inventory/BatchTracking';
import StockTransfer from './pages/Inventory/StockTransfer';
import Procurement from './pages/Inventory/Procurement';
import Warehouse from './pages/Inventory/Warehouse';
import GodownLayout from './pages/Inventory/GodownLayout';
import LoadingUnloadingLog from './pages/Inventory/LoadingUnloadingLog';
import AssetTracking from './pages/Inventory/AssetTracking';
import FleetManagement from './pages/Inventory/FleetManagement';
import RoutePlanner from './pages/Inventory/RoutePlanner';
import ManufacturingBom from './pages/Inventory/ManufacturingBom';
import ProductComparison from './pages/Inventory/ProductComparison';

// Finance
import FinanceDashboard from './pages/Finance/FinanceDashboard';
import TdsManagement from './pages/Finance/TdsManagement';
import MultiCurrencyInvoice from './pages/Finance/MultiCurrencyInvoice';
import PettyCash from './pages/Finance/PettyCash';
import BankReconciliation from './pages/Finance/BankReconciliation';
import FixedAssets from './pages/Finance/FixedAssets';
import LoanManager from './pages/Finance/LoanManager';
import ExpenseApproval from './pages/Finance/ExpenseApproval';
import Invoices from './pages/Finance/Invoices';

// Activities
import CalendarView from './pages/Activities/CalendarView';
import TaskBoard from './pages/Activities/TaskBoard';

// Marketing & Communication
import CampaignManager from './pages/Marketing/CampaignManager';
import UnifiedInbox from './pages/Marketing/UnifiedInbox';

// Support
import SupportDesk from './pages/Support/SupportDesk';
import TargetQuotas from './pages/Support/TargetQuotas';

// Reports & Analytics
import ReportsMain from './pages/Reports/ReportsMain';
import SchemaViewer from './pages/Reports/SchemaViewer';

// Settings & Admin
import AutomationRules from './pages/Automation/AutomationRules';
import AutomationBuilder from './pages/Automation/AutomationBuilder';

// Team
import TeamManagement from './pages/Team/TeamManagement';
import RoleCustomizer from './pages/Team/RoleCustomizer';

// Settings
import BusinessSettings from './pages/Settings/BusinessSettings';
import BackupRestore from './pages/Settings/BackupRestore';
import SessionManager from './pages/Settings/SessionManager';
import IpWhitelist from './pages/Settings/IpWhitelist';
import AuditTrailViewer from './pages/Settings/AuditTrailViewer';
import DataRetentionPolicy from './pages/Settings/DataRetentionPolicy';
import ImportExport from './pages/Settings/ImportExport';
import DemoDataGenerator from './pages/Settings/DemoDataGenerator';
import GlobalCurrency from './pages/Settings/GlobalCurrency';
import EncryptedBackups from './pages/Settings/EncryptedBackups';

// Sales & Portals
import FieldSales from './pages/Sales/FieldSales';
import VendorPortal from './pages/Portals/VendorPortal';
import SubscriptionManager from './pages/Finance/SubscriptionManager';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <Toaster 
          position="top-center"
          toastOptions={{
            style: {
              background: '#1E2A3A',
              color: '#fff',
              borderRadius: '12px',
              padding: '16px',
              boxShadow: '10px 10px 20px rgba(0, 0, 0, 0.2), -10px -10px 20px rgba(255, 255, 255, 0.05)',
              fontWeight: 600,
              fontSize: '14px',
            },
            success: { iconTheme: { primary: '#7C3AED', secondary: '#fff' } },
            error: { iconTheme: { primary: '#F44336', secondary: '#fff' } },
          }}
        />
        <BackgroundVideoLayer />
        <Routes>
          {/* Initial Loading Screen */}
          <Route path="/" element={<Loading />} />
          
          {/* Landing Page */}
          <Route path="/landing" element={<Landing />} />
          <Route path="/intro" element={<Intro />} />

          {/* Auth routes */}
          <Route path="/auth" element={<AuthLayout />}>
            <Route index element={<Navigate to="/auth/login" replace />} />
            <Route path="login" element={<Login />} />
            <Route path="signup" element={<Signup />} />
            <Route path="forgot-password" element={<ForgotPassword />} />
          </Route>

          {/* Onboarding */}
          <Route path="/onboarding" element={<Onboarding />} />

          {/* ─── MAIN APP WITH SIDEBAR ─── */}
          <Route path="/app" element={<MainLayout />}>
            <Route index element={<Navigate to="/app/dashboard" replace />} />

            {/* Dashboard */}
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="dashboard/performance" element={<PerformanceDashboard />} />
            <Route path="dashboard/cron" element={<CronJobs />} />
            <Route path="dashboard/flags" element={<FeatureFlags />} />
            <Route path="dashboard/compliance" element={<Compliance />} />
            <Route path="dashboard/anonymizer" element={<DataAnonymizer />} />

            {/* Sales */}
            <Route path="sales/billing" element={<Billing />} />
            <Route path="sales/quotation" element={<QuotationBuilder />} />
            <Route path="sales/delivery-challan" element={<DeliveryChallan />} />
            <Route path="sales/returns" element={<ReturnsRefunds />} />
            <Route path="sales/bulk-price" element={<BulkPriceUpdate />} />
            <Route path="sales/coupons" element={<CouponManager />} />
            <Route path="sales/upsell" element={<UpsellEngine />} />
            <Route path="sales/commission" element={<CommissionPayout />} />
            <Route path="sales/*" element={<ModulePlaceholder moduleName="Sales" />} />

            {/* CRM */}
            <Route path="crm/leads" element={<LeadsKanban />} />
            <Route path="crm/deals" element={<DealsPipeline />} />
            <Route path="crm/forecast" element={<SalesForecast />} />
            <Route path="crm/targets" element={<TargetBoard />} />
            <Route path="crm/ab-testing" element={<AbTesting />} />
            <Route path="crm/customer-360" element={<Customer360 />} />
            <Route path="crm/*" element={<ModulePlaceholder moduleName="CRM" />} />

            {/* Customers */}
            <Route path="customers/database" element={<CustomersDatabase />} />
            <Route path="customers/credit" element={<CreditLedger />} />
            <Route path="customers/loyalty" element={<LoyaltyProgram />} />
            <Route path="customers/segments" element={<CustomerSegments />} />
            <Route path="customers/communication" element={<CommunicationLog />} />
            <Route path="customers/credit-application" element={<CreditApplication />} />
            <Route path="customers/feedback" element={<CustomerFeedback />} />
            <Route path="customers/segment-analyser" element={<CustomerSegmentAnalyser />} />
            <Route path="customers/appointments" element={<AppointmentBooking />} />
            <Route path="customers/onboarding" element={<CustomerOnboarding />} />
            <Route path="customers/scoreboard" element={<CreditScoreboard />} />
            <Route path="customers/*" element={<ModulePlaceholder moduleName="Customers" />} />

            {/* Inventory */}
            <Route path="inventory/products" element={<Products />} />
            <Route path="inventory/stock" element={<StockMovement />} />
            <Route path="inventory/alerts" element={<ReorderAlerts />} />
            <Route path="inventory/batch" element={<BatchTracking />} />
            <Route path="inventory/transfer" element={<StockTransfer />} />
            <Route path="inventory/procurement" element={<Procurement />} />
            <Route path="inventory/warehouse" element={<Warehouse />} />
            <Route path="inventory/godown" element={<GodownLayout />} />
            <Route path="inventory/movement-log" element={<LoadingUnloadingLog />} />
            <Route path="inventory/assets" element={<AssetTracking />} />
            <Route path="inventory/fleet" element={<FleetManagement />} />
            <Route path="inventory/routing" element={<RoutePlanner />} />
            <Route path="inventory/bom" element={<ManufacturingBom />} />
            <Route path="inventory/compare" element={<ProductComparison />} />
            <Route path="inventory/*" element={<ModulePlaceholder moduleName="Inventory" />} />

            {/* Sales & Portals */}
            <Route path="sales/field" element={<FieldSales />} />
            <Route path="portals/vendor" element={<VendorPortal />} />

            {/* Finance */}
            <Route path="finance/dashboard" element={<FinanceDashboard />} />
            <Route path="finance/invoices" element={<Invoices />} />
            <Route path="finance/tds" element={<TdsManagement />} />
            <Route path="finance/multi-currency" element={<MultiCurrencyInvoice />} />
            <Route path="finance/petty-cash" element={<PettyCash />} />
            <Route path="finance/bank-reco" element={<BankReconciliation />} />
            <Route path="finance/fixed-assets" element={<FixedAssets />} />
            <Route path="finance/loans" element={<LoanManager />} />
            <Route path="finance/expense-approval" element={<ExpenseApproval />} />
            <Route path="finance/*" element={<ModulePlaceholder moduleName="Finance" />} />

            {/* Activities */}
            <Route path="activities/calendar" element={<CalendarView />} />
            <Route path="activities/tasks" element={<TaskBoard />} />
            <Route path="activities/*" element={<ModulePlaceholder moduleName="Activities" />} />

            {/* Automation */}
            <Route path="automation/rules" element={<AutomationRules />} />
            <Route path="automation/builder" element={<AutomationBuilder />} />
            <Route path="automation/*" element={<ModulePlaceholder moduleName="Automation" />} />

            {/* Marketing */}
            <Route path="marketing/campaigns" element={<CampaignManager />} />
            <Route path="marketing/inbox" element={<UnifiedInbox />} />

            {/* Support */}
            <Route path="support/desk" element={<SupportDesk />} />
            <Route path="support/field" element={<FieldSales />} />
            <Route path="support/billing" element={<SubscriptionManager />} />

            {/* Reports */}
            <Route path="reports/dashboard" element={<ReportsMain />} />
            <Route path="reports/schema" element={<SchemaViewer />} />

            {/* Settings & Admin */}
            <Route path="team/management" element={<TeamManagement />} />
            <Route path="team/roles" element={<RoleCustomizer />} />
            <Route path="team/*" element={<ModulePlaceholder moduleName="Team" />} />

            <Route path="settings/business" element={<BusinessSettings />} />
            <Route path="settings/currency" element={<GlobalCurrency />} />
            <Route path="settings/sessions" element={<SessionManager />} />
            <Route path="settings/ip-whitelist" element={<IpWhitelist />} />
            <Route path="settings/audit" element={<AuditTrailViewer />} />
            <Route path="settings/retention" element={<DataRetentionPolicy />} />
            <Route path="settings/backup" element={<BackupRestore />} />
            <Route path="settings/encrypted-backups" element={<EncryptedBackups />} />
            <Route path="settings/import-export" element={<ImportExport />} />
            <Route path="settings/demo-data" element={<DemoDataGenerator />} />
            <Route path="settings/*" element={<ModulePlaceholder moduleName="Settings" />} />

            {/* Support */}
            <Route path="support/desk" element={<SupportDesk />} />
            <Route path="support/targets-quotas" element={<TargetQuotas />} />
            <Route path="support/*" element={<ModulePlaceholder moduleName="Support" />} />

            {/* Global fallback within /app */}
            <Route path="*" element={<ModulePlaceholder moduleName="Module" />} />
          </Route>

          {/* Root fallback */}
          <Route path="*" element={<Navigate to="/auth/login" replace />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
