import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function LoginPage() {
	const navigate = useNavigate();
	const [showPassword, setShowPassword] = useState(false);
	const [email, setEmail] = useState("alex@horizondigital.co");
	const [password, setPassword] = useState("demo1234");
	const [remember, setRemember] = useState(false);

	const handleSignIn = (e: React.FormEvent) => {
		e.preventDefault();
		navigate("/dashboard");
	};

	return (
		<div className="min-h-screen flex" style={{ backgroundColor: "var(--color-bg)" }}>
			{/* Left panel — decorative */}
			<div className="hidden lg:flex lg:w-1/2 relative overflow-hidden" style={{ backgroundColor: "var(--color-primary)" }}>
				{/* Decorative elements */}
				<div className="absolute inset-0 opacity-10">
					<div className="absolute top-20 left-20 w-64 h-64 rounded-full border border-white/20" />
					<div className="absolute top-40 left-40 w-96 h-96 rounded-full border border-white/10" />
					<div className="absolute bottom-20 right-10 w-48 h-48 rounded-full border border-white/15" />
					<div className="absolute bottom-40 right-32 w-72 h-72 rounded-full border border-white/5" />
				</div>

				{/* Grid pattern */}
				<div
					className="absolute inset-0 opacity-5"
					style={{
						backgroundImage:
							"linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
						backgroundSize: "60px 60px",
					}}
				/>

				<div className="relative z-10 flex flex-col justify-between p-12 w-full">
					{/* Logo */}
					<div className="flex items-center gap-3">
						<div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm border border-white/10">
							<svg width="20" height="20" viewBox="0 0 24 24" fill="none">
								<path d="M4 8h16M4 12h12M4 16h8" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
							</svg>
						</div>
						<span className="text-white font-bold text-xl">LeadsCRM</span>
					</div>

					{/* Main content */}
					<div className="space-y-8">
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.2, duration: 0.5 }}
						>
							<h2 className="text-4xl font-bold text-white leading-tight">
								Your agency's<br />command center for<br />lead generation.
							</h2>
							<p className="text-white/70 text-lg mt-4 max-w-md">
								Manage leads, track deals, and close more business with our all-in-one CRM platform built for agencies.
							</p>
						</motion.div>

						{/* Stats preview */}
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.4, duration: 0.5 }}
							className="grid grid-cols-3 gap-4 max-w-md"
						>
							{[
								{ value: "127", label: "Active Leads" },
								{ value: "$428K", label: "Pipeline Value" },
								{ value: "28.5%", label: "Conversion Rate" },
							].map((stat) => (
								<div
									key={stat.label}
									className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-4"
								>
									<p className="text-2xl font-bold text-white">{stat.value}</p>
									<p className="text-white/60 text-xs mt-1">{stat.label}</p>
								</div>
							))}
						</motion.div>
					</div>

					{/* Footer */}
					<div className="flex items-center gap-6">
						<p className="text-white/40 text-xs">© 2026 Horizon Digital Agency</p>
						<p className="text-white/40 text-xs">Trusted by 500+ agencies</p>
					</div>
				</div>
			</div>

			{/* Right panel — login form */}
			<div className="flex-1 flex items-center justify-center p-6 lg:p-12">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5 }}
					className="w-full max-w-md"
				>
					{/* Mobile logo */}
					<div className="lg:hidden flex items-center gap-3 mb-8">
						<div className="w-10 h-10 rounded-xl bg-[var(--color-primary)] flex items-center justify-center">
							<svg width="20" height="20" viewBox="0 0 24 24" fill="none">
								<path d="M4 8h16M4 12h12M4 16h8" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
							</svg>
						</div>
						<span className="font-bold text-xl text-[var(--color-text-primary)]">LeadsCRM</span>
					</div>

					<div className="mb-8">
						<h1 className="text-2xl font-bold text-[var(--color-text-primary)]">Welcome back</h1>
						<p className="text-sm text-[var(--color-text-secondary)] mt-2">
							Sign in to your agency's CRM dashboard
						</p>
					</div>

					<form onSubmit={handleSignIn} className="space-y-5">
						{/* Email */}
						<div className="space-y-1.5">
							<label className="text-sm font-medium text-[var(--color-text-primary)]">
								Email address
							</label>
							<div className="relative">
								<div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]">
									<Mail size={16} />
								</div>
								<input
									type="email"
									value={email}
									onChange={(e) => setEmail(e.target.value)}
									placeholder="you@agency.com"
									className="w-full h-12 pl-11 pr-4 text-sm rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-all"
								/>
							</div>
						</div>

						{/* Password */}
						<div className="space-y-1.5">
							<div className="flex items-center justify-between">
								<label className="text-sm font-medium text-[var(--color-text-primary)]">
									Password
								</label>
								<button
									type="button"
									className="text-xs text-[var(--color-primary)] font-medium hover:underline"
								>
									Forgot password?
								</button>
							</div>
							<div className="relative">
								<div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]">
									<Lock size={16} />
								</div>
								<input
									type={showPassword ? "text" : "password"}
									value={password}
									onChange={(e) => setPassword(e.target.value)}
									placeholder="••••••••"
									className="w-full h-12 pl-11 pr-11 text-sm rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-all"
								/>
								<button
									type="button"
									onClick={() => setShowPassword((v) => !v)}
									className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)] transition-colors"
								>
									{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
								</button>
							</div>
						</div>

						{/* Remember me */}
						<div className="flex items-center gap-2">
							<input
								type="checkbox"
								id="remember"
								checked={remember}
								onChange={(e) => setRemember(e.target.checked)}
								className="w-4 h-4 rounded border-[var(--color-border)] text-[var(--color-primary)] focus:ring-[var(--color-primary)]"
							/>
							<label
								htmlFor="remember"
								className="text-sm text-[var(--color-text-secondary)] cursor-pointer"
							>
								Remember me for 30 days
							</label>
						</div>

						{/* Submit */}
						<Button
							type="submit"
							size="lg"
							className="w-full shadow-lg shadow-blue-500/20"
						>
							Sign in to Dashboard
						</Button>
					</form>

					{/* Demo hint */}
					<div
						className="mt-6 p-4 rounded-xl text-sm text-center"
						style={{
							backgroundColor: "var(--color-bg-tertiary)",
							border: "1px solid var(--color-border)",
						}}
					>
						<p className="text-[var(--color-text-muted)]">
							<strong className="text-[var(--color-text-secondary)]">Demo credentials</strong> are pre-filled — just click Sign In
						</p>
					</div>

					{/* Footer */}
					<div className="mt-8 flex items-center justify-center gap-1 text-xs text-[var(--color-text-muted)]">
						<p>By signing in, you agree to our</p>
						<a href="#" className="text-[var(--color-primary)] hover:underline">Terms of Service</a>
						<p>and</p>
						<a href="#" className="text-[var(--color-primary)] hover:underline">Privacy Policy</a>
					</div>
				</motion.div>
			</div>
		</div>
	);
}
