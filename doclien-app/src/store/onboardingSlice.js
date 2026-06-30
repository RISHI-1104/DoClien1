// DOCLIEN Onboarding - Redux Slice
// Manages state for all 11 screens of the onboarding wizard
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentStep: 0,       // 0-5 for the 6 major steps
  currentScreen: 0,     // 0-11 for all 12 sub-screens
  status: 'pending',    // pending | in-progress | completed
  
  // Step 1: Personal Details
  personal: {
    fullName: '',
    email: '',          // Pre-filled from Firebase Auth
    phone: '',
    dateOfBirth: '',
    aadhaar: '',        // Stored masked
    pan: '',
    address: {
      street: '',
      city: '',
      state: '',
      postalCode: '',
      country: 'India',
    }
  },
  
  // Step 2: Business Details
  business: {
    legalName: '',
    businessType: '',   // Sole Proprietor | Partnership | Pvt Ltd | LLP | HUF
    industryCategory: '',
    registrationNumber: '',
    yearsInBusiness: '',
    numberOfEmployees: '',
    annualRevenueRange: '',
  },
  
  // Step 3: GST & Tax
  gst: {
    gstin: '',
    gstState: '',
    registrationDate: '',
    taxYear: 'April-March',
    hsnCodes: [],
    compositionScheme: false,
    itcEligibility: 'Intra-State', // Intra-State | Inter-State | None
    defaultTaxRate: '18',
  },
  
  // Step 4: Bank & Payment
  banking: {
    accountHolderName: '',
    bankName: '',
    accountNumber: '',  // Stored masked
    accountType: 'Current', // Savings | Current
    ifscCode: '',
    branchName: '',
    bankAddress: '',
    verified: false,
    upiId: '',
    merchantId: '',
    paymentGateway: '', // Razorpay | PayU | Instamojo
    gatewayApiKey: '',
  },
  
  // Step 5: Operations Setup
  operations: {
    defaultCurrency: 'INR',
    financialYearStart: 'April',
    defaultTaxRate: '18',
    inventoryEnabled: true,
    billPrinting: 'A4',   // Thermal 80mm | A4 | A5
    paymentTerms: 'Cash',
    creditLimitType: 'fixed', // fixed | percentage
    creditLimitValue: '',
    // Advanced flags
    multiWarehouse: false,
    multiStore: false,
    fieldSalesTeamSize: '',
    manufacturingOps: false,
    exportImportBusiness: false,
    subscriptionBusiness: false,
  },
  
  // Communication
  communication: {
    preferredLanguage: 'English',
    whatsappNumber: '',
    smsGateway: '',
    alertEmail: '',
    notificationFrequency: 'Daily digest',
  },
  
  // Business Address
  businessAddress: {
    registered: { street: '', city: '', state: '', postalCode: '' },
    operating: { street: '', city: '', state: '', postalCode: '' },
    warehouses: [],
    businessPhone: '',
    alternatePhone: '',
    businessEmail: '',
    website: '',
  },
  
  // Document uploads (URLs after Firebase Storage upload)
  documents: {
    gstCertificate: null,
    panCertificate: null,
    bankLetter: null,
    businessLicense: null,
    shopActLicense: null,
  },

  errors: {},
};

const onboardingSlice = createSlice({
  name: 'onboarding',
  initialState,
  reducers: {
    setCurrentScreen: (state, action) => {
      state.currentScreen = action.payload;
      state.status = 'in-progress';
    },
    setCurrentStep: (state, action) => {
      state.currentStep = action.payload;
    },
    updatePersonal: (state, action) => {
      state.personal = { ...state.personal, ...action.payload };
    },
    updatePersonalAddress: (state, action) => {
      state.personal.address = { ...state.personal.address, ...action.payload };
    },
    updateBusiness: (state, action) => {
      state.business = { ...state.business, ...action.payload };
    },
    updateGst: (state, action) => {
      state.gst = { ...state.gst, ...action.payload };
    },
    updateBanking: (state, action) => {
      state.banking = { ...state.banking, ...action.payload };
    },
    updateOperations: (state, action) => {
      state.operations = { ...state.operations, ...action.payload };
    },
    updateCommunication: (state, action) => {
      state.communication = { ...state.communication, ...action.payload };
    },
    updateBusinessAddress: (state, action) => {
      state.businessAddress = { ...state.businessAddress, ...action.payload };
    },
    addWarehouse: (state, action) => {
      state.businessAddress.warehouses.push(action.payload);
    },
    setDocumentUrl: (state, action) => {
      const { key, url } = action.payload;
      state.documents[key] = url;
    },
    setErrors: (state, action) => {
      state.errors = action.payload;
    },
    clearErrors: (state) => {
      state.errors = {};
    },
    setStatus: (state, action) => {
      state.status = action.payload;
    },
    prefillEmail: (state, action) => {
      state.personal.email = action.payload;
    },
  },
});

export const {
  setCurrentScreen, setCurrentStep, updatePersonal, updatePersonalAddress,
  updateBusiness, updateGst, updateBanking, updateOperations,
  updateCommunication, updateBusinessAddress, addWarehouse,
  setDocumentUrl, setErrors, clearErrors, setStatus, prefillEmail,
} = onboardingSlice.actions;

export default onboardingSlice.reducer;
