import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Eye, EyeOff, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { themeConfig } from '../config/theme';

type AuthMode = 'login' | 'signup';

interface AuthErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

export default function Auth() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<AuthMode>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [loginForm, setLoginForm] = useState({
    email: 'ops@apexgoods.co',
    password: 'demo1234',
  });

  const [signupForm, setSignupForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState<AuthErrors>({});

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});
    await new Promise((r) => setTimeout(r, 800));
    navigate('/dashboard');
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    const newErrors: AuthErrors = {};
    if (!signupForm.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!signupForm.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!signupForm.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(signupForm.email)) newErrors.email = 'Enter a valid email';
    if (!signupForm.password) newErrors.password = 'Password is required';
    else if (signupForm.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
    if (signupForm.password !== signupForm.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setLoading(false);
      return;
    }

    await new Promise((r) => setTimeout(r, 800));
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel — branding */}
      <div
        className="hidden lg:flex flex-col justify-between w-[480px] flex-shrink-0 py-12 px-10"
        style={{ backgroundColor: themeConfig.colors.sidebar.bg }}
      >
        {/* Logo */}
        <div>
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-[var(--radius-lg)] flex items-center justify-center font-bold text-lg"
              style={{ backgroundColor: themeConfig.colors.primary.DEFAULT, color: themeConfig.colors.primary.text }}
            >
              {themeConfig.app.logoText}
            </div>
            <span className="text-xl font-bold" style={{ color: themeConfig.colors.sidebar.textActive }}>
              {themeConfig.app.name}
            </span>
          </div>
          <p className="text-sm mt-2" style={{ color: themeConfig.colors.sidebar.text }}>
            {themeConfig.store.tagline}
          </p>
        </div>

        {/* Decorative */}
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-[var(--radius-lg)] p-4" style={{ backgroundColor: themeConfig.colors.sidebar.bgHover }}>
              <p className="text-2xl font-bold" style={{ color: themeConfig.colors.sidebar.textActive }}>$48,290</p>
              <p className="text-xs mt-1" style={{ color: themeConfig.colors.sidebar.text }}>Revenue today</p>
            </div>
            <div className="rounded-[var(--radius-lg)] p-4" style={{ backgroundColor: themeConfig.colors.sidebar.bgHover }}>
              <p className="text-2xl font-bold" style={{ color: themeConfig.colors.sidebar.textActive }}>127</p>
              <p className="text-xs mt-1" style={{ color: themeConfig.colors.sidebar.text }}>New orders</p>
            </div>
            <div className="rounded-[var(--radius-lg)] p-4" style={{ backgroundColor: themeConfig.colors.sidebar.bgHover }}>
              <p className="text-2xl font-bold" style={{ color: themeConfig.colors.sidebar.textActive }}>3.2k</p>
              <p className="text-xs mt-1" style={{ color: themeConfig.colors.sidebar.text }}>Products sold</p>
            </div>
            <div className="rounded-[var(--radius-lg)] p-4" style={{ backgroundColor: themeConfig.colors.sidebar.bgHover }}>
              <p className="text-2xl font-bold" style={{ color: themeConfig.colors.primary.DEFAULT }}>+18%</p>
              <p className="text-xs mt-1" style={{ color: themeConfig.colors.sidebar.text }}>vs last month</p>
            </div>
          </div>

          <div className="rounded-[var(--radius-lg)] p-5 border" style={{ borderColor: themeConfig.colors.sidebar.border }}>
            <p className="text-sm font-medium" style={{ color: themeConfig.colors.sidebar.textActive }}>
              "StoreFlow transformed how we manage inventory. Real-time insights at a glance."
            </p>
            <div className="flex items-center gap-3 mt-4">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold"
                style={{ backgroundColor: themeConfig.colors.primary.DEFAULT, color: '#fff' }}
              >
                JM
              </div>
              <div>
                <p className="text-xs font-medium" style={{ color: themeConfig.colors.sidebar.textActive }}>Jamie Miller</p>
                <p className="text-xs" style={{ color: themeConfig.colors.sidebar.text }}>Store Manager, Apex Goods</p>
              </div>
            </div>
          </div>
        </div>

        <p className="text-xs" style={{ color: themeConfig.colors.sidebar.text }}>
          &copy; {new Date().getFullYear()} {themeConfig.app.name}. All rights reserved.
        </p>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-[var(--color-background)]">
        <div className="w-full max-w-[420px]">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div
              className="w-10 h-10 rounded-[var(--radius-lg)] flex items-center justify-center font-bold text-lg"
              style={{ backgroundColor: themeConfig.colors.primary.DEFAULT, color: themeConfig.colors.primary.text }}
            >
              {themeConfig.app.logoText}
            </div>
            <span className="text-xl font-bold text-[var(--color-text)]">
              {themeConfig.app.name}
            </span>
          </div>

          {/* Heading */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-[var(--color-text)]">
              {mode === 'login' ? 'Welcome back' : 'Create your account'}
            </h1>
            <p className="text-sm text-[var(--color-text-muted)] mt-1.5">
              {mode === 'login'
                ? `Sign in to your ${themeConfig.app.name} account to continue.`
                : `Get started with ${themeConfig.app.name} — it's free.`}
            </p>
          </div>

          {/* Tab toggle */}
          <div className="flex rounded-[var(--radius)] p-1 mb-8" style={{ backgroundColor: 'var(--color-neutral-100)' }}>
            {(['login', 'signup'] as AuthMode[]).map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setErrors({}); }}
                className={`flex-1 py-2 text-sm font-medium rounded-[var(--radius)] transition-all duration-150 cursor-pointer ${
                  mode === m
                    ? 'bg-[var(--color-surface)] text-[var(--color-text)] shadow-sm'
                    : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]'
                }`}
              >
                {m === 'login' ? 'Sign In' : 'Sign Up'}
              </button>
            ))}
          </div>

          {/* Login form */}
          {mode === 'login' && (
            <form onSubmit={handleLogin} className="space-y-4">
              <Input
                label="Email address"
                type="email"
                value={loginForm.email}
                onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                placeholder="you@example.com"
                required
              />
              <div className="relative">
                <Input
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-[34px] text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded-[var(--radius-sm)] accent-[var(--color-primary)]"
                    defaultChecked
                  />
                  <span className="text-sm text-[var(--color-text-secondary)]">Remember me</span>
                </label>
                <button
                  type="button"
                  className="text-xs text-[var(--color-primary)] hover:underline cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full mt-2"
                loading={loading}
                iconRight={<ArrowRight className="w-4 h-4" />}
              >
                Sign in
              </Button>

              <p className="text-xs text-center text-[var(--color-text-muted)]">
                Demo credentials are pre-filled above.{' '}
                <button
                  type="button"
                  onClick={() => setMode('signup')}
                  className="text-[var(--color-primary)] hover:underline cursor-pointer"
                >
                  Create an account instead
                </button>
              </p>
            </form>
          )}

          {/* Signup form */}
          {mode === 'signup' && (
            <form onSubmit={handleSignup} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="First name"
                  value={signupForm.firstName}
                  onChange={(e) => setSignupForm({ ...signupForm, firstName: e.target.value })}
                  placeholder="John"
                  error={errors.firstName}
                />
                <Input
                  label="Last name"
                  value={signupForm.lastName}
                  onChange={(e) => setSignupForm({ ...signupForm, lastName: e.target.value })}
                  placeholder="Doe"
                  error={errors.lastName}
                />
              </div>
              <Input
                label="Email address"
                type="email"
                value={signupForm.email}
                onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
                placeholder="you@example.com"
                error={errors.email}
              />
              <div className="relative">
                <Input
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  value={signupForm.password}
                  onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
                  placeholder="Min. 8 characters"
                  error={errors.password}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-[34px] text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <div className="relative">
                <Input
                  label="Confirm password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={signupForm.confirmPassword}
                  onChange={(e) => setSignupForm({ ...signupForm, confirmPassword: e.target.value })}
                  placeholder="Re-enter your password"
                  error={errors.confirmPassword}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-[34px] text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)] cursor-pointer"
                >
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {/* Password strength */}
              {signupForm.password && (
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5">
                    {[
                      signupForm.password.length >= 8,
                      /\d/.test(signupForm.password),
                      /[!@#$%^&*(),.?":{}|<>]/.test(signupForm.password),
                    ].map((met, i) => (
                      <div key={i} className="flex items-center gap-1">
                        <CheckCircle2
                          className={`w-3.5 h-3.5 ${met ? 'text-[var(--color-success)]' : 'text-[var(--color-neutral-300)]'}`}
                        />
                        <span className={`text-xs ${met ? 'text-[var(--color-text-secondary)]' : 'text-[var(--color-text-muted)]'}`}>
                          {i === 0 ? '8+ chars' : i === 1 ? 'Number' : 'Symbol'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-start gap-2">
                <input
                  type="checkbox"
                  id="terms"
                  className="mt-0.5 w-4 h-4 rounded-[var(--radius-sm)] accent-[var(--color-primary)] cursor-pointer"
                  required
                />
                <label htmlFor="terms" className="text-xs text-[var(--color-text-secondary)] cursor-pointer">
                  I agree to the{' '}
                  <button type="button" className="text-[var(--color-primary)] hover:underline cursor-pointer">
                    Terms of Service
                  </button>{' '}
                  and{' '}
                  <button type="button" className="text-[var(--color-primary)] hover:underline cursor-pointer">
                    Privacy Policy
                  </button>
                </label>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full mt-2"
                loading={loading}
                iconRight={<ArrowRight className="w-4 h-4" />}
              >
                Create account
              </Button>

              <p className="text-xs text-center text-[var(--color-text-muted)]">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className="text-[var(--color-primary)] hover:underline cursor-pointer"
                >
                  Sign in
                </button>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
