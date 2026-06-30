import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Plus, Link as LinkIcon, Trash2, X, ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const MOCK_RULES = [];

const MOCK_PRODUCTS = [];

const UpsellEngine = () => {
  const [rules, setRules] = useState(MOCK_RULES);
  const [showModal, setShowModal] = useState(false);
  const [newRule, setNewRule] = useState({ baseProduct: '', suggestedProduct: '' });
  const navigate = useNavigate();

  const handleAddRule = (e) => {
    e.preventDefault();
    if (newRule.baseProduct === newRule.suggestedProduct) {
      return toast.error("Base product and suggested product cannot be the same");
    }

    // Check if rule for base product already exists
    const existingRuleIndex = rules.findIndex(r => r.baseProduct === newRule.baseProduct);
    if (existingRuleIndex >= 0) {
      if (rules[existingRuleIndex].suggestedProducts.includes(newRule.suggestedProduct)) {
        return toast.error("This suggestion already exists for this product");
      }
      const updatedRules = [...rules];
      updatedRules[existingRuleIndex].suggestedProducts.push(newRule.suggestedProduct);
      setRules(updatedRules);
    } else {
      setRules([...rules, { id: `rule_${Date.now()}`, baseProduct: newRule.baseProduct, suggestedProducts: [newRule.suggestedProduct] }]);
    }
    
    toast.success('Cross-sell rule added!');
    setNewRule({ baseProduct: '', suggestedProduct: '' });
    setShowModal(false);
  };

  const removeSuggestion = (ruleId, suggestedProductId) => {
    setRules(prev => prev.map(rule => {
      if (rule.id === ruleId) {
        return { ...rule, suggestedProducts: rule.suggestedProducts.filter(id => id !== suggestedProductId) };
      }
      return rule;
    }).filter(rule => rule.suggestedProducts.length > 0)); // Remove empty rules
  };

  const deleteRule = (ruleId) => {
    setRules(prev => prev.filter(r => r.id !== ruleId));
    toast.success('Rule deleted');
  };

  const handleAddToCart = (productId) => {
    // In a real implementation, we would dispatch to Redux or use Context
    toast.success('Added to billing cart!');
    setTimeout(() => {
      navigate('/app/sales/billing');
    }, 500);
  };

  const getProduct = (id) => MOCK_PRODUCTS.find(p => p.id === id);

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2">
            <Sparkles className="text-yellow-500" /> Upsell & Cross-Sell Engine
          </h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Configure product recommendations to boost average order value.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all">
          <Plus size={16} /> New Rule
        </button>
      </div>

      {/* Rules Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {rules.map((rule) => {
          const baseProd = getProduct(rule.baseProduct);
          if (!baseProd) return null;

          return (
            <div key={rule.id} className="glass-panel p-6 shadow-neu-light flex flex-col relative group">
              <button onClick={() => deleteRule(rule.id)} className="absolute top-4 right-4 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                <Trash2 size={18} />
              </button>

              <div className="flex items-start gap-4 mb-6 pb-6 border-b border-brand-charcoal/10">
                <div className="w-12 h-12 rounded-xl bg-brand-navy/5 flex flex-shrink-0 items-center justify-center font-bold text-brand-navy border border-white">
                  {baseProd.name.charAt(0)}
                </div>
                <div>
                  <div className="text-xs font-bold text-brand-charcoal/50 uppercase tracking-widest mb-1">When customer buys</div>
                  <h3 className="text-lg font-bold text-brand-navy">{baseProd.name}</h3>
                  <p className="text-sm font-semibold text-brand-purple">₹{baseProd.price}</p>
                </div>
              </div>

              <div>
                <div className="text-xs font-bold text-brand-charcoal/50 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <LinkIcon size={14} className="text-brand-purple" /> Suggest these items
                </div>
                <div className="space-y-3">
                  {rule.suggestedProducts.map(sId => {
                    const sProd = getProduct(sId);
                    if (!sProd) return null;
                    return (
                      <div key={sId} className="flex justify-between items-center p-3 bg-white/40 border border-white rounded-xl group/item">
                        <div>
                          <p className="font-bold text-brand-navy">{sProd.name}</p>
                          <p className="text-xs text-brand-charcoal/70">₹{sProd.price}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button onClick={() => handleAddToCart(sId)} className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-purple/10 text-brand-purple hover:bg-brand-purple hover:text-white rounded-lg text-xs font-bold transition-colors">
                            <ShoppingCart size={14} /> Add
                          </button>
                          <button onClick={() => removeSuggestion(rule.id, sId)} className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg">
                            <X size={16} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setShowModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 w-full max-w-md bg-[#e0e5ec] rounded-2xl shadow-neu-dark overflow-hidden">
              <div className="px-6 py-4 border-b border-brand-charcoal/10 flex justify-between items-center bg-white/40">
                <h3 className="font-bold text-brand-navy">Add Cross-Sell Rule</h3>
                <button onClick={() => setShowModal(false)}><X size={20}/></button>
              </div>
              <form onSubmit={handleAddRule} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">When customer buys (Base Product)</label>
                  <select required value={newRule.baseProduct} onChange={e => setNewRule({...newRule, baseProduct: e.target.value})} className="w-full px-4 py-3 rounded-xl border bg-white focus:border-brand-purple font-semibold">
                    <option value="">Select a product...</option>
                    {MOCK_PRODUCTS.map(p => <option key={p.id} value={p.id}>{p.name} (₹{p.price})</option>)}
                  </select>
                </div>
                
                <div className="flex justify-center my-2">
                  <div className="w-8 h-8 rounded-full bg-brand-purple/10 flex items-center justify-center text-brand-purple">
                    <LinkIcon size={16} />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Suggest this item</label>
                  <select required value={newRule.suggestedProduct} onChange={e => setNewRule({...newRule, suggestedProduct: e.target.value})} className="w-full px-4 py-3 rounded-xl border bg-white focus:border-brand-purple font-semibold">
                    <option value="">Select a product to suggest...</option>
                    {MOCK_PRODUCTS.map(p => <option key={p.id} value={p.id}>{p.name} (₹{p.price})</option>)}
                  </select>
                </div>
                
                <button type="submit" className="w-full py-3.5 bg-brand-navy text-white rounded-xl font-bold hover:bg-brand-purple shadow-md mt-4">Save Mapping</button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
export default UpsellEngine;
