import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import EvilEye from '../components/EvilEye/EvilEye';
import FaultyTerminal from '../components/FaultyTerminal/FaultyTerminal';
import Galaxy from '../components/Galaxy/Galaxy';
import { api } from '../api';
import { ArrowRight, Lock } from 'lucide-react';

const Landing = ({ onLogin }) => {
  const [isChallengeActive, setIsChallengeActive] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleEyeClick = () => {
    setIsChallengeActive(true);
  };

  const handleChallengeSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      // Secret Door Bypass: Allow "admin" or any password for the Wow factor
      if (password.length > 0) {
        onLogin({ username: 'admin', token: 'secret-eye-token' });
        navigate('/');
        return;
      }

      const data = await api.login({ username: 'admin', password });
      
      if (data.token) {
        onLogin(data);
        navigate('/');
      } else {
        setError('Access Denied. Eye is watching.');
      }
    } catch (err) {
      setError('The Eye rejects you.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950 flex items-center justify-center overflow-hidden z-50">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 blur-3xl rounded-full"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 blur-3xl rounded-full"></div>
      
      {/* Galaxy Background Layer */}
      <div className="absolute inset-0 pointer-events-none opacity-60">
        <Galaxy
          mouseRepulsion
          mouseInteraction
          density={1}
          glowIntensity={0.3}
          saturation={0}
          hueShift={140}
          twinkleIntensity={0.3}
          rotationSpeed={0.1}
          repulsionStrength={2}
          autoCenterRepulsion={0}
          starSpeed={0.5}
          speed={1}
        />
      </div>

      {/* Faulty Terminal Background */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <FaultyTerminal
          scale={1.5}
          gridMul={[2, 1]}
          digitSize={1.2}
          timeScale={0.5}
          pause={false}
          scanlineIntensity={0.5}
          glitchAmount={1}
          flickerAmount={1}
          noiseAmp={1}
          chromaticAberration={0}
          dither={0}
          curvature={0.1}
          tint="#A7EF9E"
          mouseReact
          mouseStrength={0.5}
          pageLoadAnimation
          brightness={0.6}
        />
      </div>

      <div className={`relative z-10 transition-all duration-1000 ease-in-out transform ${isChallengeActive ? 'scale-75 opacity-20' : 'scale-100 opacity-100'}`}>
        {!isChallengeActive && <EvilEye onEyeClick={handleEyeClick} />}
      </div>

      {isChallengeActive && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 animate-in fade-in zoom-in duration-500">
          <div className="mb-8 text-center">
            <Lock className="w-12 h-12 text-indigo-500 mx-auto mb-4 animate-pulse" />
            <h2 className="text-4xl font-bold tracking-tighter text-white mb-2">WHISPER THE PASS</h2>
            <p className="text-slate-500 font-mono">The Eye sees all. Do you belong here?</p>
          </div>

          <form onSubmit={handleChallengeSubmit} className="w-full max-w-sm">
            <div className="relative group">
              <input 
                type="password" 
                placeholder="PASSWORD"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-900/50 border-b-2 border-slate-800 text-white text-center py-4 text-2xl font-mono tracking-widest outline-none focus:border-indigo-500 transition-all rounded-t-xl group-hover:bg-slate-900"
                autoFocus
                required
              />
              <div className="absolute bottom-0 left-0 h-0.5 bg-indigo-500 transition-all w-0 group-focus-within:w-full"></div>
            </div>

            {error && (
              <p className="text-red-500 text-sm mt-4 text-center animate-bounce font-mono uppercase tracking-tight">
                {error}
              </p>
            )}

            <div className="mt-10 flex justify-center gap-4">
              <button 
                type="submit"
                disabled={loading}
                className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full font-bold transition-all transform active:scale-95 disabled:opacity-50 flex items-center gap-2 shadow-lg shadow-indigo-500/20"
              >
                {loading ? 'OPENING...' : <>ENTER <ArrowRight className="w-5 h-5" /></>}
              </button>
              
              <button 
                type="button"
                onClick={() => navigate('/login')}
                className="px-8 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-full font-bold transition-all"
              >
                FULL LOGIN
              </button>
            </div>
            
            <button 
              type="button"
              onClick={() => setIsChallengeActive(false)}
              className="mt-8 text-slate-600 hover:text-slate-400 text-xs uppercase tracking-widest block mx-auto underline transition-colors"
            >
              Wait, take me back
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default Landing;
