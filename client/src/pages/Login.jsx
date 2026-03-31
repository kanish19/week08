import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../api';
import { Lock, User as UserIcon, LogIn, CheckCircle } from 'lucide-react';

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const data = await api.login(formData);
      if (data.token) {
        onLogin(data);
        navigate('/');
      } else {
        setError(data.message || 'Invalid username or password');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-8 glass rounded-2xl shadow-2xl animate-fade-in border border-white/5 relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-3xl -z-10 rounded-full"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-slate-800/20 blur-3xl -z-10 rounded-full"></div>

      <div className="text-center mb-8">
        <div className="mx-auto w-16 h-16 bg-gradient-to-tr from-indigo-600 to-indigo-400 rounded-2xl flex items-center justify-center shadow-xl shadow-indigo-500/20 mb-4 animate-bounce">
          <CheckCircle className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-3xl font-bold gradient-text">Welcome Back</h2>
        <p className="text-slate-400 mt-2">Sign in to your God-Mode task manager</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-500 uppercase ml-1">Username</label>
          <div className="relative">
            <UserIcon className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
            <input 
              type="text" 
              placeholder="Your username"
              className="w-full pl-10 pr-4 py-3 bg-slate-900/50 border border-white/5 rounded-xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-600"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              required
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-500 uppercase ml-1">Password</label>
          <div className="relative">
            <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
            <input 
              type="password" 
              placeholder="••••••••"
              className="w-full pl-10 pr-4 py-3 bg-slate-900/50 border border-white/5 rounded-xl focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-600"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />
          </div>
        </div>

        {error && <p className="text-red-400 text-sm text-center bg-red-400/10 py-2 rounded-lg border border-red-400/20">{error}</p>}

        <button 
          type="submit" 
          disabled={loading}
          className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-xl shadow-indigo-600/20 active:scale-95 disabled:opacity-50"
        >
          {loading ? 'Signing in...' : <><LogIn className="w-5 h-5" /> Sign In</>}
        </button>
      </form>

      <div className="mt-8 text-center text-sm text-slate-400">
        Don't have an account? <Link to="/register" className="text-indigo-400 font-semibold hover:text-indigo-300">Create one now</Link>
      </div>
    </div>
  );
};

export default Login;
