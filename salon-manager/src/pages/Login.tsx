import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Sparkles, Mail, Lock, ArrowRight, Star } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

export function LoginPage() {
	const navigate = useNavigate()
	const [email, setEmail] = useState('admin@auralis.care')
	const [password, setPassword] = useState('password123')
	const [showPassword, setShowPassword] = useState(false)
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState('')

	const handleSignIn = async (e: React.FormEvent) => {
		e.preventDefault()
		setError('')
		if (!email || !password) {
			setError('Please enter your email and password')
			return
		}
		setLoading(true)
		await new Promise(r => setTimeout(r, 1200))
		setLoading(false)
		navigate('/dashboard')
	}

	return (
		<div className="min-h-screen flex">
			{/* Left Panel - Branding */}
			<div className="hidden lg:flex lg:w-[55%] relative overflow-hidden bg-gradient-to-br from-[#0f1629] via-[#1a1f3c] to-[#0f1629]">
				{/* Decorative elements */}
				<div className="absolute inset-0 overflow-hidden">
					{/* Gradient orbs */}
					<div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl" />
					<div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-violet-500/10 blur-3xl" />
					<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-blue-400/5 blur-3xl" />

					{/* Grid pattern */}
					<div
						className="absolute inset-0 opacity-[0.03]"
						style={{
							backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
							backgroundSize: '60px 60px'
						}}
					/>

					{/* Floating orbs */}
					<motion.div
						animate={{ y: [-10, 10, -10] }}
						transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
						className="absolute top-24 left-20 w-32 h-32 rounded-full border border-white/5 bg-white/5 backdrop-blur-xl"
					/>
					<motion.div
						animate={{ y: [10, -10, 10] }}
						transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
						className="absolute bottom-32 right-20 w-24 h-24 rounded-full border border-white/5 bg-white/5 backdrop-blur-xl"
					/>
					<motion.div
						animate={{ y: [-5, 15, -5] }}
						transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
						className="absolute top-1/3 right-16 w-16 h-16 rounded-full border border-blue-400/10 bg-blue-400/5 backdrop-blur-xl"
					/>
				</div>

				{/* Content */}
				<div className="relative z-10 flex flex-col justify-between p-12 w-full">
					{/* Logo */}
					<motion.div
						initial={{ opacity: 0, y: -20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, delay: 0.2 }}
						className="flex items-center gap-3"
					>
						<div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center shadow-lg shadow-blue-500/30">
							<Sparkles className="w-6 h-6 text-white" />
						</div>
						<div>
							<p className="text-white font-bold text-xl tracking-tight">Auralis</p>
							<p className="text-white/40 text-xs tracking-widest uppercase">Care</p>
						</div>
					</motion.div>

					{/* Center text */}
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, delay: 0.4 }}
						className="space-y-6"
					>
						<h1 className="text-4xl font-bold text-white leading-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
							Your salon, spa & clinic,<br />
							<span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
								beautifully managed
							</span>
						</h1>
						<p className="text-white/50 text-base max-w-md leading-relaxed">
							Join thousands of care businesses that trust Auralis to streamline appointments,
							clients, payments and growth.
						</p>

						{/* Testimonial */}
						<div className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/5 backdrop-blur-xl max-w-sm">
							<div className="flex -space-x-2">
								{['SM', 'JC', 'ER', 'MP'].map((initials, i) => (
									<div
										key={i}
										className="w-8 h-8 rounded-full border-2 border-[#0f1629] flex items-center justify-center text-[10px] font-bold text-white"
										style={{ backgroundColor: ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b'][i] }}
									>
										{initials}
									</div>
								))}
							</div>
							<div>
								<div className="flex items-center gap-0.5 mb-1">
									{[1,2,3,4,5].map(i => (
										<Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
									))}
								</div>
								<p className="text-white/40 text-xs">
									Trusted by <span className="text-white/70 font-medium">2,400+</span> businesses worldwide
								</p>
							</div>
						</div>
					</motion.div>

					{/* Stats */}
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ duration: 0.6, delay: 0.6 }}
						className="grid grid-cols-3 gap-4"
					>
						{[
							{ value: '50K+', label: 'Appointments' },
							{ value: '$2.4M', label: 'Revenue Managed' },
							{ value: '98%', label: 'Satisfaction' },
						].map((stat, i) => (
							<div key={i} className="text-center">
								<p className="text-2xl font-bold text-white">{stat.value}</p>
								<p className="text-xs text-white/40 mt-0.5">{stat.label}</p>
							</div>
						))}
					</motion.div>
				</div>
			</div>

			{/* Right Panel - Login Form */}
			<div className="flex-1 flex items-center justify-center p-6 sm:p-12 bg-white">
				<motion.div
					initial={{ opacity: 0, x: 20 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.5, delay: 0.2 }}
					className="w-full max-w-md"
				>
					{/* Mobile logo */}
					<div className="lg:hidden flex items-center gap-2.5 mb-8">
						<div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center shadow-lg shadow-blue-500/30">
							<Sparkles className="w-5 h-5 text-white" />
						</div>
						<div>
							<p className="font-bold text-white text-lg">Auralis</p>
							<p className="text-[10px] text-slate-400 tracking-widest uppercase">Care</p>
						</div>
					</div>

					<h2 className="text-2xl font-bold text-slate-900 mb-1">Welcome back</h2>
					<p className="text-sm text-slate-500 mb-8">Sign in to your workspace to continue</p>

					<form onSubmit={handleSignIn} className="space-y-4">
						{/* Social sign in */}
						<div className="grid grid-cols-2 gap-3">
							<button type="button" className="flex items-center justify-center gap-2 h-10 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors text-sm font-medium text-slate-700">
								<svg className="w-4 h-4" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
								Google
							</button>
							<button type="button" className="flex items-center justify-center gap-2 h-10 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors text-sm font-medium text-slate-700">
								<svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
								GitHub
							</button>
						</div>

						<div className="relative flex items-center py-2">
							<div className="flex-1 h-px bg-slate-200" />
							<span className="px-3 text-xs text-slate-400">or continue with email</span>
							<div className="flex-1 h-px bg-slate-200" />
						</div>

						<Input
							label="Email address"
							type="email"
							placeholder="you@company.com"
							value={email}
							onChange={e => setEmail(e.target.value)}
							icon={<Mail className="w-4 h-4" />}
						/>

						<div className="relative">
							<Input
								label="Password"
								type={showPassword ? 'text' : 'password'}
								placeholder="Enter your password"
								value={password}
								onChange={e => setPassword(e.target.value)}
								icon={<Lock className="w-4 h-4" />}
							/>
							<button
								type="button"
								onClick={() => setShowPassword(!showPassword)}
								className="absolute right-3 top-[34px] text-slate-400 hover:text-slate-600"
							>
								{showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
							</button>
						</div>

						<div className="flex items-center justify-between">
							<label className="flex items-center gap-2 cursor-pointer">
								<input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-blue-500 focus:ring-blue-500/30" />
								<span className="text-sm text-slate-600">Remember me</span>
							</label>
							<button type="button" className="text-sm font-medium text-blue-500 hover:text-blue-600">
								Forgot password?
							</button>
						</div>

						{error && (
							<motion.p
								initial={{ opacity: 0, y: -4 }}
								animate={{ opacity: 1, y: 0 }}
								className="text-sm text-red-500 bg-red-50 px-3 py-2 rounded-lg"
							>
								{error}
							</motion.p>
						)}

						<Button type="submit" className="w-full h-11 text-sm" loading={loading}>
							Sign In
							<ArrowRight className="w-4 h-4" />
						</Button>
					</form>

					<p className="mt-8 text-center text-xs text-slate-400">
						Don't have an account?{' '}
						<button className="font-medium text-blue-500 hover:text-blue-600">Start free trial</button>
					</p>

					<div className="mt-6 p-4 rounded-xl bg-slate-50 border border-slate-200">
						<p className="text-xs text-slate-400 text-center">
							<span className="font-medium text-slate-600">Demo credentials:</span>{' '}
							<span className="font-mono text-slate-500">admin@auralis.care</span> /{' '}
							<span className="font-mono text-slate-500">password123</span>
						</p>
					</div>
				</motion.div>
			</div>
		</div>
	)
}
