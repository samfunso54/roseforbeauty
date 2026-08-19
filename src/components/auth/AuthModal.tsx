import React, { useState } from 'react';
import { 
  X, 
  User as UserIcon, 
  Mail, 
  Lock, 
  Sparkles, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle,
  KeyRound
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { BrandLogo } from '../common/BrandLogo';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'signin' | 'signup' | 'forgot';
}

export function AuthModal({ isOpen, onClose, initialMode = 'signin' }: AuthModalProps) {
  const { login, register, googleLogin } = useAuth();

  const [mode, setMode] = useState<'signin' | 'signup' | 'forgot' | 'reset'>(initialMode);
  
  // Sign In & Sign Up Form Data
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Forgot / Reset Password state
  const [resetToken, setResetToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [resetMessage, setResetMessage] = useState<{ type: 'success' | 'error'; text: string; devToken?: string } | null>(null);

  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setIsLoading(true);

    const res = await login(email, password);
    setIsLoading(false);
    if (res.success) {
      onClose();
    } else {
      setErrorMessage(res.message || 'Invalid email or password.');
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match.');
      return;
    }

    if (password.length < 6) {
      setErrorMessage('Password must be at least 6 characters.');
      return;
    }

    setIsLoading(true);
    const res = await register(name, email, password);
    setIsLoading(false);
    if (res.success) {
      onClose();
    } else {
      setErrorMessage(res.message || 'Registration failed.');
    }
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    const res = await googleLogin();
    setIsLoading(false);
    if (res.success) {
      onClose();
    } else {
      setErrorMessage(res.message || 'Google sign in failed.');
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setResetMessage({ type: 'error', text: 'Please enter your account email address.' });
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      setIsLoading(false);
      setResetMessage({
        type: 'success',
        text: data.message,
        devToken: data.devResetToken
      });
      if (data.devResetToken) {
        setResetToken(data.devResetToken);
      }
    } catch {
      setIsLoading(false);
      setResetMessage({ type: 'error', text: 'Password reset request failed.' });
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetToken || !newPassword) {
      setResetMessage({ type: 'error', text: 'Token and new password are required.' });
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: resetToken, newPassword })
      });
      const data = await res.json();
      setIsLoading(false);
      if (res.ok) {
        setResetMessage({ type: 'success', text: data.message });
        setTimeout(() => {
          setMode('signin');
          setResetMessage(null);
        }, 1500);
      } else {
        setResetMessage({ type: 'error', text: data.error || 'Failed to reset password.' });
      }
    } catch {
      setIsLoading(false);
      setResetMessage({ type: 'error', text: 'Failed to connect to reset server.' });
    }
  };

  // Demo 1-Click Login shortcuts
  const handleQuickDemo = async (role: 'admin' | 'customer') => {
    if (role === 'admin') {
      setEmail('admin@accessoriesbyrose.com');
      setPassword('admin123456');
      setIsLoading(true);
      await login('admin@accessoriesbyrose.com', 'admin123456');
      setIsLoading(false);
      onClose();
    } else {
      setEmail('sophia@luxury.com');
      setPassword('password123');
      setIsLoading(true);
      await login('sophia@luxury.com', 'password123');
      setIsLoading(false);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="relative bg-[#111111] text-[#F5F5F0] rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-white/10 z-10 animate-in fade-in zoom-in-95 duration-200 my-auto">
        
        {/* Top Close Button */}
        <button
          id="auth-modal-close-btn"
          aria-label="Close Authentication Dialog"
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 text-stone-400 hover:text-white rounded-full hover:bg-white/10 z-20"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Brand Header */}
          <div className="text-center space-y-2">
            <div className="flex justify-center">
              <BrandLogo size="lg" />
            </div>
            <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.25em] text-[#C5A059] font-bold">
              <Sparkles className="w-3 h-3 text-[#C5A059]" />
              <span>Accessories by Rose Atelier</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#F5F5F0] font-light">
              {mode === 'signin' && 'Sign In to Your Salon'}
              {mode === 'signup' && 'Create Your Account'}
              {mode === 'forgot' && 'Reset Account Access'}
              {mode === 'reset' && 'Create New Password'}
            </h3>
            <p className="text-xs text-stone-400 font-light">
              {mode === 'signin' && 'Access your private orders, saved wishlist & bespoke quotes.'}
              {mode === 'signup' && 'Join the Rose Inner Circle for VIP salon privileges.'}
              {mode === 'forgot' && 'Enter your email to receive a secure password reset link.'}
              {mode === 'reset' && 'Enter your authorization token and new secure password.'}
            </p>
          </div>

          {/* Error Message Toast */}
          {errorMessage && (
            <div className="p-3 bg-rose-950/60 border border-rose-800 text-rose-300 text-xs rounded-xl flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* SIGN IN FORM */}
          {mode === 'signin' && (
            <form onSubmit={handleSignIn} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[11px] uppercase tracking-wider font-medium text-stone-300">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="e.g. sophia@luxury.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-white/10 bg-[#161616] text-xs text-[#F5F5F0] placeholder-stone-600 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] uppercase tracking-wider font-medium text-stone-300">Password</label>
                  <button
                    type="button"
                    onClick={() => {
                      setMode('forgot');
                      setErrorMessage('');
                    }}
                    className="text-[11px] text-[#C5A059] hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-white/10 bg-[#161616] text-xs text-[#F5F5F0] placeholder-stone-600 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
              </div>

              <button
                id="auth-submit-signin-btn"
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 bg-[#C5A059] text-black text-xs font-bold tracking-[0.2em] uppercase rounded-full hover:bg-[#d8b46e] transition-all shadow-lg disabled:opacity-50"
              >
                {isLoading ? 'VERIFYING CREDENTIALS...' : 'SIGN IN'}
              </button>

              {/* Social Login */}
              <div className="relative my-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/10" />
                </div>
                <div className="relative flex justify-center text-[10px] uppercase tracking-widest text-stone-400">
                  <span className="bg-[#111111] px-3">or continue with</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleGoogleSignIn}
                className="w-full py-3 bg-[#181818] border border-white/10 text-stone-200 text-xs font-semibold uppercase tracking-wider rounded-full hover:bg-[#222222] transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span>CONTINUE WITH GOOGLE</span>
              </button>

              {/* Demo 1-Click Buttons */}
              <div className="pt-3 border-t border-white/10 space-y-2">
                <p className="text-[10px] text-stone-400 uppercase tracking-widest text-center">Fast Demo Access (Evaluation):</p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleQuickDemo('admin')}
                    className="py-2 px-2.5 bg-[#181818] text-[#C5A059] border border-[#C5A059]/40 text-[10px] uppercase tracking-wider font-semibold rounded-xl hover:bg-[#222222] transition-all flex items-center justify-center gap-1.5"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Admin Access</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickDemo('customer')}
                    className="py-2 px-2.5 bg-[#181818] text-stone-200 border border-white/10 text-[10px] uppercase tracking-wider font-semibold rounded-xl hover:bg-[#222222] transition-all flex items-center justify-center gap-1.5"
                  >
                    <UserIcon className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span>Customer Demo</span>
                  </button>
                </div>
              </div>

              <p className="text-center text-xs text-stone-400 pt-2">
                Don&apos;t have an account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('signup');
                    setErrorMessage('');
                  }}
                  className="font-semibold text-[#C5A059] hover:underline"
                >
                  Create Account
                </button>
              </p>
            </form>
          )}

          {/* SIGN UP FORM */}
          {mode === 'signup' && (
            <form onSubmit={handleSignUp} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[11px] uppercase tracking-wider font-medium text-stone-300">Full Name</label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Lady Vivienne Sterling"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-white/10 bg-[#161616] text-xs text-[#F5F5F0] placeholder-stone-600 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] uppercase tracking-wider font-medium text-stone-300">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="e.g. vivienne@luxury.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-white/10 bg-[#161616] text-xs text-[#F5F5F0] placeholder-stone-600 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] uppercase tracking-wider font-medium text-stone-300">Password (Min 6 Characters)</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-white/10 bg-[#161616] text-xs text-[#F5F5F0] placeholder-stone-600 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] uppercase tracking-wider font-medium text-stone-300">Confirm Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-white/10 bg-[#161616] text-xs text-[#F5F5F0] placeholder-stone-600 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
              </div>

              <button
                id="auth-submit-signup-btn"
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 bg-[#C5A059] text-black text-xs font-bold tracking-[0.2em] uppercase rounded-full hover:bg-[#d8b46e] transition-all shadow-lg disabled:opacity-50"
              >
                {isLoading ? 'CREATING ATELIER ACCOUNT...' : 'CREATE ACCOUNT'}
              </button>

              <button
                type="button"
                onClick={handleGoogleSignIn}
                className="w-full py-3 bg-[#181818] border border-white/10 text-stone-200 text-xs font-semibold uppercase tracking-wider rounded-full hover:bg-[#222222] transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span>CONTINUE WITH GOOGLE</span>
              </button>

              <p className="text-center text-xs text-stone-400 pt-2">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('signin');
                    setErrorMessage('');
                  }}
                  className="font-semibold text-[#C5A059] hover:underline"
                >
                  Sign In
                </button>
              </p>
            </form>
          )}

          {/* FORGOT PASSWORD FORM */}
          {mode === 'forgot' && (
            <div className="space-y-4">
              <form onSubmit={handleForgotPassword} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[11px] uppercase tracking-wider font-medium text-stone-300">Registered Email Address</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      placeholder="e.g. sophia@luxury.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-white/10 bg-[#161616] text-xs text-[#F5F5F0] placeholder-stone-600 focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>
                </div>

                {resetMessage && (
                  <div className={`p-3 rounded-xl text-xs space-y-2 ${resetMessage.type === 'success' ? 'bg-emerald-950/60 border border-emerald-800 text-emerald-300' : 'bg-rose-950/60 border border-rose-800 text-rose-300'}`}>
                    <p>{resetMessage.text}</p>
                    {resetMessage.devToken && (
                      <div className="p-2 bg-[#161616] rounded border border-[#C5A059]/40">
                        <p className="text-[10px] text-stone-400 uppercase tracking-wider font-bold">Local Dev Reset Token:</p>
                        <p className="font-mono text-[11px] text-[#C5A059] break-all">{resetMessage.devToken}</p>
                        <button
                          type="button"
                          onClick={() => setMode('reset')}
                          className="mt-2 text-[11px] font-bold text-[#C5A059] underline block"
                        >
                          → Click here to Enter New Password with Token
                        </button>
                      </div>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 bg-[#C5A059] text-black text-xs font-bold tracking-[0.2em] uppercase rounded-full hover:bg-[#d8b46e] transition-all shadow-lg disabled:opacity-50"
                >
                  {isLoading ? 'GENERATING SECURE RESET LINK...' : 'DISPATCH RESET LINK'}
                </button>

                <div className="flex items-center justify-between text-xs text-stone-400 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMode('signin');
                      setResetMessage(null);
                    }}
                    className="hover:underline"
                  >
                    ← Back to Sign In
                  </button>

                  <button
                    type="button"
                    onClick={() => setMode('reset')}
                    className="text-[#C5A059] font-medium hover:underline"
                  >
                    Have a Token? Reset Here →
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* RESET PASSWORD WITH TOKEN */}
          {mode === 'reset' && (
            <form onSubmit={handleResetPassword} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[11px] uppercase tracking-wider font-medium text-stone-300">Reset Token</label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="rst_••••••••••••"
                    value={resetToken}
                    onChange={(e) => setResetToken(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-white/10 bg-[#161616] text-xs font-mono text-[#F5F5F0] focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] uppercase tracking-wider font-medium text-stone-300">New Password (Min 6 Characters)</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-white/10 bg-[#161616] text-xs text-[#F5F5F0] focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
              </div>

              {resetMessage && (
                <div className={`p-3 rounded-xl text-xs ${resetMessage.type === 'success' ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-800' : 'bg-rose-950/60 text-rose-300 border border-rose-800'}`}>
                  {resetMessage.text}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 bg-[#C5A059] text-black text-xs font-bold tracking-[0.2em] uppercase rounded-full hover:bg-[#d8b46e] transition-all shadow-lg disabled:opacity-50"
              >
                {isLoading ? 'UPDATING SECURE CREDENTIALS...' : 'CONFIRM NEW PASSWORD'}
              </button>

              <button
                type="button"
                onClick={() => setMode('signin')}
                className="w-full text-center text-xs text-stone-400 hover:underline pt-2"
              >
                Back to Sign In
              </button>
            </form>
          )}

        </div>

      </div>
    </div>
  );
}
