import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react'
import AuthSplitShell from '../components/AuthSplitShell'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'

export default function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [signedIn, setSignedIn] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid Email Address.')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    setSignedIn(true)
  }

  if (signedIn) {
    return (
      <main className="min-h-screen w-full bg-[#121117] flex flex-col justify-center items-center p-6">
        <div className="mb-8">
          <Link to="/" aria-label="MOG Dynamics Home">
            <img src="/Images/logo.png" alt="MOG Dynamics" className="h-10 w-auto brightness-0 invert" />
          </Link>
        </div>

        <div className="max-w-xl w-full bg-[#1A1922] border border-white/[0.08] rounded-3xl p-8 sm:p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-[#F59E0B]/15 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={32} className="text-[#F59E0B]" />
          </div>

          <span className="inline-block font-heading font-bold text-xs px-3.5 py-1 rounded-full bg-[#24222D] text-[#FACC15] mb-4">
            Authenticated
          </span>

          <h1 className="display-md text-white mb-3">Welcome Back</h1>
          <p className="font-body text-white/60 text-sm sm:text-base leading-relaxed mb-8">
            Signed in as <strong className="text-white">{email}</strong>. Track your active cargo milestones or schedule a new dispatch below.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/tracking')}
              className="btn btn-primary w-full sm:w-auto px-7 py-3.5 text-sm font-semibold"
            >
              Track a Shipment <ArrowRight size={15} />
            </button>
            <button
              type="button"
              onClick={() => navigate('/booking')}
              className="btn btn-ghost w-full sm:w-auto px-7 py-3.5 text-sm font-semibold"
            >
              Book a Shipment
            </button>
          </div>
        </div>
      </main>
    )
  }

  return (
    <AuthSplitShell
      variant="login"
      tag="Client & SME Portal"
      headline={
        <>
          Welcome back to <span className="text-[#F59E0B]">MOG Dynamics.</span>
        </>
      }
      subtitle="Sign in to book shipments, monitor live cargo milestones, and manage your account."
      centerForm
    >
      <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto my-auto">
        <div className="pb-6 mb-7 border-b border-white/[0.08]">
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
            Sign in to your account
          </h2>
          <p className="font-body text-white/55 text-xs sm:text-sm mt-1.5">
            New to MOG Dynamics?{' '}
            <Link
              to="/signup?type=regular"
              className="text-[#F59E0B] hover:text-[#FBBF24] font-medium underline underline-offset-4"
            >
              Create an account
            </Link>
          </p>
        </div>

        <div className="grid gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="login-email">
              Email Address<span className="text-[#F59E0B] ml-1">*</span>
            </Label>
            <Input
              id="login-email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="login-password">
              Password<span className="text-[#F59E0B] ml-1">*</span>
            </Label>
            <div className="relative">
              <Input
                id="login-password"
                type={show ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="pr-11"
              />
              <button
                type="button"
                aria-label={show ? 'Hide password' : 'Show password'}
                onClick={() => setShow(s => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/45 hover:text-white transition-colors p-1"
              >
                {show ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="flex items-start gap-2 rounded-xl bg-red-500/10 border border-red-400/25 p-3.5 font-body text-red-400 text-xs">
              <AlertCircle size={15} className="flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="pt-2">
            <button
              type="submit"
              className="btn btn-primary w-full py-3.5 text-sm font-semibold"
            >
              Sign In <ArrowRight size={15} />
            </button>
          </div>
        </div>

        <div className="mt-7 pt-6 border-t border-white/[0.08] flex items-center justify-between text-xs font-body">
          <span className="text-white/45">Need a business account?</span>
          <Link
            to="/signup?type=sme"
            className="font-heading font-semibold text-[#F59E0B] hover:text-[#FBBF24]"
          >
            Register as SME →
          </Link>
        </div>
      </form>
    </AuthSplitShell>
  )
}
