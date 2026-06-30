import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { Search, Plus, Filter, User, Building2, Tag, Calendar, MoreHorizontal, X, MessageSquare, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const initialData = {
  columns: {
    'col-new': { id: 'col-new', title: 'New', leadIds: ['lead-1', 'lead-2'] },
    'col-contacted': { id: 'col-contacted', title: 'Contacted', leadIds: ['lead-3'] },
    'col-qualified': { id: 'col-qualified', title: 'Qualified', leadIds: ['lead-4', 'lead-5'] },
    'col-proposal': { id: 'col-proposal', title: 'Proposal', leadIds: [] },
    'col-lost': { id: 'col-lost', title: 'Lost', leadIds: [] },
  },
  leads: {
    'lead-1': { id: 'lead-1', name: 'Rohan Mehta', company: 'TechNova', source: 'Website', score: 85, assigned: 'AK' },
    'lead-2': { id: 'lead-2', name: 'Aisha Khan', company: 'DesignHub', source: 'Referral', score: 92, assigned: 'JS' },
    'lead-3': { id: 'lead-3', name: 'Vikram Singh', company: 'LogiCorp', source: 'LinkedIn', score: 45, assigned: 'AK' },
    'lead-4': { id: 'lead-4', name: 'Pooja Desai', company: 'RetailPro', source: 'Event', score: 78, assigned: 'JS' },
    'lead-5': { id: 'lead-5', name: 'Kabir Das', company: 'FinServe', source: 'Website', score: 88, assigned: 'AK' },
  },
  columnOrder: ['col-new', 'col-contacted', 'col-qualified', 'col-proposal', 'col-lost'],
};

const LeadsKanban = () => {
  const [data, setData] = useState(initialData);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLead, setSelectedLead] = useState(null);

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600 bg-green-100 border-green-200';
    if (score >= 50) return 'text-orange-600 bg-orange-100 border-orange-200';
    return 'text-red-600 bg-red-100 border-red-200';
  };

  const onDragEnd = (result) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    const startCol = data.columns[source.droppableId];
    const finishCol = data.columns[destination.droppableId];

    if (startCol === finishCol) {
      const newLeadIds = Array.from(startCol.leadIds);
      newLeadIds.splice(source.index, 1);
      newLeadIds.splice(destination.index, 0, draggableId);

      const newColumn = { ...startCol, leadIds: newLeadIds };
      setData({ ...data, columns: { ...data.columns, [newColumn.id]: newColumn } });
      return;
    }

    // Moving from one list to another
    const startLeadIds = Array.from(startCol.leadIds);
    startLeadIds.splice(source.index, 1);
    const newStart = { ...startCol, leadIds: startLeadIds };

    const finishLeadIds = Array.from(finishCol.leadIds);
    finishLeadIds.splice(destination.index, 0, draggableId);
    const newFinish = { ...finishCol, leadIds: finishLeadIds };

    setData({
      ...data,
      columns: { ...data.columns, [newStart.id]: newStart, [newFinish.id]: newFinish },
    });
  };

  return (
    <div className="h-full flex flex-col relative overflow-hidden">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-black text-brand-navy tracking-tight">Leads Kanban</h1>
          <p className="text-brand-charcoal/60 text-sm font-medium">Manage and qualify your inbound leads.</p>
        </div>
        
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-charcoal/50" size={16} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search leads..."
              className="w-full pl-10 pr-4 py-2 rounded-xl glass-input text-sm text-brand-navy font-semibold outline-none focus:ring-2 focus:ring-brand-purple/40 shadow-neu-light"
            />
          </div>
          <button className="p-2 rounded-xl bg-white/50 border border-white text-brand-navy hover:bg-white transition-all shadow-neu-light">
            <Filter size={18} />
          </button>
          <button className="px-4 py-2 rounded-xl font-bold bg-brand-navy text-white shadow-neu-dark hover:bg-brand-purple transition-all flex items-center gap-2 text-sm whitespace-nowrap">
            <Plus size={16} /> Add Lead
          </button>
        </div>
      </div>

      {/* Kanban Board Area */}
      <div className="flex-1 overflow-x-auto overflow-y-hidden">
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="flex gap-6 h-full pb-4 px-1 min-w-max items-start">
            {data.columnOrder.map(columnId => {
              const column = data.columns[columnId];
              const leads = column.leadIds.map(leadId => data.leads[leadId]).filter(l => l.name.toLowerCase().includes(searchQuery.toLowerCase()) || l.company.toLowerCase().includes(searchQuery.toLowerCase()));

              return (
                <div key={column.id} className="w-[320px] flex flex-col max-h-full glass-panel shadow-neu-light rounded-2xl flex-shrink-0">
                  {/* Column Header */}
                  <div className="p-4 border-b border-brand-charcoal/10 bg-white/40 flex justify-between items-center sticky top-0 rounded-t-2xl z-10">
                    <h3 className="font-bold text-brand-navy flex items-center gap-2">
                      {column.title}
                      <span className="text-xs font-black bg-brand-purple/10 text-brand-purple px-2 py-0.5 rounded-md">
                        {leads.length}
                      </span>
                    </h3>
                    <button className="text-brand-charcoal/40 hover:text-brand-navy transition-colors">
                      <MoreHorizontal size={18} />
                    </button>
                  </div>

                  {/* Column Content */}
                  <div className="flex-1 overflow-y-auto p-3">
                    <Droppable droppableId={column.id}>
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.droppableProps}
                          className={`min-h-[150px] transition-colors rounded-xl ${snapshot.isDraggingOver ? 'bg-brand-purple/5' : ''}`}
                        >
                          {leads.map((lead, index) => (
                            <Draggable key={lead.id} draggableId={lead.id} index={index}>
                              {(provided, snapshot) => (
                                <div
                                  ref={provided.innerRef}
                                  {...provided.draggableProps}
                                  {...provided.dragHandleProps}
                                  onClick={() => setSelectedLead(lead)}
                                  className={`p-4 mb-3 rounded-xl bg-white/80 border border-white shadow-sm cursor-grab active:cursor-grabbing group hover:shadow-neu-light transition-all ${snapshot.isDragging ? 'rotate-2 scale-105 shadow-xl z-50' : ''}`}
                                >
                                  <div className="flex justify-between items-start mb-2">
                                    <h4 className="font-bold text-brand-navy group-hover:text-brand-purple transition-colors">{lead.name}</h4>
                                    <div className={`px-1.5 py-0.5 rounded text-[10px] font-black border ${getScoreColor(lead.score)}`} title="AI Score">
                                      {lead.score}
                                    </div>
                                  </div>
                                  
                                  <div className="flex items-center gap-1.5 text-xs text-brand-charcoal/70 mb-3 font-medium">
                                    <Building2 size={12} className="opacity-50" /> {lead.company}
                                  </div>

                                  <div className="flex justify-between items-end mt-4">
                                    <span className="text-[10px] font-bold text-brand-charcoal/50 uppercase tracking-wider bg-brand-charcoal/5 px-2 py-1 rounded">
                                      {lead.source}
                                    </span>
                                    <div className="w-6 h-6 rounded-full bg-brand-navy text-white flex items-center justify-center text-[10px] font-bold border border-white shadow-sm" title={`Assigned to ${lead.assigned}`}>
                                      {lead.assigned}
                                    </div>
                                  </div>
                                </div>
                              )}
                            </Draggable>
                          ))}
                          {provided.placeholder}
                        </div>
                      )}
                    </Droppable>
                  </div>
                </div>
              );
            })}
          </div>
        </DragDropContext>
      </div>

      {/* Slide-out Detail Panel */}
      <AnimatePresence>
        {selectedLead && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSelectedLead(null)}
              className="fixed inset-0 z-40 bg-brand-navy/20 backdrop-blur-[2px]"
            />
            {/* Panel */}
            <motion.div
              initial={{ x: '100%', opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: '100%', opacity: 0 }} transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#e0e5ec] z-50 shadow-[-10px_0_30px_rgba(0,0,0,0.1)] border-l border-white overflow-y-auto"
            >
              <div className="sticky top-0 bg-[#e0e5ec]/80 backdrop-blur-md p-6 border-b border-brand-charcoal/10 flex justify-between items-center z-10">
                <h2 className="text-xl font-bold text-brand-navy">Lead Details</h2>
                <button onClick={() => setSelectedLead(null)} className="p-2 bg-white/50 hover:bg-white rounded-full text-brand-charcoal transition-all">
                  <X size={20} />
                </button>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-brand-purple/10 text-brand-purple flex items-center justify-center text-2xl font-black shadow-inner">
                    {selectedLead.name.charAt(0)}
                  </div>
                  <div>
                    <h1 className="text-2xl font-black text-brand-navy leading-tight">{selectedLead.name}</h1>
                    <p className="text-brand-charcoal/60 font-semibold">{selectedLead.company}</p>
                  </div>
                </div>

                <div className="flex gap-2 mb-8">
                  <button className="flex-1 py-2.5 rounded-xl font-bold bg-brand-purple text-white shadow-neu-dark hover:bg-purple-600 transition-all flex justify-center items-center gap-2">
                    <PhoneCall size={16} /> Call
                  </button>
                  <button className="flex-1 py-2.5 rounded-xl font-bold bg-white border border-brand-charcoal/10 text-brand-navy shadow-neu-light hover:bg-brand-charcoal/5 transition-all flex justify-center items-center gap-2">
                    <MessageSquare size={16} /> Email
                  </button>
                </div>

                <div className="glass-panel p-5 mb-6">
                  <h3 className="font-bold text-brand-navy mb-4 border-b border-brand-charcoal/10 pb-2">Information</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between"><span className="text-brand-charcoal/60">Source</span><span className="font-semibold text-brand-navy">{selectedLead.source}</span></div>
                    <div className="flex justify-between"><span className="text-brand-charcoal/60">AI Score</span><span className={`font-bold ${getScoreColor(selectedLead.score)} px-2 rounded`}>{selectedLead.score} / 100</span></div>
                    <div className="flex justify-between"><span className="text-brand-charcoal/60">Assigned To</span><span className="font-semibold text-brand-navy">{selectedLead.assigned}</span></div>
                  </div>
                </div>

                <div className="glass-panel p-5">
                  <h3 className="font-bold text-brand-navy mb-4 border-b border-brand-charcoal/10 pb-2">Activity Log</h3>
                  <div className="space-y-4">
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-brand-navy/10 flex items-center justify-center text-brand-navy flex-shrink-0"><Plus size={14}/></div>
                      <div>
                        <p className="text-sm font-semibold text-brand-navy">Lead Created</p>
                        <p className="text-xs text-brand-charcoal/50">Oct 24, 2026 - 10:30 AM</p>
                      </div>
                    </div>
                  </div>
                  <button className="w-full mt-4 py-2 border-2 border-dashed border-brand-charcoal/20 rounded-xl text-sm font-bold text-brand-purple hover:bg-brand-purple/5 transition-colors">
                    + Add Note
                  </button>
                </div>

              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LeadsKanban;
