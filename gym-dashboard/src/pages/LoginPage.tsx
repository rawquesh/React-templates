import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Dumbbell, Loader2 } from 'lucide-react';
import { useToast } from '@/components/ui';
import { useAuth } from '@/contexts/AuthContext';

const LoginPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    email: 'admin@fitcore.gym',
    password: 'admin123',
    firstName: '',
    lastName: '',
    gymName: '',
  });
  const navigate = useNavigate();
  const { toast } = useToast();
  const { login } = useAuth();

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();

    if (isLogin) {
      if (!form.email || !form.password) {
        toast({ type: 'error', title: 'Missing fields', message: 'Please enter email and password' });
        return;
      }
      setLoading(true);
      await new Promise(r => setTimeout(r, 800));
      await login(form.email, form.password);
      setLoading(false);
      toast({ type: 'success', title: 'Welcome back!', message: 'Signing you in...' });
      navigate('/');
    } else {
      if (!form.email || !form.password || !form.firstName || !form.lastName || !form.gymName) {
        toast({ type: 'error', title: 'Missing fields', message: 'Please fill in all fields' });
        return;
      }
      setLoading(true);
      await new Promise(r => setTimeout(r, 800));
      await login(form.email, form.password);
      setLoading(false);
      toast({ type: 'success', title: 'Account created!', message: 'Welcome to FitCore!' });
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel — branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 relative overflow-hidden">
        {/* Background shapes */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-400/15 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-white/10 rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] border border-white/10 rounded-full" />
        </div>

        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-white/20 flex items-center justify-center">
              <Dumbbell className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="text-white font-bold text-xl">FitCore</span>
              <span className="text-white/60 text-xs block -mt-0.5">Admin Dashboard</span>
            </div>
          </div>

          {/* Center content */}
          <div className="space-y-6">
            <h1 className="text-4xl font-bold text-white leading-tight">
              Manage your gym<br />
              <span className="text-primary-200">with confidence</span>
            </h1>
            <p className="text-primary-100/80 text-lg max-w-md leading-relaxed">
              Track members, attendance, trainers, and revenue — all in one powerful dashboard built for fitness businesses.
            </p>

            {/* Stats */}
            <div className="flex gap-8 pt-4">
              {[
                { value: '1,247', label: 'Active Members' },
                { value: '$1.9M', label: 'Revenue YTD' },
                { value: '4.8★', label: 'Avg Rating' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold text-white tab-numeric">{stat.value}</p>
                  <p className="text-xs text-primary-200/70 mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center gap-6 text-sm text-primary-200/60">
            <span>© 2026 FitCore Inc.</span>
            <span>·</span>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <span>·</span>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center p-6 bg-white relative">
        {/* Mobile logo */}
        <div className="absolute top-6 left-6 flex items-center gap-2 lg:hidden">
          <div className="h-8 w-8 rounded-lg bg-primary-600 flex items-center justify-center">
            <Dumbbell className="h-4 w-4 text-white" />
          </div>
          <span className="font-bold text-text-primary">FitCore</span>
        </div>

        <div className="w-full max-w-md">
          {/* Tab switcher */}
          <div className="flex items-center gap-1 p-1 bg-gray-100 rounded-xl mb-8">
            {[
              { key: 'login', label: 'Sign In' },
              { key: 'signup', label: 'Create Account' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setIsLogin(tab.key === 'login')}
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
                  (isLogin && tab.key === 'login') || (!isLogin && tab.key === 'signup')
                    ? 'bg-white text-text-primary shadow-sm'
                    : 'text-text-muted hover:text-text-primary'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <motion.div
            key={isLogin ? 'login' : 'signup'}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-text-primary">
                {isLogin ? 'Welcome back' : 'Get started'}
              </h2>
              <p className="text-sm text-text-secondary mt-1">
                {isLogin
                  ? 'Sign in to access your gym dashboard'
                  : 'Create your gym admin account'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-1.5">First Name</label>
                      <input
                        type="text"
                        placeholder="Alex"
                        value={form.firstName}
                        onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))}
                        className="w-full h-11 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40 focus:border-primary-400 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-1.5">Last Name</label>
                      <input
                        type="text"
                        placeholder="Morgan"
                        value={form.lastName}
                        onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))}
                        className="w-full h-11 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40 focus:border-primary-400 transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1.5">Gym / Business Name</label>
                    <input
                      type="text"
                      placeholder="FitCore Fitness"
                      value={form.gymName}
                      onChange={e => setForm(f => ({ ...f, gymName: e.target.value }))}
                      className="w-full h-11 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40 focus:border-primary-400 transition-all"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-1.5">Email address</label>
                <input
                  type="email"
                  placeholder="admin@fitcore.gym"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className="w-full h-11 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40 focus:border-primary-400 transition-all"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-sm font-medium text-text-secondary">Password</label>
                  {isLogin && (
                    <button
                      type="button"
                      onClick={() => {
                        if (!form.email) {
                          toast({ type: 'error', title: 'Email required', message: 'Enter your email address first' });
                        } else {
                          toast({ type: 'success', title: 'Reset link sent', message: `Password reset instructions sent to ${form.email}` });
                        }
                      }}
                      className="text-xs text-primary-600 hover:text-primary-700 font-medium"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder={isLogin ? '••••••••' : 'Min. 8 characters'}
                    value={form.password}
                    onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                    className="w-full h-11 rounded-lg border border-gray-200 px-3 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400/40 focus:border-primary-400 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(v => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {isLogin && (
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="remember"
                    className="rounded border-gray-300"
                  />
                  <label htmlFor="remember" className="text-sm text-text-secondary">Keep me signed in</label>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full h-11 rounded-lg bg-primary-600 hover:bg-primary-700 active:bg-primary-800 text-white text-sm font-semibold transition-all shadow-sm hover:shadow flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                {isLogin ? 'Sign In' : 'Create Account'}
              </button>
            </form>

            {isLogin && (
              <div className="mt-6 p-4 bg-primary-50 rounded-xl border border-primary-100">
                <p className="text-xs font-medium text-primary-700 mb-1">Demo credentials</p>
                <p className="text-xs text-primary-600/80">Email: <span className="font-mono">admin@fitcore.gym</span></p>
                <p className="text-xs text-primary-600/80">Password: <span className="font-mono">admin123</span></p>
              </div>
            )}

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-3 text-xs text-text-muted">or continue with</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {['Google', 'Apple', 'Microsoft'].map((provider) => (
                <button
                  key={provider}
                  type="button"
                  className="h-11 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-all"
                  onClick={() => toast({ type: 'info', title: `${provider} SSO`, message: `${provider} login would open here` })}
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    {provider === 'Google' && (
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    )}
                    {provider === 'Apple' && (
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                    )}
                    {provider === 'Microsoft' && (
                      <path d="M11.4 24H0V13.6h11.4V24zM24 24H12.6V13.6H24V24zM11.4 10.4H0V0h11.4v10.4zm4.6 0H16V0h.01v10.4H16zM24 10.4H16V0h8v10.4z" />
                    )}
                  </svg>
                  {provider}
                </button>
              ))}
            </div>

            <p className="text-center text-xs text-text-muted mt-6">
              {isLogin ? "Don't have an account? " : 'Already have an account? '}
              <button
                type="button"
                onClick={() => setIsLogin(v => !v)}
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                {isLogin ? 'Create one' : 'Sign in'}
              </button>
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export { LoginPage };
