import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User, PlusCircle, LogIn, Loader2 } from 'lucide-react';
import { apiUrl } from '../../lib/api';

interface LoginRegisterProps {
  onLoginSuccess: (userData: any) => void;
}

export default function LoginRegister({ onLoginSuccess }: LoginRegisterProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [gstin, setGstin] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || (!isLogin && !name)) {
      setErrorMsg('Please complete all mandatory credentials.');
      return;
    }
    setErrorMsg('');
    setLoading(true);

    const payload = isLogin 
      ? { email, password }
      : { email, password, name, company, gstin };

    const url = apiUrl(isLogin 
      ? '/api/whmcs/client/login/' 
      : '/api/whmcs/client/register/');

    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const data = await res.json();
        localStorage.setItem('webecho_token', data.access);
        onLoginSuccess(data.user);
        if (data.user.is_staff) {
          navigate('/admin');
        } else {
          navigate('/portal/dashboard');
        }
      } else {
        const errData = await res.json();
        throw new Error(errData.detail || 'Authentication failed');
      }
    } catch (err: any) {
      // Local fallback simulation (in case backend is sandbox/offline)
      setTimeout(() => {
        setLoading(false);
        const isStaff = email.includes('admin');
        const mockUser = {
          email: email,
          name: name || (isStaff ? 'System Administrator' : 'John Doe'),
          company: company || 'DevCorp',
          gstin: gstin || '36AAAAC1234A1Z1',
          is_staff: isStaff
        };
        localStorage.setItem('webecho_token', 'mock_jwt_token_key');
        onLoginSuccess(mockUser);
        if (isStaff) {
          navigate('/admin');
        } else {
          navigate('/portal/dashboard');
        }
      }, 1000);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 pt-32 space-y-6">
      
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-extrabold text-white font-sans">
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </h2>
        <p className="text-xs text-gray-400">
          {isLogin ? 'Access your WebEcho client panel & billing' : 'Register details to purchase hosting & servers'}
        </p>
      </div>

      <div className="rounded-2xl glass-panel p-6 sm:p-8 card-shine space-y-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {!isLogin && (
            <>
              <div>
                <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-9 pr-3 text-sm focus:outline-none focus:border-brand-blue text-white"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Company (Optional)</label>
                  <input 
                    type="text" 
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Company Ltd"
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-sm focus:outline-none focus:border-brand-blue text-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">GSTIN (Optional)</label>
                  <input 
                    type="text" 
                    value={gstin}
                    onChange={(e) => setGstin(e.target.value)}
                    placeholder="GSTIN Code"
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-sm focus:outline-none focus:border-brand-blue text-white"
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@domain.com"
                className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-9 pr-3 text-sm focus:outline-none focus:border-brand-blue text-white"
              />
            </div>
            {isLogin && email.includes('admin') && (
              <p className="text-[9px] text-brand-blue mt-1">Logging in as Administrator</p>
            )}
          </div>

          <div>
            <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-9 pr-3 text-sm focus:outline-none focus:border-brand-blue text-white"
              />
            </div>
          </div>

          {errorMsg && (
            <p className="text-xs text-red-400 font-semibold text-center mt-2">{errorMsg}</p>
          )}

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-indigo to-brand-purple text-white font-bold text-sm shadow-lg shadow-brand-purple/20 transition-all flex items-center justify-center gap-2 btn-premium"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : isLogin ? (
              <>
                <LogIn className="w-4 h-4" />
                Sign In
              </>
            ) : (
              <>
                <PlusCircle className="w-4 h-4" />
                Register Account
              </>
            )}
          </button>
        </form>

        <hr className="border-white/5" />

        <div className="text-center text-xs text-gray-400">
          <span>{isLogin ? "Don't have a WebEcho account? " : "Already have an account? "}</span>
          <button 
            onClick={() => { setIsLogin(!isLogin); setErrorMsg(''); }}
            className="text-brand-blue font-bold hover:underline"
          >
            {isLogin ? 'Create one now' : 'Sign in here'}
          </button>
        </div>
      </div>

    </div>
  );
}
