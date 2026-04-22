'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';
import { Mail, Lock, User, Phone, MapPin, Eye, EyeOff, Leaf, ShoppingBag, ArrowRight, Sprout, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<'farmer' | 'customer' | null>(null);
  const router = useRouter();
  const { login, register } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', address: '', farmName: '', farmDescription: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      if (isLogin) {
        const result = await login(form.email, form.password);
        if (result.success) {
          toast.success('Welcome back! 🎉');
          const stored = localStorage.getItem('farmdirect_current_user');
          if (stored) {
            const user = JSON.parse(stored);
            router.push(user.role === 'farmer' ? '/farmer/dashboard' : user.role === 'admin' ? '/admin/dashboard' : '/shop');
          }
        } else { toast.error(result.error || 'Login failed'); }
      } else {
        if (!selectedRole) { toast.error('Please select a role'); setIsLoading(false); return; }
        const result = await register({ name: form.name, email: form.email, password: form.password, role: selectedRole, phone: form.phone, address: form.address, farmName: form.farmName, farmDescription: form.farmDescription });
        if (result.success) {
          toast.success('Account created! 🌱');
          router.push(selectedRole === 'farmer' ? '/farmer/dashboard' : '/shop');
        } else { toast.error(result.error || 'Registration failed'); }
      }
    } catch { toast.error('Something went wrong'); }
    setIsLoading(false);
  };

  const ps = () => { const p = form.password; if (!p.length) return 0; let s = 0; if (p.length >= 6) s++; if (p.length >= 8) s++; if (/[A-Z]/.test(p)) s++; if (/[0-9]/.test(p)) s++; return Math.min(s, 4); };
  const sColors = ['#ef4444', '#f97316', '#eab308', '#22c55e'];
  const sLabels = ['Weak', 'Fair', 'Good', 'Strong'];

  return (
    <div className="min-h-screen flex relative overflow-hidden" style={{ background: 'var(--background)' }}>
      <div className="hidden lg:flex lg:w-1/2 relative items-center justify-center" style={{ background: 'var(--gradient-hero)' }}>
        <div className="absolute inset-0 overflow-hidden">
          {['🥕','🍅','🥬','🌽','🥦','🍋'].map((e, i) => (
            <motion.div key={i} className="absolute text-5xl opacity-10" style={{ top: `${15+i*14}%`, left: `${10+i*15}%` }}
              animate={{ y: [0,-20,0], rotate: [0,10,0] }} transition={{ duration: 4+i, repeat: Infinity, ease: 'easeInOut' }}>{e}</motion.div>
          ))}
          <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-primary/10 blur-[120px]" />
        </div>
        <div className="relative z-10 max-w-md px-8">
          <Link href="/" className="flex items-center gap-2 mb-10"><span className="text-3xl">🌱</span><span className="font-heading text-2xl font-bold text-white">FarmDirect</span></Link>
          <h2 className="font-heading text-4xl font-bold text-white leading-tight mb-6">{isLogin ? 'Welcome Back!' : 'Join the Farm Revolution'}</h2>
          <p className="text-white/60 text-lg leading-relaxed">{isLogin ? 'Sign in to access your dashboard and connect with customers.' : 'Create your account and start buying fresh produce from local farmers.'}</p>
          <div className="mt-10 space-y-4">
            {['No middlemen, better prices','Fresh from farm to table','Support local farmers'].map((t, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5+i*0.1 }} className="flex items-center gap-3">
                <CheckCircle2 size={18} className="text-primary-light" /><span className="text-white/70 text-sm">{t}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-12 lg:px-12">
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <Link href="/" className="flex items-center gap-2"><span className="text-2xl">🌱</span><span className="font-heading text-xl font-bold gradient-text">FarmDirect</span></Link>
          </div>
          <h2 className="font-heading text-3xl font-bold mb-2">{isLogin ? 'Sign In' : 'Create Account'}</h2>
          <p className="text-muted mb-8">{isLogin ? 'Enter your credentials to continue' : 'Fill in your details to get started'}</p>

          {isLogin && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 p-4 rounded-2xl bg-primary/5 border border-primary/20">
              <p className="text-xs font-medium text-primary mb-2">Demo Accounts:</p>
              <div className="space-y-1 text-xs text-muted">
                <p>👨‍🌾 Farmer: rajesh@farm.com / farmer123</p>
                <p>🛒 Customer: priya@email.com / customer123</p>
                <p>👨‍💼 Admin: admin@farmdirect.com / admin123</p>
              </div>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <AnimatePresence mode="wait">
              {!isLogin && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="space-y-4 overflow-hidden">
                  <div className="grid grid-cols-2 gap-3 mb-2">
                    {[{ role: 'farmer' as const, label: 'Farmer', desc: 'Sell produce', emoji: '🌾' }, { role: 'customer' as const, label: 'Customer', desc: 'Buy fresh', emoji: '🛒' }].map(({ role, label, desc, emoji }) => (
                      <motion.button key={role} type="button" whileTap={{ scale: 0.98 }} onClick={() => setSelectedRole(role)}
                        className={`p-4 rounded-2xl border-2 text-left transition-all ${selectedRole === role ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/30'}`}>
                        <span className="text-2xl mb-2 block">{emoji}</span><p className="font-medium text-sm">{label}</p><p className="text-xs text-muted">{desc}</p>
                      </motion.button>
                    ))}
                  </div>
                  <div className="relative"><User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" /><input type="text" placeholder="Full Name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-border bg-surface text-sm" required={!isLogin} /></div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="relative"><Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" /><input type="email" placeholder="Email Address" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-border bg-surface text-sm" required /></div>

            <div className="relative">
              <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
              <input type={showPassword ? 'text' : 'password'} placeholder="Password" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} className="w-full pl-11 pr-12 py-3.5 rounded-xl border border-border bg-surface text-sm" required />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted">{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button>
            </div>

            {!isLogin && form.password.length > 0 && (
              <div className="flex items-center gap-2">
                <div className="flex-1 flex gap-1">{Array.from({ length: 4 }).map((_, i) => (<div key={i} className="h-1 flex-1 rounded-full transition-all" style={{ background: i < ps() ? sColors[ps()-1] : 'var(--border)' }} />))}</div>
                <span className="text-xs" style={{ color: sColors[ps()-1] }}>{ps() > 0 ? sLabels[ps()-1] : ''}</span>
              </div>
            )}

            <AnimatePresence>
              {!isLogin && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="space-y-4 overflow-hidden">
                  <div className="relative"><Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" /><input type="tel" placeholder="Phone (optional)" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-border bg-surface text-sm" /></div>
                  <div className="relative"><MapPin size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" /><input type="text" placeholder="Address" value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-border bg-surface text-sm" /></div>
                  {selectedRole === 'farmer' && (<>
                    <div className="relative"><Sprout size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" /><input type="text" placeholder="Farm Name" value={form.farmName} onChange={e => setForm(f => ({ ...f, farmName: e.target.value }))} className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-border bg-surface text-sm" required /></div>
                    <textarea placeholder="About your farm..." value={form.farmDescription} onChange={e => setForm(f => ({ ...f, farmDescription: e.target.value }))} className="w-full px-4 py-3.5 rounded-xl border border-border bg-surface text-sm resize-none h-20" />
                  </>)}
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button type="submit" disabled={isLoading} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
              className="w-full py-4 rounded-xl bg-primary text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-primary/25 disabled:opacity-60 btn-ripple">
              {isLoading ? <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full" /> : <>{isLogin ? 'Sign In' : 'Create Account'}<ArrowRight size={16} /></>}
            </motion.button>
          </form>

          <p className="text-center text-sm text-muted mt-6">{isLogin ? "Don't have an account?" : 'Already have an account?'} <button onClick={() => { setIsLogin(!isLogin); setSelectedRole(null); }} className="text-primary font-medium hover:underline">{isLogin ? 'Sign Up' : 'Sign In'}</button></p>
        </motion.div>
      </div>
    </div>
  );
}
