import Link from 'next/link'

export default function Landing() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-s0">
      <div className="absolute w-96 h-96 rounded-full top-1/4 -left-20 bg-t1 opacity-[0.04] blur-[80px] pointer-events-none"></div>
      <div className="absolute w-80 h-80 rounded-full bottom-1/4 right-10 bg-t2 opacity-[0.04] blur-[80px] pointer-events-none"></div>
      
      <div className="relative z-10 text-center max-w-2xl px-6">
        <div className="mb-6 flex items-center justify-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent-red flex items-center justify-center">
            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 12h4v-8h4v16h4v-8h4v8h4v-8h4" />
            </svg>
          </div>
          <span className="font-heading text-2xl font-semibold tracking-tight text-t1">Auralyst</span>
        </div>
        
        <h1 className="font-heading text-5xl md:text-7xl font-bold tracking-tight text-t1 leading-[1.05] mb-6">
          Your music,<br />decoded.
        </h1>
        
        <p className="text-t2 text-lg md:text-xl leading-relaxed mb-10 max-w-lg mx-auto">
          Dive deep into your listening DNA. Uncover patterns, explore your sonic identity, and share your music personality with the world.
        </p>
        
        <Link 
          href="/login" 
          className="group inline-flex items-center gap-3 bg-s2 border border-t3 hover:border-t1 hover:bg-s3 text-t1 px-8 py-4 rounded-full font-heading font-medium text-base transition-all duration-300"
        >
          Connect with Spotify
          <svg className="w-4 h-4 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Link>
        
        <p className="text-t4 text-xs mt-6">Requires Spotify account. We only read your data.</p>
        
        <div className="mt-14 grid grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-t3 text-xs uppercase tracking-widest mb-1 font-heading">Tracks</div>
            <div className="text-t1 font-heading text-xl font-semibold">Analyzed</div>
          </div>
          <div>
            <div className="text-t3 text-xs uppercase tracking-widest mb-1 font-heading">Moods</div>
            <div className="text-t1 font-heading text-xl font-semibold">Mapped</div>
          </div>
          <div>
            <div className="text-t3 text-xs uppercase tracking-widest mb-1 font-heading">Identity</div>
            <div className="text-t1 font-heading text-xl font-semibold">Defined</div>
          </div>
        </div>
      </div>
    </div>
  )
}