import React, { useState } from 'react';
import { UploadCloud, DownloadCloud, FileText, CheckCircle, AlertTriangle, ArrowRight, Upload } from 'lucide-react';
import toast from 'react-hot-toast';

const MOCK_MAPPING = [];

const ImportExport = () => {
  const [activeTab, setActiveTab] = useState('Import');
  const [importStep, setImportStep] = useState(1); // 1: Upload, 2: Map, 3: Review

  const handleSimulateUpload = () => {
    toast.success('File uploaded successfully! Parsing columns...');
    setTimeout(() => setImportStep(2), 1000);
  };

  const handleSimulateMap = () => {
    setImportStep(3);
  };

  const handleSimulateImport = () => {
    toast.success('Successfully imported 245 records!');
    setTimeout(() => setImportStep(1), 1500);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><UploadCloud className="text-brand-purple" /> Import & Export Data</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Bulk upload CSVs or export CRM data for external use.</p>
        </div>
        <div className="flex bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <button 
            onClick={() => setActiveTab('Import')}
            className={`px-6 py-2 text-sm font-bold flex items-center gap-2 ${activeTab === 'Import' ? 'bg-brand-navy text-white' : 'text-gray-500 hover:bg-gray-50'}`}
          >
            <UploadCloud size={16}/> Import
          </button>
          <button 
            onClick={() => setActiveTab('Export')}
            className={`px-6 py-2 text-sm font-bold flex items-center gap-2 ${activeTab === 'Export' ? 'bg-brand-navy text-white' : 'text-gray-500 hover:bg-gray-50'}`}
          >
            <DownloadCloud size={16}/> Export
          </button>
        </div>
      </div>

      {activeTab === 'Import' && (
        <div className="bg-white rounded-2xl shadow-neu-light border border-gray-200 overflow-hidden">
          {/* Stepper */}
          <div className="flex border-b border-gray-100 bg-gray-50 p-6">
            <div className={`flex-1 text-center border-b-4 pb-2 font-black ${importStep >= 1 ? 'border-brand-purple text-brand-purple' : 'border-gray-200 text-gray-400'}`}>1. Upload CSV</div>
            <div className={`flex-1 text-center border-b-4 pb-2 font-black ${importStep >= 2 ? 'border-brand-purple text-brand-purple' : 'border-gray-200 text-gray-400'}`}>2. Map Fields</div>
            <div className={`flex-1 text-center border-b-4 pb-2 font-black ${importStep >= 3 ? 'border-brand-purple text-brand-purple' : 'border-gray-200 text-gray-400'}`}>3. Review & Import</div>
          </div>

          <div className="p-8">
            {importStep === 1 && (
              <div className="flex flex-col items-center justify-center py-12 border-2 border-dashed border-gray-300 rounded-2xl bg-gray-50 hover:bg-brand-purple/5 hover:border-brand-purple transition-all cursor-pointer group" onClick={handleSimulateUpload}>
                <div className="w-20 h-20 bg-white rounded-full shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <UploadCloud size={40} className="text-gray-400 group-hover:text-brand-purple" />
                </div>
                <h3 className="text-xl font-black text-brand-navy mb-2">Click or drag CSV file here</h3>
                <p className="text-gray-500 font-semibold">Maximum file size: 50MB. Ensure UTF-8 encoding.</p>
                <button className="mt-6 px-6 py-2 bg-white border border-gray-200 rounded-lg shadow-sm font-bold text-gray-700">Browse Files</button>
              </div>
            )}

            {importStep === 2 && (
              <div className="space-y-6">
                <div className="flex justify-between items-center bg-blue-50 p-4 rounded-xl border border-blue-100">
                  <div>
                    <h3 className="font-bold text-blue-900 flex items-center gap-2"><FileText size={18}/> customers_2026.csv</h3>
                    <p className="text-xs text-blue-700 mt-1">We detected 245 rows and 6 columns. Please map them below.</p>
                  </div>
                  <button onClick={handleSimulateMap} className="px-6 py-2 bg-brand-navy text-white rounded-lg shadow font-bold hover:bg-brand-purple transition-colors flex items-center gap-2">
                    Next Step <ArrowRight size={16}/>
                  </button>
                </div>

                <div className="border border-gray-200 rounded-xl overflow-hidden">
                  <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr className="text-xs uppercase tracking-widest text-gray-500 font-bold">
                        <th className="p-4">CSV Header (Your File)</th>
                        <th className="p-4">Match Quality</th>
                        <th className="p-4">DoClien CRM Field</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {MOCK_MAPPING.map((map, i) => (
                        <tr key={i} className="hover:bg-gray-50">
                          <td className="p-4 font-bold text-brand-navy">{map.csvHeader}</td>
                          <td className="p-4">
                            <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                              map.match === 'Exact' ? 'bg-green-100 text-green-700' :
                              map.match === 'Fuzzy' ? 'bg-orange-100 text-orange-700' :
                              'bg-red-100 text-red-700'
                            }`}>
                              {map.match}
                            </span>
                          </td>
                          <td className="p-4">
                            <select className={`w-full px-3 py-2 border rounded-lg text-sm font-semibold outline-none ${map.crmField === 'None' ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-white focus:border-brand-purple'}`} defaultValue={map.crmField}>
                              <option value="None">-- Ignore Column --</option>
                              <option value="firstName">First Name</option>
                              <option value="lastName">Last Name</option>
                              <option value="companyName">Company Name</option>
                              <option value="email">Email Address</option>
                              <option value="phone">Phone Number</option>
                              <option value="address">Address</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {importStep === 3 && (
              <div className="text-center py-12 max-w-md mx-auto space-y-6">
                <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={48} />
                </div>
                <h2 className="text-2xl font-black text-brand-navy">Ready to Import!</h2>
                <div className="bg-gray-50 border border-gray-200 p-6 rounded-xl text-left space-y-3">
                  <div className="flex justify-between border-b border-gray-200 pb-2">
                    <span className="font-semibold text-gray-500">Valid Rows:</span>
                    <span className="font-black text-brand-navy">245</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-200 pb-2">
                    <span className="font-semibold text-gray-500">Mapped Columns:</span>
                    <span className="font-black text-brand-navy">5 of 6</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold text-gray-500">Target Module:</span>
                    <span className="font-black text-brand-navy">Customers</span>
                  </div>
                </div>
                <div className="flex gap-4 mt-8">
                  <button onClick={() => setImportStep(2)} className="flex-1 py-3 px-4 border border-gray-200 text-gray-600 font-bold rounded-xl hover:bg-gray-50 transition-colors">
                    Back to Mapping
                  </button>
                  <button onClick={handleSimulateImport} className="flex-1 py-3 px-4 bg-brand-purple text-white font-black rounded-xl shadow-md hover:bg-brand-navy transition-colors flex items-center justify-center gap-2">
                    <Upload size={18}/> Start Import
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'Export' && (
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white p-8 rounded-2xl shadow-neu-light border border-gray-200">
            <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center mb-6"><DownloadCloud size={32}/></div>
            <h2 className="text-xl font-black text-brand-navy mb-2">Export Customers & Leads</h2>
            <p className="text-sm text-gray-500 font-semibold mb-6">Download your entire customer database as a CSV file. Includes all standard and custom fields.</p>
            <button onClick={() => toast.success('Export started! Check your downloads.')} className="w-full py-3 bg-brand-navy text-white rounded-xl shadow font-bold hover:bg-brand-purple transition-colors">
              Export 1,245 Records
            </button>
          </div>
          
          <div className="bg-white p-8 rounded-2xl shadow-neu-light border border-gray-200">
            <div className="w-16 h-16 bg-orange-50 text-orange-500 rounded-2xl flex items-center justify-center mb-6"><DownloadCloud size={32}/></div>
            <h2 className="text-xl font-black text-brand-navy mb-2">Export Financial Data</h2>
            <p className="text-sm text-gray-500 font-semibold mb-6">Download invoices, payments, and expenses for accounting software (Tally, QuickBooks).</p>
            <button onClick={() => toast.success('Export started! Check your downloads.')} className="w-full py-3 bg-brand-navy text-white rounded-xl shadow font-bold hover:bg-brand-purple transition-colors">
              Export Financials (YTD)
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImportExport;
