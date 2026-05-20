export interface MoodScores {
  Energetic: number;
  Calm: number;
  Happy: number;
  Melancholic: number;
  Danceable: number;
  Acoustic: number;
  Intense: number;
  Atmospheric: number;
}

export function calculateMoods(features: any[]): MoodScores {
  const valid = features.filter(f => f && typeof f.energy === 'number');
  if (!valid.length) return { Energetic:50, Calm:50, Happy:50, Melancholic:50, Danceable:50, Acoustic:50, Intense:50, Atmospheric:50 };
  
  const avg = (key: string) => {
    const vals = valid.map(f => f[key]).filter(n => typeof n === 'number');
    return vals.length ? vals.reduce((a,b) => a+b,0)/vals.length : 0;
  };

  const energy = avg('energy'), valence = avg('valence'), dance = avg('danceability'),
        acoustic = avg('acousticness'), instru = avg('instrumentalness');
  const loud = Math.max(0, Math.min(1, (avg('loudness') + 60) / 60));
  const tempoN = Math.min(1, avg('tempo') / 200);

  return {
    Energetic: Math.round(energy * 100), Calm: Math.round((1 - energy) * 100),
    Happy: Math.round(valence * 100), Melancholic: Math.round((1 - valence) * 100),
    Danceable: Math.round(dance * 100), Acoustic: Math.round(acoustic * 100),
    Intense: Math.round(((energy + loud + tempoN) / 3) * 100),
    Atmospheric: Math.round(((instru + acoustic + (1 - loud)) / 3) * 100),
  };
}

export function aggregateGenres(artists: any[]) {
  const gc: Record<string, number> = {};
  artists.forEach((a, idx) => {
    const w = artists.length - idx;
    (a.genres || []).forEach((g: string) => { gc[g] = (gc[g] || 0) + w; });
  });
  const total = Object.values(gc).reduce((s, v) => s + v, 0) || 1;
  return Object.entries(gc)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([name, count]) => ({ name, count, pct: Math.round((count / total) * 100) }));
}

export function calculateDiversity(genres: {count: number}[]) {
  if (genres.length < 2) return 0;
  const total = genres.reduce((s, g) => s + g.count, 0) || 1;
  const entropy = genres.reduce((s, g) => { const p = g.count / total; return s - (p > 0 ? p * Math.log2(p) : 0); }, 0);
  const maxE = Math.log2(genres.length);
  return maxE > 0 ? Math.round((entropy / maxE) * 100) : 0;
}