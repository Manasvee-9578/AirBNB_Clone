"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Mail, Lock, Eye, EyeOff, ArrowRight, Loader2 } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleLogin = async (e) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      if (!email || !password) {
        setError("Please fill in all fields")
        setLoading(false)
        return
      }

      if (password.length < 6) {
        setError("Password must be at least 6 characters")
        setLoading(false)
        return
      }

      const userData = {
        id: Math.random().toString(36).substr(2, 9),
        name: email.split("@")[0],
        email: email,
      }

      localStorage.setItem("user", JSON.stringify(userData))
      localStorage.setItem("userEmail", email)

      await new Promise((resolve) => setTimeout(resolve, 100))
      router.push("/")
    } catch (err) {
      setError("Login failed. Please try again.")
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
      </div>

      {/* Header */}
      <div className="border-b border-white/10 bg-white/5 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-blue-500 rounded-xl flex items-center justify-center group-hover:shadow-lg group-hover:shadow-teal-500/50 transition-all">
              <span className="text-white font-bold text-lg">🇮🇳</span>
            </div>
            <span className="font-bold text-xl text-white group-hover:text-teal-300 transition-colors">StayIndia</span>
          </Link>
          <div className="text-sm text-white/70">
            New to StayIndia?{" "}
            <Link href="/auth/signup" className="text-teal-300 font-semibold hover:text-teal-200 transition">
              Create account
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center min-h-[calc(100vh-70px)] px-4 py-12">
        <div className="w-full max-w-md">
          {/* Card with glassmorphism */}
          <div className="bg-white/10 backdrop-blur-2xl rounded-2xl border border-white/20 shadow-2xl p-8 space-y-6">
            {/* Title */}
            <div className="space-y-2 text-center">
              <h1 className="text-3xl font-bold text-white">Welcome back</h1>
              <p className="text-white/70">Sign in to your StayIndia account</p>
            </div>

            {/* Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              {/* Error Message */}
              {error && (
                <div className="bg-red-500/20 border border-red-400/50 text-red-200 px-4 py-3 rounded-lg text-sm backdrop-blur-sm">
                  {error}
                </div>
              )}

              {/* Email Field */}
              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-medium text-white/90">
                  Email address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 text-white/50" size={20} />
                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg outline-none focus:ring-2 focus:ring-teal-400/50 focus:border-teal-400/50 text-white placeholder:text-white/40 transition-all backdrop-blur-sm"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label htmlFor="password" className="block text-sm font-medium text-white/90">
                    Password
                  </label>
                  <Link href="#" className="text-sm text-teal-300 hover:text-teal-200 transition">
                    Forgot?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-3.5 text-white/50" size={20} />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-3 bg-white/10 border border-white/20 rounded-lg outline-none focus:ring-2 focus:ring-teal-400/50 focus:border-teal-400/50 text-white placeholder:text-white/40 transition-all backdrop-blur-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3.5 text-white/50 hover:text-white/70 transition"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-teal-400 to-blue-500 hover:from-teal-300 hover:to-blue-400 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg hover:shadow-xl hover:shadow-teal-500/50 disabled:cursor-not-allowed mt-6"
              >
                {loading ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign in
                    <ArrowRight size={20} />
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white/10 text-white/70">Or continue with</span>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button className="border border-white/20 bg-white/5 rounded-lg py-2 hover:bg-white/10 transition text-sm font-medium text-white/90 backdrop-blur-sm">
                Google
              </button>
              <button className="border border-white/20 bg-white/5 rounded-lg py-2 hover:bg-white/10 transition text-sm font-medium text-white/90 backdrop-blur-sm">
                Phone
              </button>
            </div>

            {/* Footer */}
            <div className="text-center text-sm text-white/70">
              Don't have an account?{" "}
              <Link href="/auth/signup" className="text-teal-300 font-semibold hover:text-teal-200 transition">
                Sign up
              </Link>
            </div>
          </div>

          {/* Demo Info Box */}
          <div className="mt-8 bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 shadow-lg">
            <h3 className="font-semibold text-white mb-3">Demo credentials</h3>
            <p className="text-sm text-white/70 mb-2">
              Email: <span className="text-teal-300 font-mono">demo@example.com</span>
            </p>
            <p className="text-sm text-white/70">
              Password: <span className="text-teal-300 font-mono">demo123</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
