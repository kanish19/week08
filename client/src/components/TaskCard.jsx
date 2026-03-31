import React from 'react';
import { Trash2, CheckCircle2, Circle, Clock, MessageSquareText } from 'lucide-react';

const TaskCard = ({ task, onDelete, onToggle }) => {
  const isCompleted = task.status === 'completed';

  return (
    <div className={`group glass p-6 rounded-2xl border-l-4 transition-all duration-300 hover:translate-x-1 ${isCompleted ? 'border-emerald-500 opacity-60' : 'border-indigo-500 shadow-lg shadow-indigo-500/5'}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-2 mb-1">
            <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full ${isCompleted ? 'bg-emerald-500/20 text-emerald-400' : 'bg-orange-500/20 text-orange-400'}`}>
              {task.status}
            </span>
            <span className="text-slate-500 text-[10px] uppercase font-bold tracking-widest flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {new Date(task.createdAt).toLocaleDateString()}
            </span>
          </div>
          
          <h4 className={`text-xl font-semibold transition-all ${isCompleted ? 'line-through text-slate-500' : 'text-slate-100'}`}>
            {task.title}
          </h4>
          
          {task.description && (
            <div className="flex gap-2 text-slate-400 text-sm">
              <MessageSquareText className="w-4 h-4 mt-0.5 opacity-50 shrink-0" />
              <p className="leading-relaxed">{task.description}</p>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={() => onToggle(task)}
            className={`p-3 rounded-xl transition-all ${isCompleted ? 'bg-orange-500/10 text-orange-400 hover:bg-orange-500/20' : 'bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20'}`}
            title={isCompleted ? 'Mark as pending' : 'Mark as completed'}
          >
            {isCompleted ? <Circle className="w-5 h-5" /> : <CheckCircle2 className="w-5 h-5" />}
          </button>
          
          <button 
            onClick={() => onDelete(task._id)}
            className="p-3 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-xl transition-all"
            title="Delete task"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
