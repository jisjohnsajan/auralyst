import React from 'react';

interface Track {
  id: string;
  name: string;
  popularity: number;
  album?: {
    images?: { url: string }[];
  };
  artists?: { name: string }[];
}

export default function TrackList({ tracks }: { tracks: Track[] }) {
  if (!tracks || !tracks.length) return <div className="text-t3 text-sm py-4">No tracks found.</div>;

  return (
    <div className="space-y-2">
      {tracks.map((track, i) => {
        // FIX: Get the first available image (Spotify sends 3 sizes, mock sends 1)
        const imageUrl = track.album?.images?.[2]?.url || track.album?.images?.[0]?.url || '';
        
        return (
          <div key={track.id} className="flex items-center gap-3 p-2 rounded-md hover:bg-white/5 transition-colors group">
            <span className="text-t4 text-xs w-5 text-right font-heading">{i + 1}</span>
            {imageUrl ? (
              <img src={imageUrl} alt={track.name} className="w-10 h-10 rounded object-cover bg-s4" />
            ) : (
              <div className="w-10 h-10 rounded bg-s4 border border-b1 flex items-center justify-center">
                <svg className="w-4 h-4 text-t4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 11-.99-3.467l2.31-.66a2.25 2.25 0 011.632 2.163zm0 0V2.25" />
                </svg>
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-t1 truncate">{track.name}</p>
              <p className="text-xs text-t3 truncate">{track.artists?.map(a => a.name).join(', ')}</p>
            </div>
            <span className="text-xs text-t4 font-heading">Pop {track.popularity}</span>
          </div>
        );
      })}
    </div>
  );
}