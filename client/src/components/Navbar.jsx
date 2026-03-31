import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, User, CheckCircle } from 'lucide-react';

const Navbar = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 glass border-b border-white/10 px-6 py-4 backdrop-blur-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="p-2 bg-indigo-500 rounded-lg group-hover:rotate-12 transition-transform shadow-lg shadow-indigo-500/20">
            <CheckCircle className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight gradient-text">TaskMaster <span className="text-white/50 font-normal">GodMode</span></span>
        </Link>

        <div className="flex items-center gap-6">
          {user ? (
            <>
              <div className="flex items-center gap-2 text-sm text-slate-300">
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center border border-white/10">
                  <User className="w-4 h-4" />
                </div>
                <span>{user.username}</span>
              </div>
              <button 
                onClick={handleLogout}
                className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </>
          ) : (
            <div className="flex gap-4">
              <Link to="/login" className="text-sm font-medium hover:text-indigo-400 transition-colors">Login</Link>
              <Link to="/register" className="btn-primary py-1 px-4 text-sm">Sign Up</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
