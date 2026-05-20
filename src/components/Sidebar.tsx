'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/dashboard/activity', label: 'Activity' },
  { href: '/dashboard/analysis', label: 'Analysis' },
  { href: '/dashboard/community', label: 'Community' },
  { href: '/dashboard/card', label: 'Card' },
]

export default function Sidebar() {
  const pathname = usePathname()

  // Initialize state instantly from localStorage to prevent UI flashing
  const [spotifyConnected, setSpotifyConnected] = useState(() => {
    if (typeof window !== 'undefined') {
      return !!localStorage.getItem('spotify_access_token')
    }
    return false
  })

  // Keep checking in case it changes (e.g., user connects Spotify)
  useEffect(() => {
    const check = () => {
      const t = localStorage.getItem('spotify_access_token')
      setSpotifyConnected(!!t)
    }
    check()
    window.addEventListener('storage', check)
    return () => window.removeEventListener('storage', check)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('auralyst_auth')
    localStorage.removeItem('spotify_access_token')
    localStorage.removeItem('spotify_verifier')
    window.location.href = '/login'
  }

  return (
    <aside className="hidden md:flex w-64 flex-col border-r border-b1 bg-s1 h-screen sticky top-0">
      <div className="flex h-16 items-center gap-3 border-b border-b1 px-6 font-heading text-xl font-bold text-t1">
        <div className="w-8 h-8 rounded-lg bg-accent-red flex items-center justify-center flex-shrink-0">
          <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 12h4v-8h4v16h4v-8h4v8h4v-8h4" />
          </svg>
        </div>
        Auralyst
      </div>
      
      <nav className="flex-1 space-y-1 p-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          
          if (!spotifyConnected && item.href !== '/dashboard') {
            return (
              <div key={item.href} className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-t4 cursor-not-allowed opacity-40">
                {item.label} <span className="text-[10px] bg-s4 px-1.5 py-0.5 rounded ml-auto">Locked</span>
              </div>
            )
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive ? 'bg-white/5 text-accent-red' : 'text-t3 hover:bg-white/5 hover:text-t2'
              }`}
            >
              {item.label}
            </Link>
          )
        })}
      </nav>
      
      <div className="p-4 border-t border-b1">
        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 text-t4 hover:text-t2 transition-colors text-sm w-full px-3 py-2 rounded-md hover:bg-white/5 font-heading"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Sign out
        </button>
      </div>
    </aside>
  )
}