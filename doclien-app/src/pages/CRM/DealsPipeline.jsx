import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { Search, Plus, Filter, DollarSign, Building2, Calendar, FileText, TrendingUp, MoreHorizontal, CheckCircle2, XCircle } from 'lucide-react';

const initialData = {
  columns: {
    'col-prospecting': { id: 'col-prospecting', title: 'Prospecting', dealIds: ['deal-1', 'deal-2'] },
    'col-negotiation': { id: 'col-negotiation', title: 'Negotiation', dealIds: ['deal-3'] },
    'col-contract': { id: 'col-contract', title: 'Contract Sent', dealIds: ['deal-4'] },
    'col-won': { id: 'col-won', title: 'Closed Won', dealIds: [] },
    'col-lost': { id: 'col-lost', title: 'Closed Lost', dealIds: [] },
  },
  deals: {
    'deal-1': { id: 'deal-1', title: 'Enterprise Software License', company: 'TechNova', value: 450000, closeDate: 'Nov 15', quoteId: null },
    'deal-2': { id: 'deal-2', title: 'Server Upgrade', company: 'LogiCorp', value: 120000, closeDate: 'Dec 01', quoteId: 'Q-1002' },
    'deal-3': { id: 'deal-3', title: 'Annual Maintenance Contract', company: 'RetailPro', value: 85000, closeDate: 'Oct 30', quoteId: 'Q-1005' },
    'deal-4': { id: 'deal-4', title: 'Cloud Migration', company: 'FinServe', value: 550000, closeDate: 'Nov 05', quoteId: 'Q-1008' },
  },
  columnOrder: ['col-prospecting', 'col-negotiation', 'col-contract', 'col-won', 'col-lost'],
};

const DealsPipeline = () => {
  const [data, setData] = useState(initialData);
  const [searchQuery, setSearchQuery] = useState('');

  const onDragEnd = (result) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    const startCol = data.columns[source.droppableId];
    const finishCol = data.columns[destination.droppableId];

    if (startCol === finishCol) {
      const newDealIds = Array.from(startCol.dealIds);
      newDealIds.splice(source.index, 1);
      newDealIds.splice(destination.index, 0, draggableId);
      const newColumn = { ...startCol, dealIds: newDealIds };
      setData({ ...data, columns: { ...data.columns, [newColumn.id]: newColumn } });
      return;
    }

    const startDealIds = Array.from(startCol.dealIds);
    startDealIds.splice(source.index, 1);
    const newStart = { ...startCol, dealIds: startDealIds };

    const finishDealIds = Array.from(finishCol.dealIds);
    finishDealIds.splice(destination.index, 0, draggableId);
    const newFinish = { ...finishCol, dealIds: finishDealIds };

    setData({
      ...data,
      columns: { ...data.columns, [newStart.id]: newStart, [newFinish.id]: newFinish },
    });
  };

  const getColumnTotal = (column) => {
    return column.dealIds.reduce((sum, dealId) => sum + data.deals[dealId].value, 0);
  };

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-black text-brand-navy tracking-tight">Deals Pipeline</h1>
          <p className="text-brand-charcoal/60 text-sm font-medium">Track your revenue and forecast upcoming closures.</p>
        </div>
        
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-charcoal/50" size={16} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search deals..."
              className="w-full pl-10 pr-4 py-2 rounded-xl glass-input text-sm text-brand-navy font-semibold outline-none focus:ring-2 focus:ring-brand-purple/40 shadow-neu-light"
            />
          </div>
          <button className="px-4 py-2 rounded-xl font-bold bg-brand-navy text-white shadow-neu-dark hover:bg-brand-purple transition-all flex items-center gap-2 text-sm whitespace-nowrap">
            <Plus size={16} /> Add Deal
          </button>
        </div>
      </div>

      {/* KPI Ribbon */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 flex-shrink-0">
        {[
          { label: 'Total Pipeline', value: '₹12.05L', color: 'text-brand-purple' },
          { label: 'Expected This Month', value: '₹6.35L', color: 'text-brand-navy' },
          { label: 'Won (MTD)', value: '₹2.50L', color: 'text-green-600' },
          { label: 'Win Rate', value: '42%', color: 'text-orange-600' }
        ].map((kpi, i) => (
          <div key={i} className="glass-panel p-4 shadow-sm border border-white/50 flex items-center justify-between">
            <span className="text-xs font-bold text-brand-charcoal/60 uppercase">{kpi.label}</span>
            <span className={`text-lg font-black ${kpi.color}`}>{kpi.value}</span>
          </div>
        ))}
      </div>

      {/* Kanban Board */}
      <div className="flex-1 overflow-x-auto overflow-y-hidden">
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="flex gap-6 h-full pb-4 px-1 min-w-max items-start">
            {data.columnOrder.map(columnId => {
              const column = data.columns[columnId];
              const deals = column.dealIds.map(id => data.deals[id]).filter(d => d.title.toLowerCase().includes(searchQuery.toLowerCase()) || d.company.toLowerCase().includes(searchQuery.toLowerCase()));
              const colTotal = getColumnTotal(column);

              return (
                <div key={column.id} className="w-[340px] flex flex-col max-h-full glass-panel shadow-neu-light rounded-2xl flex-shrink-0 bg-white/30 border border-white/40">
                  {/* Column Header */}
                  <div className="p-4 border-b border-brand-charcoal/10 flex flex-col gap-1 sticky top-0 rounded-t-2xl z-10 bg-white/40 backdrop-blur-md">
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold text-brand-navy uppercase tracking-wider text-xs flex items-center gap-2">
                        {column.title}
                        <span className="bg-brand-charcoal/10 text-brand-charcoal px-2 py-0.5 rounded-full font-black text-[10px]">
                          {deals.length}
                        </span>
                      </h3>
                      <button className="text-brand-charcoal/40 hover:text-brand-navy transition-colors">
                        <MoreHorizontal size={16} />
                      </button>
                    </div>
                    <div className="text-sm font-black text-brand-purple">
                      ₹{colTotal.toLocaleString()}
                    </div>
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
                          {deals.map((deal, index) => (
                            <Draggable key={deal.id} draggableId={deal.id} index={index}>
                              {(provided, snapshot) => (
                                <div
                                  ref={provided.innerRef}
                                  {...provided.draggableProps}
                                  {...provided.dragHandleProps}
                                  className={`p-4 mb-3 rounded-xl bg-white border border-brand-charcoal/5 shadow-sm cursor-grab active:cursor-grabbing group hover:shadow-neu-light transition-all ${snapshot.isDragging ? 'rotate-2 scale-105 shadow-xl z-50' : ''}`}
                                >
                                  <div className="flex justify-between items-start mb-1">
                                    <h4 className="font-bold text-brand-navy leading-tight group-hover:text-brand-purple transition-colors">{deal.title}</h4>
                                  </div>
                                  
                                  <div className="text-lg font-black text-green-600 mb-3">
                                    ₹{deal.value.toLocaleString()}
                                  </div>

                                  <div className="flex items-center gap-1.5 text-xs text-brand-charcoal/70 mb-2 font-medium">
                                    <Building2 size={12} className="opacity-50" /> {deal.company}
                                  </div>

                                  <div className="flex justify-between items-end mt-4 pt-3 border-t border-brand-charcoal/5">
                                    <div className="flex items-center gap-1 text-[10px] font-bold text-brand-charcoal/50 uppercase tracking-wider">
                                      <Calendar size={12} /> {deal.closeDate}
                                    </div>
                                    {deal.quoteId && (
                                      <div className="flex items-center gap-1 px-2 py-1 bg-blue-50 text-blue-600 rounded text-[10px] font-bold border border-blue-100 cursor-pointer hover:bg-blue-100 transition-colors" title="View Quote">
                                        <FileText size={10} /> {deal.quoteId}
                                      </div>
                                    )}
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
    </div>
  );
};

export default DealsPipeline;
