'use client'

import { useState } from 'react'
import { generateVerifier, generateCodeChallenge, SPOTIFY_SCOPES } from '@/lib/spotify'
import Link from 'next/link'

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    if (!email || password.length < 6) {
      setError('Please enter a valid email and password (min 6 characters).')
      setLoading(false)
      return
    }

    try {
      localStorage.removeItem('spotify_access_token')
      localStorage.removeItem('spotify_verifier')
      localStorage.setItem('auralyst_auth', JSON.stringify({ email }))
      window.location.href = '/dashboard'
    } catch (err: any) {
      setError(err.message || 'Authentication failed')
      setLoading(false)
    }
  }

  const handleSpotifyLogin = async () => {
    setLoading(true)
    const clientId = process.env.NEXT_PUBLIC_SPOTIFY_CLIENT_ID;
    
    if (!clientId) {
      setError("Spotify Client ID is missing in .env.local");
      setLoading(false);
      return;
    }

    const verifier = generateVerifier();
    localStorage.setItem('spotify_verifier', verifier);
    
    const challenge = await generateCodeChallenge(verifier);
    
    const params = new URLSearchParams({
      response_type: 'code',
      client_id: clientId,
      scope: SPOTIFY_SCOPES,
      code_challenge_method: 'S256',
      code_challenge: challenge,
      redirect_uri: 'http://127.0.0.1:3000/api/auth/callback',
    });

    window.location.href = `https://accounts.spotify.com/authorize?${params.toString()}`;
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-s0">
      <div className="absolute w-96 h-96 rounded-full top-1/4 -left-20 bg-t1 opacity-[0.04] blur-[80px] pointer-events-none"></div>
      <div className="absolute w-80 h-80 rounded-full bottom-1/4 right-10 bg-t2 opacity-[0.04] blur-[80px] pointer-events-none"></div>
      
      <div className="relative z-10 w-full max-w-md px-6">
        {/* Logo Header */}
        <div className="text-center mb-8">
          <div className="mb-4 flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent-red flex items-center justify-center">
              <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 12h4v-8h4v16h4v-8h4v8h4v-8h4" />
              </svg>
            </div>
            <span className="font-heading text-2xl font-semibold tracking-tight text-t1">Auralyst</span>
          </div>
          <p className="text-t2 text-sm">Your music, decoded.</p>
        </div>

        {/* Auth Card */}
        <div className="bg-s1 border border-b1 rounded-2xl p-8 shadow-xl">
          {/* Tabs */}
          <div className="flex border-b border-b1 mb-6">
            <button 
              onClick={() => { setIsLogin(true); setError(null); }}
              className={`flex-1 pb-3 text-sm font-heading font-medium transition-colors relative ${isLogin ? 'text-t1' : 'text-t3 hover:text-t2'}`}
            >
              Sign In
              {isLogin && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent-red"></div>}
            </button>
            <button 
              onClick={() => { setIsLogin(false); setError(null); }}
              className={`flex-1 pb-3 text-sm font-heading font-medium transition-colors relative ${!isLogin ? 'text-t1' : 'text-t3 hover:text-t2'}`}
            >
              Create Account
              {!isLogin && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent-red"></div>}
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 rounded-lg text-xs border bg-accent-red/10 border-accent-red/20 text-accent-red">
              {error}
            </div>
          )}

          {/* Email Form */}
          <form onSubmit={handleEmailAuth} className="space-y-4">
            <div>
              <label className="block text-t3 text-xs font-heading mb-1.5">Email</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-white text-black border border-gray-300 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-black transition-colors font-body placeholder-gray-400" 
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block text-t3 text-xs font-heading mb-1.5">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="w-full bg-white text-black border border-gray-300 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-black transition-colors font-body placeholder-gray-400" 
                placeholder="••••••••"
              />
            </div>
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-accent-red hover:bg-red-600 text-white py-2.5 rounded-lg font-heading font-medium text-sm transition-colors disabled:opacity-50"
            >
              {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account')}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-b1"></div>
            <span className="text-t4 text-xs font-heading uppercase">or</span>
            <div className="flex-1 h-px bg-b1"></div>
          </div>

          {/* Spotify Button */}
          <button 
            onClick={handleSpotifyLogin}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 bg-s2 border border-t3 hover:border-t1 hover:bg-s3 text-t1 py-2.5 rounded-lg font-heading font-medium text-sm transition-all duration-300 disabled:opacity-50"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
            </svg>
            Continue with Spotify
          </button>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <Link href="/" className="text-t3 hover:text-t2 text-xs font-heading transition-colors">
            &larr; Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}