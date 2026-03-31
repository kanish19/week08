import React, { useState, useEffect } from 'react';
import { api } from '../api';
import TaskCard from '../components/TaskCard';
import { Plus, ListTodo, Filter, CheckCircle2, CircleDashed, Loader2 } from 'lucide-react';

const Dashboard = ({ user }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', description: '' });
  const [filter, setFilter] = useState('all'); // all, pending, completed

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const data = await api.getTasks();
      if (Array.isArray(data)) setTasks(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!newTask.title.trim()) return;
    try {
      await api.createTask(newTask);
      setNewTask({ title: '', description: '' });
      setShowForm(false);
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await api.deleteTask(id);
      setTasks(tasks.filter(t => t._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleStatus = async (task) => {
    try {
      const newStatus = task.status === 'completed' ? 'pending' : 'completed';
      await api.updateTask(task._id, { status: newStatus });
      setTasks(tasks.map(t => t._id === task._id ? { ...t, status: newStatus } : t));
    } catch (err) {
      console.error(err);
    }
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === 'all') return true;
    return t.status === filter;
  });

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
      {/* Header section with stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="glass p-6 rounded-2xl border-l-4 border-l-indigo-500">
          <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">Total Tasks</p>
          <h3 className="text-3xl font-bold mt-1">{tasks.length}</h3>
        </div>
        <div className="glass p-6 rounded-2xl border-l-4 border-l-orange-500">
          <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">Pending</p>
          <h3 className="text-3xl font-bold mt-1">{tasks.filter(t => t.status !== 'completed').length}</h3>
        </div>
        <div className="glass p-6 rounded-2xl border-l-4 border-l-emerald-500">
          <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">Completed</p>
          <h3 className="text-3xl font-bold mt-1">{tasks.filter(t => t.status === 'completed').length}</h3>
        </div>
        <button 
          onClick={() => setShowForm(true)}
          className="bg-indigo-600 hover:bg-indigo-500 p-6 rounded-2xl flex items-center justify-center gap-3 transition-all active:scale-95 shadow-xl shadow-indigo-600/20 group"
        >
          <div className="p-2 bg-white/20 rounded-lg group-hover:rotate-90 transition-transform">
            <Plus className="w-6 h-6 text-white" />
          </div>
          <span className="text-lg font-bold">New Task</span>
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <div className="w-full md:w-64 space-y-4">
          <div className="glass p-4 rounded-xl sticky top-24">
            <div className="flex items-center gap-2 mb-4 text-slate-400">
              <Filter className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-widest">Filter by status</span>
            </div>
            <div className="space-y-2">
              <button 
                onClick={() => setFilter('all')}
                className={`w-full text-left px-4 py-3 rounded-lg flex items-center justify-between transition-all ${filter === 'all' ? 'bg-indigo-600 text-white font-bold' : 'hover:bg-white/5 text-slate-400'}`}
              >
                <span>All Tasks</span>
                <ListTodo className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setFilter('pending')}
                className={`w-full text-left px-4 py-3 rounded-lg flex items-center justify-between transition-all ${filter === 'pending' ? 'bg-orange-600 text-white font-bold' : 'hover:bg-white/5 text-slate-400'}`}
              >
                <span>Pending</span>
                <CircleDashed className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setFilter('completed')}
                className={`w-full text-left px-4 py-3 rounded-lg flex items-center justify-between transition-all ${filter === 'completed' ? 'bg-emerald-600 text-white font-bold' : 'hover:bg-white/5 text-slate-400'}`}
              >
                <span>Completed</span>
                <CheckCircle2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Task Feed */}
        <div className="flex-1 space-y-4">
          {loading ? (
            <div className="h-64 glass rounded-2xl flex flex-col items-center justify-center text-slate-400 gap-4">
              <Loader2 className="w-10 h-10 animate-spin" />
              <p>Fetching your tasks...</p>
            </div>
          ) : filteredTasks.length > 0 ? (
            <div className="grid grid-cols-1 gap-4">
              {filteredTasks.map(task => (
                <TaskCard 
                  key={task._id} 
                  task={task} 
                  onDelete={handleDeleteTask} 
                  onToggle={handleToggleStatus} 
                />
              ))}
            </div>
          ) : (
            <div className="h-64 glass rounded-2xl flex flex-col items-center justify-center text-slate-400 gap-4 border-dashed border-2 border-white/5">
              <ListTodo className="w-12 h-12 opacity-20" />
              <p className="text-lg">No {filter !== 'all' ? filter : ''} tasks found.</p>
              <button 
                onClick={() => setShowForm(true)}
                className="text-indigo-400 hover:text-indigo-300 font-semibold"
              >
                Create your first task now
              </button>
            </div>
          )}
        </div>
      </div>

      {/* New Task Dialog (Simplified for this version) */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="glass w-full max-w-lg p-8 rounded-3xl border border-white/10 shadow-2xl relative">
            <h3 className="text-2xl font-bold mb-6 gradient-text">Create New Task</h3>
            <form onSubmit={handleCreateTask} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase ml-1">Title</label>
                <input 
                  autoFocus
                  type="text" 
                  placeholder="What needs to be done?"
                  className="w-full px-4 py-3 bg-slate-900 border border-white/5 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase ml-1">Description</label>
                <textarea 
                  rows="3"
                  placeholder="Optional details..."
                  className="w-full px-4 py-3 bg-slate-900 border border-white/5 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none"
                  value={newTask.description}
                  onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                />
              </div>
              <div className="flex gap-4 mt-8">
                <button 
                  type="button" 
                  onClick={() => setShowForm(false)}
                  className="flex-1 py-3 px-6 glass hover:bg-white/5 rounded-xl font-bold transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="flex-1 py-3 px-6 bg-indigo-600 hover:bg-indigo-500 rounded-xl font-bold transition-all shadow-xl shadow-indigo-600/20"
                >
                  Add Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
