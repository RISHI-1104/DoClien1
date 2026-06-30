import React, { useState } from 'react';
import { Search, Truck, Printer, FileText } from 'lucide-react';
import toast from 'react-hot-toast';

const MOCK_INVOICES = [];

const DeliveryChallan = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  
  const [transportDetails, setTransportDetails] = useState({
    vehicleNo: '', driverName: '', transporterName: '', ewayBill: ''
  });

  const handleSearch = () => {
    const found = MOCK_INVOICES.find(inv => inv.id.includes(searchQuery) || inv.customer.toLowerCase().includes(searchQuery.toLowerCase()));
    if (found) {
      setSelectedInvoice(found);
      toast.success('Invoice found & linked!');
    } else {
      toast.error('No invoice found matching that query.');
    }
  };

  const handlePrint = () => {
    if (!selectedInvoice) return;
    toast.success('Generating Delivery Challan...');
    setTimeout(() => window.print(), 500);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 relative">
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #print-section, #print-section * { visibility: visible; }
          #print-section { position: absolute; left: 0; top: 0; width: 100%; }
        }
      `}</style>

      <div className="flex items-end justify-between mb-4">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><Truck className="text-brand-purple" /> Delivery Challan</h1>
          <p className="text-brand-charcoal/60 text-sm">Link an invoice to generate a delivery note.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Left Column */}
        <div className="space-y-6">
          <div className="glass-panel p-6">
            <h3 className="font-bold mb-4">Link Invoice</h3>
            <div className="flex gap-2">
              <input 
                type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                placeholder="Invoice No or Customer Name..."
                className="flex-1 px-4 py-2 border rounded-xl outline-none focus:border-brand-purple"
              />
              <button onClick={handleSearch} className="px-4 py-2 bg-brand-navy text-white rounded-xl font-bold"><Search size={18}/></button>
            </div>

            {selectedInvoice && (
              <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-xl">
                <p className="font-bold text-green-800">Linked: {selectedInvoice.id}</p>
                <p className="text-sm text-green-700">Customer: {selectedInvoice.customer}</p>
              </div>
            )}
          </div>

          <div className="glass-panel p-6">
            <h3 className="font-bold mb-4">Transport Details</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Vehicle Number *</label>
                <input type="text" value={transportDetails.vehicleNo} onChange={e => setTransportDetails({...transportDetails, vehicleNo: e.target.value})} className="w-full px-4 py-2 border rounded-lg outline-none" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Driver Name *</label>
                <input type="text" value={transportDetails.driverName} onChange={e => setTransportDetails({...transportDetails, driverName: e.target.value})} className="w-full px-4 py-2 border rounded-lg outline-none" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Transporter Name</label>
                <input type="text" value={transportDetails.transporterName} onChange={e => setTransportDetails({...transportDetails, transporterName: e.target.value})} className="w-full px-4 py-2 border rounded-lg outline-none" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">E-Way Bill No (Optional)</label>
                <input type="text" value={transportDetails.ewayBill} onChange={e => setTransportDetails({...transportDetails, ewayBill: e.target.value})} className="w-full px-4 py-2 border rounded-lg outline-none" />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="glass-panel p-6 flex flex-col">
          <h3 className="font-bold mb-4">Items to Deliver</h3>
          {!selectedInvoice ? (
            <p className="text-gray-400 text-center py-10">Search and link an invoice to view items.</p>
          ) : (
            <>
              <table className="w-full text-left text-sm mb-6">
                <thead><tr className="border-b"><th className="py-2">Item Name</th><th className="py-2 text-right">Qty</th></tr></thead>
                <tbody>
                  {selectedInvoice.items.map((item, i) => (
                    <tr key={i} className="border-b border-gray-100"><td className="py-3 font-medium">{item.name}</td><td className="py-3 text-right font-bold">{item.qty}</td></tr>
                  ))}
                </tbody>
              </table>
              <button 
                onClick={handlePrint}
                className="mt-auto w-full py-4 rounded-xl font-bold bg-brand-purple text-white flex justify-center gap-2"
              >
                <Printer size={20} /> Print Delivery Challan
              </button>
            </>
          )}
        </div>

      </div>

      {/* Hidden Print Section */}
      {selectedInvoice && (
        <div id="print-section" className="hidden p-8 max-w-2xl mx-auto bg-white text-black">
          <h1 className="text-2xl font-black text-center mb-6">DELIVERY CHALLAN</h1>
          <div className="flex justify-between mb-6">
            <div><p><strong>To:</strong> {selectedInvoice.customer}</p><p><strong>Ref Invoice:</strong> {selectedInvoice.id}</p></div>
            <div className="text-right">
              <p><strong>Vehicle No:</strong> {transportDetails.vehicleNo}</p>
              <p><strong>Driver:</strong> {transportDetails.driverName}</p>
              <p><strong>E-Way Bill:</strong> {transportDetails.ewayBill || 'N/A'}</p>
            </div>
          </div>
          <table className="w-full mt-4 mb-4 text-left border-t border-b py-2">
            <thead><tr className="border-b"><th className="py-2">Item</th><th className="text-right">Qty</th></tr></thead>
            <tbody>
              {selectedInvoice.items.map((i, idx) => <tr key={idx}><td className="py-2">{i.name}</td><td className="text-right">{i.qty}</td></tr>)}
            </tbody>
          </table>
          <div className="mt-20 flex justify-between">
            <div className="text-center"><div className="w-40 border-b border-black mb-2"></div><p className="text-sm">Authorized Signatory</p></div>
            <div className="text-center"><div className="w-40 border-b border-black mb-2"></div><p className="text-sm">Receiver's Signature</p></div>
          </div>
        </div>
      )}
    </div>
  );
};
export default DeliveryChallan;
