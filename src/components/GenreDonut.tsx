import React from 'react';

export default function GenreDonut({ genres }: { genres: { name: string; pct: number }[] }) {
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="flex flex-col items-center justify-center gap-6 py-4 md:flex-row">
      <div className="relative">
        <svg width="160" height="160" viewBox="0 0 160 160">
          {genres.map((genre, i) => {
            const dash = (genre.pct / 100) * circumference;
            const el = (
              <circle
                key={genre.name}
                cx="80"
                cy="80"
                r={radius}
                fill="none"
                stroke={i % 2 === 0 ? 'rgba(239, 68, 68, 0.4)' : 'rgba(239, 68, 68, 0.15)'} 
                strokeWidth="20"
                strokeDasharray={`${dash} ${circumference - dash}`}
                transform={`rotate(-90 80 80)`}
                strokeDashoffset={-offset}
              />
            );
            offset += dash;
            return el;
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-heading text-2xl font-bold text-t1">{genres.length}</span>
          <span className="text-t3 text-xs">Genres</span>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 justify-center md:justify-start max-w-xs">
        {genres.map(g => (
          <span key={g.name} className="px-2 py-1 rounded-full border border-b1 text-xs text-t3">
            {g.name} <span className="text-accent-red">{g.pct}%</span>
          </span>
        ))}
      </div>
    </div>
  );
}