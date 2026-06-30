import React, { useState } from 'react';
import { Search, RotateCcw, FileMinus } from 'lucide-react';
import toast from 'react-hot-toast';

const MOCK_INVOICES = [];

const ReturnsRefunds = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  
  // Return state
  const [returnItems, setReturnItems] = useState({});
  const [restockingFee, setRestockingFee] = useState(0);
  const [reason, setReason] = useState('Customer change of mind');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleSearch = () => {
    const found = MOCK_INVOICES.find(inv => inv.id.includes(searchQuery) || inv.customer.toLowerCase().includes(searchQuery.toLowerCase()));
    if (found) {
      setSelectedInvoice(found);
      const initialReturns = {};
      found.items.forEach(i => initialReturns[i.id] = { selected: false, returnQty: 1 });
      setReturnItems(initialReturns);
      toast.success('Invoice found!');
    } else {
      toast.error('Invoice not found.');
    }
  };

  const handleToggleItem = (id) => {
    setReturnItems(prev => ({ ...prev, [id]: { ...prev[id], selected: !prev[id].selected } }));
  };

  const handleQtyChange = (id, val, max) => {
    let num = parseInt(val) || 0;
    if (num < 1) num = 1;
    if (num > max) num = max;
    setReturnItems(prev => ({ ...prev, [id]: { ...prev[id], returnQty: num } }));
  };

  // Calculations
  let subtotalRefund = 0;
  if (selectedInvoice) {
    selectedInvoice.items.forEach(item => {
      if (returnItems[item.id]?.selected) {
        subtotalRefund += item.price * returnItems[item.id].returnQty;
      }
    });
  }
  const totalRefund = Math.max(0, subtotalRefund - Number(restockingFee));

  const handleGenerateCreditNote = () => {
    const hasSelection = Object.values(returnItems).some(i => i.selected);
    if (!hasSelection) return toast.error('Please select at least one item to return.');
    
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      toast.success('Credit Note Generated & Stock Updated!');
      window.print();
    }, 1500);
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
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><RotateCcw className="text-red-500" /> Returns & Refunds</h1>
          <p className="text-brand-charcoal/60 text-sm">Process returns and generate credit notes.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Col: Search & Items (Col Span 2) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel p-6">
            <div className="flex gap-2">
              <input 
                type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                placeholder="Find Original Invoice No..."
                className="flex-1 px-4 py-2 border rounded-xl outline-none focus:border-brand-purple"
              />
              <button onClick={handleSearch} className="px-4 py-2 bg-brand-navy text-white rounded-xl font-bold"><Search size={18}/></button>
            </div>
          </div>

          {selectedInvoice && (
            <div className="glass-panel overflow-hidden">
              <div className="p-4 bg-brand-navy/5 border-b"><h3 className="font-bold text-brand-navy">Select Items to Return</h3></div>
              <div className="p-4">
                <table className="w-full text-left text-sm">
                  <thead><tr className="border-b"><th className="pb-2">Return</th><th className="pb-2">Item</th><th className="pb-2">Price</th><th className="pb-2">Return Qty</th></tr></thead>
                  <tbody>
                    {selectedInvoice.items.map(item => (
                      <tr key={item.id} className="border-b border-gray-100">
                        <td className="py-3">
                          <input type="checkbox" checked={returnItems[item.id]?.selected || false} onChange={() => handleToggleItem(item.id)} className="w-4 h-4 accent-brand-purple" />
                        </td>
                        <td className="py-3 font-medium">{item.name} <span className="text-xs text-gray-400">(Max {item.qty})</span></td>
                        <td className="py-3">₹{item.price}</td>
                        <td className="py-3">
                          <input 
                            type="number" min="1" max={item.qty} disabled={!returnItems[item.id]?.selected}
                            value={returnItems[item.id]?.returnQty || 1} 
                            onChange={(e) => handleQtyChange(item.id, e.target.value, item.qty)}
                            className="w-16 px-2 py-1 border rounded disabled:opacity-50"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Right Col: Calculation & Credit Note */}
        <div className="glass-panel p-6 flex flex-col gap-4 h-max">
          <h3 className="font-bold">Refund Summary</h3>
          <label className="block text-xs font-bold text-gray-500">Reason for Return</label>
          <select value={reason} onChange={e => setReason(e.target.value)} className="w-full px-4 py-2 rounded-lg border outline-none text-sm mb-2">
            <option>Damaged / Defective</option>
            <option>Wrong Item Sent</option>
            <option>Customer change of mind</option>
            <option>Other</option>
          </select>

          <div className="flex justify-between text-sm mt-4"><span>Subtotal Refund</span><span>₹{subtotalRefund.toFixed(2)}</span></div>
          
          <div>
            <label className="flex justify-between items-center text-sm mb-1"><span className="text-red-500 font-bold">Restocking Fee (₹)</span></label>
            <input type="number" min="0" value={restockingFee} onChange={e => setRestockingFee(e.target.value)} className="w-full px-4 py-2 border rounded-lg outline-none text-right" />
          </div>

          <div className="flex justify-between items-end mt-4 pt-4 border-t">
            <span className="font-bold">Total Credit</span>
            <span className="text-2xl font-black text-brand-purple">₹{totalRefund.toFixed(2)}</span>
          </div>

          <button 
            onClick={handleGenerateCreditNote}
            disabled={isGenerating || !selectedInvoice || subtotalRefund === 0}
            className="w-full py-4 mt-6 rounded-xl font-bold bg-brand-navy text-white hover:bg-brand-purple flex justify-center gap-2 disabled:opacity-50"
          >
            <FileMinus size={20} /> {isGenerating ? 'Processing...' : 'Generate Credit Note'}
          </button>
        </div>

      </div>

      {/* Hidden Print Section */}
      {selectedInvoice && (
        <div id="print-section" className="hidden p-8 max-w-2xl mx-auto bg-white text-black">
          <h1 className="text-2xl font-black text-center mb-6">CREDIT NOTE</h1>
          <div className="flex justify-between mb-6">
            <div><p><strong>To:</strong> {selectedInvoice.customer}</p><p><strong>Against Inv:</strong> {selectedInvoice.id}</p></div>
            <div className="text-right"><p><strong>Date:</strong> {new Date().toLocaleDateString()}</p></div>
          </div>
          <table className="w-full mt-4 mb-4 text-left border-t border-b py-2">
            <thead><tr className="border-b"><th className="py-2">Item Returned</th><th>Reason</th><th>Qty</th><th className="text-right">Value</th></tr></thead>
            <tbody>
              {selectedInvoice.items.filter(i => returnItems[i.id]?.selected).map((i, idx) => (
                <tr key={idx}><td className="py-2">{i.name}</td><td className="text-sm">{reason}</td><td>{returnItems[i.id].returnQty}</td><td className="text-right">₹{i.price * returnItems[i.id].returnQty}</td></tr>
              ))}
            </tbody>
          </table>
          <div className="flex justify-end mt-6">
            <div className="w-48 text-right">
              <div className="flex justify-between text-sm mb-1"><span>Subtotal:</span><span>₹{subtotalRefund.toFixed(2)}</span></div>
              <div className="flex justify-between text-sm text-red-600 mb-1"><span>Restocking Fee:</span><span>-₹{Number(restockingFee).toFixed(2)}</span></div>
              <div className="flex justify-between font-bold border-t pt-2 mt-2"><span>Total Credit:</span><span>₹{totalRefund.toFixed(2)}</span></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default ReturnsRefunds;
