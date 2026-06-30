import React, { useState } from 'react';
import { Database, Search, FileJson, ChevronRight, Hash, AlignLeft, Calendar, ToggleLeft, Layers } from 'lucide-react';

const MOCK_SCHEMAS = [];

const getTypeIcon = (type) => {
  switch(type) {
    case 'string': return <AlignLeft size={14} className="text-blue-500" />;
    case 'number': return <Hash size={14} className="text-orange-500" />;
    case 'timestamp': return <Calendar size={14} className="text-purple-500" />;
    case 'boolean': return <ToggleLeft size={14} className="text-green-500" />;
    case 'array': return <Layers size={14} className="text-gray-500" />;
    default: return <AlignLeft size={14} className="text-gray-500" />;
  }
};

const SchemaViewer = () => {
  const [schemas] = useState(MOCK_SCHEMAS);
  const [activeCollection, setActiveCollection] = useState(schemas[0]);
  const [search, setSearch] = useState('');

  const filteredSchemas = schemas.filter(s => s.name.toLowerCase().includes(search.toLowerCase()));

  const exportSchema = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(activeCollection, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href",     dataStr);
    downloadAnchorNode.setAttribute("download", `${activeCollection.name}_schema.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <div className="max-w-7xl mx-auto h-[calc(100vh-8rem)] min-h-[600px] relative">
      <div className="flex justify-between items-end mb-4 h-12">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><Database className="text-brand-purple" /> Data Dictionary</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Explore Firestore collection schemas, field types, and sample data.</p>
        </div>
        <button onClick={exportSchema} className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all">
          <FileJson size={16} /> Export JSON Schema
        </button>
      </div>

      <div className="glass-panel overflow-hidden shadow-neu-light flex h-[calc(100%-4rem)] border border-brand-charcoal/10 bg-white/50">
        
        {/* Left Sidebar - Collections */}
        <div className="w-72 border-r border-brand-charcoal/10 bg-white/40 flex flex-col shrink-0">
          <div className="p-4 border-b border-brand-charcoal/10">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input 
                type="text" 
                placeholder="Find collection..." 
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm outline-none focus:border-brand-purple"
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-2">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2 mb-2">Firestore Collections</p>
            {filteredSchemas.map(coll => (
              <button 
                key={coll.name} 
                onClick={() => setActiveCollection(coll)}
                className={`w-full text-left p-3 rounded-xl transition-colors flex justify-between items-center group ${activeCollection.name === coll.name ? 'bg-brand-purple text-white shadow-sm' : 'hover:bg-white'}`}
              >
                <div>
                  <h4 className={`font-bold ${activeCollection.name === coll.name ? 'text-white' : 'text-brand-navy'}`}>{coll.name}</h4>
                  <p className={`text-[10px] font-semibold mt-0.5 ${activeCollection.name === coll.name ? 'text-brand-purple-light text-purple-200' : 'text-gray-400'}`}>
                    {coll.docCount.toLocaleString()} Documents
                  </p>
                </div>
                <ChevronRight size={16} className={activeCollection.name === coll.name ? 'text-white' : 'text-gray-300 group-hover:text-brand-purple'} />
              </button>
            ))}
          </div>
        </div>

        {/* Main Area - Schema Details */}
        <div className="flex-1 flex flex-col bg-[#f8f9fa] overflow-y-auto">
          {activeCollection ? (
            <div className="p-8 space-y-8">
              
              <div className="flex items-center gap-4 border-b border-gray-200 pb-6">
                <div className="w-16 h-16 bg-white border-2 border-brand-purple rounded-2xl shadow-sm flex items-center justify-center text-brand-purple">
                  <Database size={32} />
                </div>
                <div>
                  <h2 className="text-3xl font-black text-brand-navy">{activeCollection.name}</h2>
                  <p className="text-sm font-semibold text-gray-500 flex items-center gap-2">
                    <span className="bg-gray-200 px-2 py-0.5 rounded text-gray-700">{activeCollection.docCount.toLocaleString()} docs</span>
                    Root Collection
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-brand-navy mb-4">Schema Definition ({activeCollection.fields.length} Fields)</h3>
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase tracking-wider text-gray-500 font-bold">
                        <th className="px-6 py-4">Field Name</th>
                        <th className="px-6 py-4">Data Type</th>
                        <th className="px-6 py-4 text-right">Population (Usage)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-sm">
                      {activeCollection.fields.map(f => (
                        <tr key={f.name} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 font-mono font-bold text-brand-navy">{f.name}</td>
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center gap-1.5 bg-gray-100 px-2 py-1 rounded text-xs font-bold text-gray-600">
                              {getTypeIcon(f.type)} {f.type}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right font-semibold">
                            <span className={f.usage === '100%' ? 'text-green-600' : 'text-orange-500'}>{f.usage}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-brand-navy mb-4">Sample Document</h3>
                <div className="bg-[#1e1e1e] rounded-2xl shadow-md p-6 overflow-x-auto">
                  <pre className="text-sm font-mono text-[#d4d4d4]">
                    <span className="text-[#569cd6]">{"{"}</span>
                    {Object.entries(activeCollection.samples[0]).map(([key, value], idx, arr) => (
                      <div key={key} className="pl-4">
                        <span className="text-[#9cdcfe]">"{key}"</span>: 
                        {typeof value === 'string' && <span className="text-[#ce9178]"> "{value}"</span>}
                        {typeof value === 'number' && <span className="text-[#b5cea8]"> {value}</span>}
                        {typeof value === 'boolean' && <span className="text-[#569cd6]"> {value ? 'true' : 'false'}</span>}
                        {Array.isArray(value) && <span className="text-[#dcdcaa]"> {JSON.stringify(value)}</span>}
                        {idx < arr.length - 1 && <span>,</span>}
                      </div>
                    ))}
                    <span className="text-[#569cd6]">{"}"}</span>
                  </pre>
                </div>
              </div>

            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-400">
              Select a collection to view its schema
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default SchemaViewer;
