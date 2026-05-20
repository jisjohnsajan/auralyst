'use client'

import { useState, useEffect } from 'react'
import TrackList from '@/components/TrackList'
import { fetchWebApi, generateVerifier, generateCodeChallenge, SPOTIFY_SCOPES } from '@/lib/spotify'

const mockTracks = [
  { id: 'm1', name: 'Blinding Lights', popularity: 95, album: { images: [{ url: 'https://picsum.photos/seed/track1/80/80' }] }, artists: [{ name: 'The Weeknd' }] },
  { id: 'm2', name: 'Heat Waves', popularity: 92, album: { images: [{ url: 'https://picsum.photos/seed/track2/80/80' }] }, artists: [{ name: 'Glass Animals' }] },
  { id: 'm3', name: 'As It Was', popularity: 90, album: { images: [{ url: 'https://picsum.photos/seed/track3/80/80' }] }, artists: [{ name: 'Harry Styles' }] },
  { id: 'm4', name: 'Redbone', popularity: 88, album: { images: [{ url: 'https://picsum.photos/seed/track4/80/80' }] }, artists: [{ name: 'Childish Gambino' }] },
  { id: 'm5', name: 'Midnight City', popularity: 85, album: { images: [{ url: 'https://picsum.photos/seed/track5/80/80' }] }, artists: [{ name: 'M83' }] },
  { id: 'm6', name: 'Electric Feel', popularity: 83, album: { images: [{ url: 'https://picsum.photos/seed/track6/80/80' }] }, artists: [{ name: 'MGMT' }] },
  { id: 'm7', name: 'Somebody Else', popularity: 81, album: { images: [{ url: 'https://picsum.photos/seed/track7/80/80' }] }, artists: [{ name: 'The 1975' }] },
  { id: 'm8', name: 'Do I Wanna Know?', popularity: 79, album: { images: [{ url: 'https://picsum.photos/seed/track8/80/80' }] }, artists: [{ name: 'Arctic Monkeys' }] },
  { id: 'm9', name: 'Dreams', popularity: 77, album: { images: [{ url: 'https://picsum.photos/seed/track9/80/80' }] }, artists: [{ name: 'Fleetwood Mac' }] },
  { id: 'm10', name: 'Let It Happen', popularity: 75, album: { images: [{ url: 'https://picsum.photos/seed/track10/80/80' }] }, artists: [{ name: 'Tame Impala' }] },
]

const mockArtists = [
  { id: 'a1', name: 'The Weeknd', images: [{ url: 'https://picsum.photos/seed/artist1/200/200' }], followers: { total: 75000000 } },
  { id: 'a2', name: 'Tame Impala', images: [{ url: 'https://picsum.photos/seed/artist2/200/200' }], followers: { total: 18000000 } },
  { id: 'a3', name: 'Arctic Monkeys', images: [{ url: 'https://picsum.photos/seed/artist3/200/200' }], followers: { total: 22000000 } },
  { id: 'a4', name: 'The 1975', images: [{ url: 'https://picsum.photos/seed/artist4/200/200' }], followers: { total: 9000000 } },
  { id: 'a5', name: 'Glass Animals', images: [{ url: 'https://picsum.photos/seed/artist5/200/200' }], followers: { total: 7000000 } },
  { id: 'a6', name: 'MGMT', images: [{ url: 'https://picsum.photos/seed/artist6/200/200' }], followers: { total: 5500000 } },
]

export default function DashboardPage() {
  const [period, setPeriod] = useState('short_term')
  const [tracks, setTracks] = useState<any[]>([])
  const [artists, setArtists] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [userName, setUserName] = useState('Listener')
  const [token, setToken] = useState<string | null>(null)
  const [isDemo, setIsDemo] = useState(false)
  const [platformUser, setPlatformUser] = useState<any>(null)
  const [spotifyConnected, setSpotifyConnected] = useState(false)

  useEffect(() => {
    // 1. Check if logged into Auralyst platform
    const authData = localStorage.getItem('auralyst_auth');
    if (!authData) {
      window.location.href = '/login';
      return;
    }
    const user = JSON.parse(authData);
    setPlatformUser(user);
    setUserName(user.email?.split('@')[0] || 'Listener');

    // 2. Handle Spotify OAuth Callback
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get('code');

    if (code) {
      const verifier = localStorage.getItem('spotify_verifier');
      if (!verifier) {
        setLoading(false);
        return;
      }

      fetch('/api/auth/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, verifier })
      })
      .then(res => res.ok ? res.json() : res.json().then(err => { throw new Error(err.error) }))
      .then(data => {
        if (data.access_token) {
          localStorage.setItem('spotify_access_token', data.access_token);
          // Force a hard redirect so the Sidebar detects the new token
          window.location.href = '/dashboard';
        } else {
          throw new Error('No token');
        }
      }).catch(err => {
        console.error('Spotify token error:', err);
        setLoading(false);
      });
    } else {
      // 3. Check for existing Spotify token
      const existingToken = localStorage.getItem('spotify_access_token');
      if (existingToken) {
        setToken(existingToken);
        setSpotifyConnected(true);
      } else {
        // No Spotify token, stop loading so we show the Connect screen
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    if (!token) return;

    fetchWebApi(token, '/me').then(data => {
      if (data.display_name) setUserName(data.display_name);
      setSpotifyConnected(true);
    }).catch(() => { 
      // 403 Premium Error or other API error -> Load Demo Mode
      // DO NOT delete the token or set spotifyConnected to false! Keep them on the dashboard.
      setIsDemo(true); 
      setUserName("Demo User");
    });

    setLoading(true);
    fetchWebApi(token, '/me/top/tracks', period).then(data => setTracks(data.items || [])).catch(() => { setIsDemo(true); setTracks(mockTracks); });
    fetchWebApi(token, '/me/top/artists', period).then(data => { setArtists(data.items || []); setLoading(false); }).catch(() => { setIsDemo(true); setArtists(mockArtists); setLoading(false); });
  }, [token, period]);

  const connectSpotify = async () => {
    const clientId = process.env.NEXT_PUBLIC_SPOTIFY_CLIENT_ID;
    if (!clientId) { alert("Spotify Client ID missing in .env.local"); return; }
    const verifier = generateVerifier();
    localStorage.setItem('spotify_verifier', verifier);
    const challenge = await generateCodeChallenge(verifier);
    const params = new URLSearchParams({
      response_type: 'code', client_id: clientId, scope: SPOTIFY_SCOPES,
      code_challenge_method: 'S256', code_challenge: challenge,
      redirect_uri: 'http://127.0.0.1:3000/api/auth/callback',
    });
    window.location.href = `https://accounts.spotify.com/authorize?${params.toString()}`;
  }

  // STATE 1: Logged in, but NO Spotify connection -> Show Connect Screen
  if (!spotifyConnected && !loading && platformUser) {
    return (
      <div className="p-8 flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="w-16 h-16 rounded-xl bg-accent-red/10 flex items-center justify-center mb-6">
          <svg className="w-8 h-8 text-accent-red" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>
        </div>
        <h1 className="font-heading text-2xl font-bold mb-3 text-t1">Connect Your Spotify</h1>
        <p className="text-t2 mb-8 max-w-sm">You're signed in as <span className="text-t1 font-medium">{platformUser.email}</span>. Link your Spotify to see your real listening data.</p>
        <button onClick={connectSpotify} className="group inline-flex items-center gap-3 bg-s2 border border-t3 hover:border-t1 hover:bg-s3 text-t1 px-8 py-4 rounded-full font-heading font-medium text-base transition-all duration-300">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>
          Connect Spotify
        </button>
      </div>
    );
  }

  // STATE 2: Loading
  if (loading) {
    return (
      <div className="p-8 flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="w-10 h-10 rounded-xl bg-s4 flex items-center justify-center mb-6">
          <svg className="w-5 h-5 text-t2 spinner" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12h4v-8h4v16h4v-8h4v8h4v-8h4" /></svg>
        </div>
        <h2 className="font-heading text-xl font-semibold text-t1 mb-2">Loading your music...</h2>
        <p className="text-t3 text-sm">Analyzing your listening DNA.</p>
      </div>
    );
  }

  // STATE 3: Fully Loaded Dashboard
  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="font-heading text-2xl font-bold text-t1">Welcome back, {userName}</h1>
            {isDemo && <span className="px-2.5 py-0.5 rounded-full bg-accent-red/10 border border-accent-red/20 text-accent-red text-xs font-heading">Demo Mode</span>}
          </div>
          <p className="text-t2 text-sm mt-1">{isDemo ? 'Showing sample data (Spotify Premium required for live data).' : 'Here is your listening analysis.'}</p>
        </div>
        <div className="flex gap-2">
          {[
            { label: '4 Weeks', value: 'short_term' },
            { label: '6 Months', value: 'medium_term' },
            { label: 'All Time', value: 'long_term' },
          ].map((p) => (
            <button key={p.value} onClick={() => setPeriod(p.value)} className={`px-3 py-1.5 rounded-md text-xs font-heading font-medium transition-colors ${period === p.value ? 'bg-accent-red/15 text-accent-red' : 'text-t3 hover:bg-white/5'}`}>{p.label}</button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-s1 border border-b1 p-5 rounded-lg">
          <div className="flex justify-between items-center mb-4"><h2 className="font-heading font-semibold text-t1">Top Tracks</h2></div>
          <TrackList tracks={tracks} />
        </div>
        <div className="bg-s1 border border-b1 p-5 rounded-lg">
          <div className="flex justify-between items-center mb-4"><h2 className="font-heading font-semibold text-t1">Top Artists</h2></div>
          <div className="space-y-3">
            {artists.slice(0, 6).map((artist: any, i: number) => (
              <div key={artist.id} className="flex items-center gap-3 p-1.5 rounded-lg hover:bg-white/5 transition-colors cursor-default">
                <span className="text-t4 text-xs font-heading w-4 text-right">{i + 1}</span>
                {artist.images?.[0] ? <img src={artist.images[0].url} alt={artist.name} className="w-10 h-10 rounded-full object-cover bg-s4" /> : <div className="w-10 h-10 rounded-full bg-s4"></div>}
                <div className="flex-1 min-w-0">
                  <div className="text-t1 text-sm font-medium truncate">{artist.name}</div>
                  <div className="text-t3 text-xs truncate">{artist.followers?.total ? `${(artist.followers.total / 1000000).toFixed(1)}M followers` : ''}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}