import React, { useState } from 'react';
import { CheckSquare, Plus, Clock, User, ArrowRight, CheckCircle2, Circle, Clock3 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MOCK_TASKS = [];

const priorityColors = {
  High: 'text-red-600 bg-red-50 border-red-200',
  Medium: 'text-orange-600 bg-orange-50 border-orange-200',
  Low: 'text-blue-600 bg-blue-50 border-blue-200'
};

const TaskBoard = () => {
  const [tasks, setTasks] = useState(MOCK_TASKS);
  const [draggedTask, setDraggedTask] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleDragStart = (e, task) => {
    setDraggedTask(task);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, status) => {
    e.preventDefault();
    if (draggedTask && draggedTask.status !== status) {
      setTasks(tasks.map(t => t.id === draggedTask.id ? { ...t, status } : t));
    }
    setDraggedTask(null);
  };

  const markDoneInline = (taskId) => {
    setTasks(tasks.map(t => t.id === taskId ? { ...t, status: 'Done' } : t));
  };

  const renderColumn = (title, status, icon, colorClass) => {
    const columnTasks = tasks.filter(t => t.status === status);
    
    return (
      <div 
        className="flex-1 bg-[#f1f3f5] rounded-2xl p-4 flex flex-col min-h-[500px]"
        onDragOver={handleDragOver}
        onDrop={(e) => handleDrop(e, status)}
      >
        <div className="flex justify-between items-center mb-4 px-2">
          <h3 className="font-black text-brand-navy flex items-center gap-2">
            <span className={colorClass}>{icon}</span> {title}
          </h3>
          <span className="bg-white text-xs font-bold text-gray-500 px-2 py-0.5 rounded-full shadow-sm">{columnTasks.length}</span>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto custom-scrollbar pr-1">
          {columnTasks.map(task => (
            <div 
              key={task.id}
              draggable
              onDragStart={(e) => handleDragStart(e, task)}
              className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 cursor-grab active:cursor-grabbing hover:shadow-md transition-all group relative"
            >
              <div className="flex justify-between items-start mb-2">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${priorityColors[task.priority]}`}>
                  {task.priority}
                </span>
                {status !== 'Done' && (
                  <button onClick={() => markDoneInline(task.id)} className="text-gray-300 hover:text-green-500 transition-colors opacity-0 group-hover:opacity-100">
                    <CheckCircle2 size={18}/>
                  </button>
                )}
              </div>
              
              <h4 className={`font-bold text-sm mb-3 ${status === 'Done' ? 'text-gray-400 line-through' : 'text-brand-navy'}`}>
                {task.title}
              </h4>
              
              <div className="flex justify-between items-center pt-3 border-t border-gray-50 text-[10px] font-bold text-gray-500">
                <span className="flex items-center gap-1"><Clock size={12}/> {task.date}</span>
                <span className="flex items-center gap-1 bg-gray-100 px-1.5 py-0.5 rounded"><User size={12}/> {task.assignee}</span>
              </div>
            </div>
          ))}
          
          {columnTasks.length === 0 && (
            <div className="h-24 flex items-center justify-center border-2 border-dashed border-gray-200 rounded-xl text-xs font-bold text-gray-400">
              Drop tasks here
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2"><CheckSquare className="text-brand-purple" /> Task Board</h1>
          <p className="text-brand-charcoal/60 text-sm mt-1">Manage and track tasks using a simple Kanban workflow.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg shadow-md font-bold hover:bg-brand-purple transition-all">
          <Plus size={16} /> Add Task
        </button>
      </div>

      <div className="glass-panel p-6 shadow-neu-light">
        <div className="flex gap-6 overflow-x-auto min-w-[800px]">
          {renderColumn('To Do', 'To Do', <Circle size={16}/>, 'text-gray-500')}
          {renderColumn('In Progress', 'In Progress', <Clock3 size={16}/>, 'text-blue-500')}
          {renderColumn('Done', 'Done', <CheckCircle2 size={16}/>, 'text-green-500')}
        </div>
      </div>

      {/* Basic Add Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setShowModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-neu-dark overflow-hidden p-6 space-y-4">
              <h2 className="text-xl font-black text-brand-navy mb-4">New Task</h2>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Task Title</label>
                <input type="text" className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-brand-purple font-semibold" autoFocus/>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Due Date</label>
                  <input type="date" className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none font-semibold"/>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Priority</label>
                  <select className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none bg-white font-semibold">
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Assignee</label>
                <select className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none bg-white font-semibold">
                  <option>Me</option>
                  <option>Rajesh Sharma</option>
                  <option>Priya Patel</option>
                </select>
              </div>
              <div className="pt-4 flex justify-end gap-2">
                <button onClick={() => setShowModal(false)} className="px-4 py-2 font-bold text-gray-500 hover:bg-gray-100 rounded-lg">Cancel</button>
                <button onClick={() => setShowModal(false)} className="px-4 py-2 font-bold bg-brand-navy text-white rounded-lg shadow hover:bg-brand-purple">Save Task</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TaskBoard;
